'use strict';

const PACKET_DEBUG = 1;
const ACK_NUMERIC_MSG = 8;
const ACK_ERR = 16;
const ACK_JSON = 32;

const TAG_U8 = 1;
const TAG_U32 = 2;
const TAG_INT = 3;
const TAG_FLOAT = 4;
const TAG_STRING = 5;
const TAG_ANSI = 6;
const TAG_JSON = 7;
const TAG_BOOL = 8;
const TAG_BUFFER = 9;

const TAG_NAMES = [
  null, 'U8', 'U32', 'Int', 'Float', 'String', 'AnsiString', 'JSON', 'Bool', 'Buffer',
];

// Exact falsy table from GLOV packet.js (Module 416)
const FALSY_VALUES = [undefined, null, 0, false, '', NaN];

// IEEE 802.3 CRC-32 table
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  CRC_TABLE[n] = c >>> 0;
}

function crc32(buf, len) {
  const n = len === undefined ? buf.length : len;
  let c = 0xffffffff;
  for (let i = 0; i < n; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

/** Reader for GLOV.js binary packets (with optional PACKET_DEBUG type tags). */
class PacketReader {
  constructor(buf, offset = 0, debug = false) {
    this.buf = Buffer.isBuffer(buf) ? buf : Buffer.from(buf);
    this.offset = offset;
    this.debug = Boolean(debug);
  }

  ended() {
    return this.offset >= this.buf.length;
  }

  remainingBytes() {
    return Math.max(0, this.buf.length - this.offset);
  }

  _advance(n) {
    if (this.offset + n > this.buf.length) {
      throw new Error(`PKTERR_UNDERRUN at ${this.offset}+${n} > ${this.buf.length}`);
    }
    const pos = this.offset;
    this.offset += n;
    return pos;
  }

  _expectTag(expectedTag) {
    if (!this.debug) return;
    const found = this._rawU8();
    if (found !== expectedTag) {
      throw new Error(
        `PacketDebug error: Expected ${TAG_NAMES[expectedTag]}(${expectedTag}), found ${TAG_NAMES[found] || 'Unknown'}(${found}) at offset ${this.offset - 1}`
      );
    }
  }

  _rawU8() {
    return this.buf[this._advance(1)];
  }

  _rawU32() {
    return this.buf.readUInt32LE(this._advance(4));
  }

  _rawInt() {
    const b = this._rawU8();
    if (b < 248) return b;
    switch (b) {
      case 255:
        return -this._rawU8();
      case 248:
        return this.buf.readUInt16LE(this._advance(2));
      case 249:
        return -this.buf.readUInt16LE(this._advance(2));
      case 250:
        return this.buf.readUInt32LE(this._advance(4));
      case 251:
        return -this.buf.readUInt32LE(this._advance(4));
      case 252: {
        const lo = this.buf.readUInt32LE(this._advance(4));
        const hi = this.buf.readUInt32LE(this._advance(4));
        return hi * 4294967296 + lo;
      }
      case 253: {
        const lo = this.buf.readUInt32LE(this._advance(4));
        const hi = this.buf.readUInt32LE(this._advance(4));
        return -(hi * 4294967296 + lo);
      }
      default:
        throw new Error(`PKTERR_PACKED_INT: invalid header byte ${b}`);
    }
  }

  _rawFloat() {
    const firstPos = this._advance(1);
    const b0 = this.buf[firstPos];
    if (b0 === 0) return 0;
    if (b0 === 1) {
      return this.buf.readFloatLE(this._advance(4));
    }
    this._advance(3);
    return this.buf.readFloatLE(firstPos);
  }

  _rawString() {
    const byteLen = this._rawInt();
    if (!byteLen) return '';
    const start = this._advance(byteLen);
    return this.buf.toString('utf8', start, start + byteLen);
  }

  _rawAnsiString() {
    const len = this._rawInt();
    if (!len) return '';
    const start = this._advance(len);
    let out = '';
    for (let i = 0; i < len; i++) {
      out += String.fromCharCode(this.buf[start + i]);
    }
    return out;
  }

  _rawJSON() {
    const marker = this._rawU8();
    if (marker > 0) {
      if (marker - 1 >= FALSY_VALUES.length) {
        throw new Error(`PKTERR_JSON_HEADER: ${marker}`);
      }
      return FALSY_VALUES[marker - 1];
    }
    const text = this._rawString();
    return JSON.parse(text);
  }

  _rawBool() {
    return Boolean(this._rawU8());
  }

  _rawBuffer(copy = false) {
    const len = this._rawInt();
    if (!len) return Buffer.alloc(0);
    const start = this._advance(len);
    return copy ? Buffer.from(this.buf.subarray(start, start + len)) : this.buf.subarray(start, start + len);
  }

  readU8() {
    this._expectTag(TAG_U8);
    return this._rawU8();
  }

  readU32() {
    this._expectTag(TAG_U32);
    return this._rawU32();
  }

  readInt() {
    this._expectTag(TAG_INT);
    return this._rawInt();
  }

  readFloat() {
    this._expectTag(TAG_FLOAT);
    return this._rawFloat();
  }

  readString() {
    this._expectTag(TAG_STRING);
    return this._rawString();
  }

  readAnsiString() {
    this._expectTag(TAG_ANSI);
    return this._rawAnsiString();
  }

  readJSON() {
    this._expectTag(TAG_JSON);
    return this._rawJSON();
  }

  readBool() {
    this._expectTag(TAG_BOOL);
    return this._rawBool();
  }

  readBuffer(copy = false) {
    this._expectTag(TAG_BUFFER);
    return this._rawBuffer(copy);
  }
}

/** Writer for GLOV.js binary packets (with optional PACKET_DEBUG type tags). */
class PacketWriter {
  constructor(debug = false, initialCapacity = 256) {
    this.debug = Boolean(debug);
    this.buf = Buffer.allocUnsafe(initialCapacity);
    this.offset = 0;
  }

  _ensure(n) {
    const needed = this.offset + n;
    if (needed <= this.buf.length) return;
    let newLen = this.buf.length * 2;
    while (newLen < needed) newLen *= 2;
    const next = Buffer.allocUnsafe(newLen);
    this.buf.copy(next, 0, 0, this.offset);
    this.buf = next;
  }

  _writeTag(tag) {
    if (this.debug) {
      this._rawU8(tag);
    }
  }

  _rawU8(v) {
    this._ensure(1);
    this.buf[this.offset++] = v & 0xff;
  }

  _rawU32(v) {
    this._ensure(4);
    this.buf.writeUInt32LE(v >>> 0, this.offset);
    this.offset += 4;
  }

  _rawInt(val) {
    let e = Math.trunc(Number(val));
    if (!Number.isFinite(e)) e = 0;
    const neg = e < 0 ? 1 : 0;
    if (neg) e = -e;
    if (e < 248) {
      if (neg) {
        this._ensure(2);
        this.buf[this.offset++] = 255;
        this.buf[this.offset++] = e;
      } else {
        this._ensure(1);
        this.buf[this.offset++] = e;
      }
    } else if (e < 65536) {
      this._ensure(3);
      this.buf[this.offset++] = 248 + neg;
      this.buf.writeUInt16LE(e, this.offset);
      this.offset += 2;
    } else if (e < 4294967296) {
      this._ensure(5);
      this.buf[this.offset++] = 250 + neg;
      this.buf.writeUInt32LE(e >>> 0, this.offset);
      this.offset += 4;
    } else {
      this._ensure(9);
      this.buf[this.offset++] = 252 + neg;
      const lo = e >>> 0;
      const hi = Math.floor((e - lo) / 4294967296) >>> 0;
      this.buf.writeUInt32LE(lo, this.offset);
      this.buf.writeUInt32LE(hi, this.offset + 4);
      this.offset += 8;
    }
  }

  _rawFloat(v) {
    if (!v) {
      this._rawU8(0);
      return;
    }
    this._ensure(5);
    this.buf.writeFloatLE(v, this.offset);
    if (this.buf[this.offset] <= 1) {
      this.buf[this.offset++] = 1;
      this.buf.writeFloatLE(v, this.offset);
    }
    this.offset += 4;
  }

  _rawString(str) {
    const s = String(str);
    const bytes = Buffer.from(s, 'utf8');
    this._rawInt(bytes.length);
    if (bytes.length) {
      this._ensure(bytes.length);
      bytes.copy(this.buf, this.offset);
      this.offset += bytes.length;
    }
  }

  _rawAnsiString(str) {
    const s = String(str);
    const len = s.length;
    this._rawInt(len);
    if (len) {
      this._ensure(len);
      for (let i = 0; i < len; i++) {
        this.buf[this.offset++] = s.charCodeAt(i) & 0xff;
      }
    }
  }

  _rawJSON(val) {
    if (!val) {
      let idx;
      if (typeof val === 'number' && Number.isNaN(val)) {
        idx = 5;
      } else {
        idx = FALSY_VALUES.indexOf(val);
      }
      this._rawU8(idx + 1);
      return;
    }
    this._rawU8(0);
    this._rawString(JSON.stringify(val));
  }

  _rawBool(val) {
    this._rawU8(val ? 1 : 0);
  }

  _rawBuffer(data) {
    const buf = Buffer.isBuffer(data) ? data : Buffer.from(data);
    this._rawInt(buf.length);
    if (buf.length) {
      this._ensure(buf.length);
      buf.copy(this.buf, this.offset);
      this.offset += buf.length;
    }
  }

  writeU8(v) {
    this._writeTag(TAG_U8);
    this._rawU8(v);
    return this;
  }

  writeU32(v) {
    this._writeTag(TAG_U32);
    this._rawU32(v);
    return this;
  }

  writeInt(v) {
    this._writeTag(TAG_INT);
    this._rawInt(v);
    return this;
  }

  writeFloat(v) {
    this._writeTag(TAG_FLOAT);
    this._rawFloat(v);
    return this;
  }

  writeString(s) {
    this._writeTag(TAG_STRING);
    this._rawString(s);
    return this;
  }

  writeAnsiString(s) {
    this._writeTag(TAG_ANSI);
    this._rawAnsiString(s);
    return this;
  }

  writeJSON(val) {
    this._writeTag(TAG_JSON);
    this._rawJSON(val);
    return this;
  }

  writeBool(val) {
    this._writeTag(TAG_BOOL);
    this._rawBool(val);
    return this;
  }

  writeBuffer(buf) {
    this._writeTag(TAG_BUFFER);
    this._rawBuffer(buf);
    return this;
  }

  appendRawBytes(buf) {
    const b = Buffer.isBuffer(buf) ? buf : Buffer.from(buf);
    if (!b.length) return this;
    this._ensure(b.length);
    b.copy(this.buf, this.offset);
    this.offset += b.length;
    return this;
  }

  toBuffer() {
    return Buffer.from(this.buf.subarray(0, this.offset));
  }
}

/** Decode an incoming GLOV WebSocket ack-wrapped packet buffer. */
function decodeAckPacket(buf) {
  const raw = Buffer.isBuffer(buf) ? buf : Buffer.from(buf);
  const flags = raw[0];
  const debug = (flags & PACKET_DEBUG) !== 0;
  const reader = new PacketReader(raw, 1, debug);
  const msg = (flags & ACK_NUMERIC_MSG) ? reader.readInt() : reader.readAnsiString();
  const pakId = reader.readInt();
  let err;
  let data;
  let isJson = false;
  if (flags & ACK_ERR) {
    err = reader.readString();
  } else if (flags & ACK_JSON) {
    isJson = true;
    data = reader.readJSON();
  } else {
    data = reader;
  }
  return { flags, debug, msg, pakId, err, data, isJson, reader };
}

/** Encode an outgoing GLOV WebSocket ack-wrapped packet buffer. */
function encodeAckPacket({ debug = false, msg, pakId = 0, err, payload, isPacket = false }) {
  const isNum = typeof msg === 'number';
  const hasErr = err !== undefined && err !== null && err !== '';
  const pakBody = payload instanceof PacketWriter ? payload : null;
  const rawPak = !hasErr && (isPacket || pakBody !== null);

  let flags = debug ? PACKET_DEBUG : 0;
  if (isNum) flags |= ACK_NUMERIC_MSG;
  if (hasErr) flags |= ACK_ERR;
  else if (!rawPak) flags |= ACK_JSON;

  const w = new PacketWriter(debug);
  w._rawU8(flags);
  if (isNum) w.writeInt(msg);
  else w.writeAnsiString(msg);
  w.writeInt(pakId);

  if (hasErr) {
    w.writeString(String(err));
  } else if (rawPak) {
    if (pakBody) {
      if (pakBody.debug !== debug) {
        throw new Error(`PacketWriter debug mismatch (${pakBody.debug} !== ${debug})`);
      }
      w.appendRawBytes(pakBody.buf.subarray(0, pakBody.offset));
    }
  } else {
    w.writeJSON(payload);
  }
  return w.toBuffer();
}

const CHUNK_SEND_SIZE = 8092;

/** Handles GLOV bidirectional chunked binary file transfers (Module 402). */
class ChunkedManager {
  constructor() {
    this.nextFileId = 1;
    this.files = new Map();
  }

  handleStart(pak) {
    const length = pak.readInt();
    const crc = pak.readU32();
    const mime = pak.ended() ? 'application/octet-stream' : pak.readAnsiString();
    if (length <= 0 || length > 32 * 1024 * 1024) {
      return { err: 'ERR_TOO_LARGE' };
    }
    const id = this.nextFileId++;
    this.files.set(id, {
      id,
      length,
      crc,
      mime,
      received: 0,
      buffer: Buffer.alloc(length),
      finished: false,
    });
    return { id };
  }

  handleChunk(pak) {
    const id = pak.readInt();
    const offs = pak.readInt();
    const slice = pak.readBuffer(false);
    const entry = this.files.get(id);
    if (!entry) return { err: 'ERR_INVALID_FILE_ID' };
    if (offs < 0 || offs + slice.length > entry.length) {
      this.files.delete(id);
      return { err: 'ERR_BUFFER_OVERRUN' };
    }
    slice.copy(entry.buffer, offs);
    entry.received += slice.length;
    return {};
  }

  handleFinish(pak) {
    const id = pak.readInt();
    const entry = this.files.get(id);
    if (!entry) return { err: 'ERR_INVALID_FILE_ID' };
    if (entry.received !== entry.length) {
      this.files.delete(id);
      return { err: 'ERR_INCOMPLETE' };
    }
    const actualCrc = crc32(entry.buffer, entry.length);
    if (actualCrc !== entry.crc) {
      this.files.delete(id);
      return { err: 'ERR_CRC_MISMATCH' };
    }
    entry.finished = true;
    return {};
  }

  consumeFile(id) {
    const entry = this.files.get(id);
    if (!entry || !entry.finished) return null;
    this.files.delete(id);
    return entry;
  }

  /** Streams a server buffer to a connected client using upload_start/chunk/finish. */
  sendFileToClient(sendWithAck, debugGetter, buffer, mime = 'application/octet-stream', cb) {
    const data = Buffer.isBuffer(buffer) ? buffer : Buffer.from(buffer);
    const len = data.length;
    const sum = crc32(data, len);

    const startPak = new PacketWriter(debugGetter());
    startPak.writeInt(len);
    startPak.writeU32(sum);
    startPak.writeAnsiString(mime);

    sendWithAck('upload_start', startPak, (err, clientFileId) => {
      if (err) return cb(err);
      let offs = 0;
      const sendNextChunk = () => {
        if (offs >= len) {
          const finishPak = new PacketWriter(debugGetter());
          finishPak.writeInt(clientFileId);
          sendWithAck('upload_finish', finishPak, (finErr) => {
            if (finErr) return cb(finErr);
            cb(null, clientFileId);
          });
          return;
        }
        const end = Math.min(len, offs + CHUNK_SEND_SIZE);
        const chunkPak = new PacketWriter(debugGetter());
        chunkPak.writeInt(clientFileId);
        chunkPak.writeInt(offs);
        chunkPak.writeBuffer(data.subarray(offs, end));
        offs = end;
        sendWithAck('upload_chunk', chunkPak, (chunkErr) => {
          if (chunkErr) return cb(chunkErr);
          sendNextChunk();
        });
      };
      sendNextChunk();
    });
  }
}

module.exports = {
  PACKET_DEBUG,
  ACK_NUMERIC_MSG,
  ACK_ERR,
  ACK_JSON,
  crc32,
  PacketReader,
  PacketWriter,
  decodeAckPacket,
  encodeAckPacket,
  ChunkedManager,
};
