'use strict';

const crypto = require('crypto');
const EventEmitter = require('events');

const WS_GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';

const OP_CONT = 0x0;
const OP_TEXT = 0x1;
const OP_BINARY = 0x2;
const OP_CLOSE = 0x8;
const OP_PING = 0x9;
const OP_PONG = 0xa;
const EMPTY_BUF = Buffer.alloc(0);

function encodeFrame(opcode, payloadBuf) {
  const payload = Buffer.isBuffer(payloadBuf) ? payloadBuf : Buffer.from(payloadBuf || '');
  const len = payload.length;
  let header;
  if (len <= 125) {
    header = Buffer.allocUnsafe(2);
    header[0] = 0x80 | opcode;
    header[1] = len;
  } else if (len <= 0xffff) {
    header = Buffer.allocUnsafe(4);
    header[0] = 0x80 | opcode;
    header[1] = 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.allocUnsafe(10);
    header[0] = 0x80 | opcode;
    header[1] = 127;
    header.writeUInt32BE(Math.floor(len / 4294967296), 2);
    header.writeUInt32BE(len >>> 0, 6);
  }
  return Buffer.concat([header, payload]);
}

/** Minimal RFC 6455 WebSocket connection supporting fragmentation and control frames. */
class WSConnection extends EventEmitter {
  constructor(socket, req) {
    super();
    this.socket = socket;
    this.req = req;
    this.closed = false;
    this._recvBuf = Buffer.alloc(0);
    this._fragOpcode = 0;
    this._fragChunks = null;

    socket.setNoDelay(true);
    socket.on('data', (chunk) => this._feed(chunk));
    socket.on('end', () => this._handleSocketClose());
    socket.on('close', () => this._handleSocketClose());
    socket.on('error', () => this._handleSocketClose());
  }

  _sendFrame(opcode, payloadBuf) {
    if (this.closed || !this.socket.writable) return;
    const payload = Buffer.isBuffer(payloadBuf) ? payloadBuf : Buffer.from(payloadBuf || '');
    const len = payload.length;
    let header;
    if (len <= 125) {
      header = Buffer.allocUnsafe(2);
      header[0] = 0x80 | opcode;
      header[1] = len;
    } else if (len <= 0xffff) {
      header = Buffer.allocUnsafe(4);
      header[0] = 0x80 | opcode;
      header[1] = 126;
      header.writeUInt16BE(len, 2);
    } else {
      header = Buffer.allocUnsafe(10);
      header[0] = 0x80 | opcode;
      header[1] = 127;
      header.writeUInt32BE(Math.floor(len / 4294967296), 2);
      header.writeUInt32BE(len >>> 0, 6);
    }
    this.socket.cork();
    try {
      this.socket.write(header);
      if (len > 0) this.socket.write(payload);
    } finally {
      this.socket.uncork();
    }
  }

  sendBinary(buf) {
    this._sendFrame(OP_BINARY, buf);
  }

  sendText(str) {
    this._sendFrame(OP_TEXT, Buffer.from(String(str), 'utf8'));
  }

  close(code = 1000, reason = '') {
    if (this.closed) return;
    const reasonBuf = Buffer.from(reason, 'utf8');
    const payload = Buffer.allocUnsafe(2 + reasonBuf.length);
    payload.writeUInt16BE(code, 0);
    reasonBuf.copy(payload, 2);
    if (this.socket.writable) {
      try {
        this.socket.write(encodeFrame(OP_CLOSE, payload));
      } catch (_) {}
    }
    this._handleSocketClose();
    try {
      this.socket.end();
    } catch (_) {}
  }

  _handleSocketClose() {
    if (this.closed) return;
    this.closed = true;
    this.emit('close');
    try {
      if (!this.socket.destroyed) this.socket.destroy();
    } catch (_) {}
  }

  _feed(chunk) {
    if (!chunk || !chunk.length || this.closed) return;
    this._recvBuf = this._recvBuf.length ? Buffer.concat([this._recvBuf, chunk]) : chunk;

    while (this._recvBuf.length >= 2 && !this.closed) {
      const b0 = this._recvBuf[0];
      const b1 = this._recvBuf[1];
      const fin = (b0 & 0x80) !== 0;
      const opcode = b0 & 0x0f;
      const masked = (b1 & 0x80) !== 0;
      let payloadLen = b1 & 0x7f;
      let offset = 2;

      if (payloadLen === 126) {
        if (this._recvBuf.length < 4) return;
        payloadLen = this._recvBuf.readUInt16BE(2);
        offset = 4;
      } else if (payloadLen === 127) {
        if (this._recvBuf.length < 10) return;
        const hi = this._recvBuf.readUInt32BE(2);
        const lo = this._recvBuf.readUInt32BE(6);
        payloadLen = hi * 4294967296 + lo;
        offset = 10;
      }

      const maskLen = masked ? 4 : 0;
      const totalLen = offset + maskLen + payloadLen;
      if (this._recvBuf.length < totalLen) return;

      let payload;
      if (masked) {
        const m0 = this._recvBuf[offset];
        const m1 = this._recvBuf[offset + 1];
        const m2 = this._recvBuf[offset + 2];
        const m3 = this._recvBuf[offset + 3];
        const mask = [m0, m1, m2, m3];
        const start = offset + 4;
        payload = Buffer.allocUnsafe(payloadLen);
        for (let i = 0; i < payloadLen; i++) {
          payload[i] = this._recvBuf[start + i] ^ mask[i & 3];
        }
      } else {
        payload = Buffer.from(this._recvBuf.subarray(offset, offset + payloadLen));
      }

      this._recvBuf = totalLen === this._recvBuf.length ? EMPTY_BUF : this._recvBuf.subarray(totalLen);

      if (opcode === OP_PING) {
        if (this.socket.writable) {
          this.socket.write(encodeFrame(OP_PONG, payload));
        }
        continue;
      }
      if (opcode === OP_PONG) {
        continue;
      }
      if (opcode === OP_CLOSE) {
        this.close();
        return;
      }

      if (opcode === OP_TEXT || opcode === OP_BINARY) {
        if (fin) {
          this._emitDataMessage(opcode, payload);
        } else {
          this._fragOpcode = opcode;
          this._fragChunks = [payload];
        }
      } else if (opcode === OP_CONT && this._fragChunks) {
        this._fragChunks.push(payload);
        if (fin) {
          const full = Buffer.concat(this._fragChunks);
          const origOpcode = this._fragOpcode;
          this._fragChunks = null;
          this._fragOpcode = 0;
          this._emitDataMessage(origOpcode, full);
        }
      }
    }
  }

  _emitDataMessage(opcode, payload) {
    if (opcode === OP_BINARY) {
      this.emit('message', payload, true);
    } else {
      this.emit('message', payload.toString('utf8'), false);
    }
  }
}

function upgradeWebSocket(req, socket, head, onConnection) {
  const key = req.headers['sec-websocket-key'];
  if (!key) {
    socket.write('HTTP/1.1 400 Bad Request\r\n\r\n');
    socket.destroy();
    return null;
  }
  const accept = crypto
    .createHash('sha1')
    .update(key + WS_GUID)
    .digest('base64');

  const headers = [
    'HTTP/1.1 101 Switching Protocols',
    'Upgrade: websocket',
    'Connection: Upgrade',
    `Sec-WebSocket-Accept: ${accept}`,
    '',
    '',
  ];
  socket.write(headers.join('\r\n'));

  const conn = new WSConnection(socket, req);
  onConnection(conn);
  if (head && head.length) {
    conn._feed(head);
  }
  return conn;
}

module.exports = {
  WSConnection,
  upgradeWebSocket,
  encodeFrame,
};
