'use strict';

// The legacy client sends MD5(session secret + stored password digest).
// Only the ASCII session secret and hexadecimal password digest are hashed here.
const shifts = [
  [7, 12, 17, 22], [5, 9, 14, 20], [4, 11, 16, 23], [6, 10, 15, 21],
];
const constants = Array.from({ length: 64 }, (_, i) =>
  Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000));

function loginDigest(secret, password) {
  const input = secret + password;
  const bytes = Buffer.from(input, 'utf8');
  const padded = new Uint8Array(Math.ceil((bytes.length + 9) / 64) * 64);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const words = new DataView(padded.buffer);
  words.setUint32(padded.length - 8, bytes.length * 8, true);
  const state = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476];
  for (let block = 0; block < padded.length; block += 64) {
    let [a, b, c, d] = state;
    for (let i = 0; i < 64; i++) {
      const round = i >>> 4;
      let mix;
      let word;
      switch (round) {
        case 0: mix = (b & c) | (~b & d); word = i; break;
        case 1: mix = (d & b) | (~d & c); word = (5 * i + 1) % 16; break;
        case 2: mix = b ^ c ^ d; word = (3 * i + 5) % 16; break;
        default: mix = c ^ (b | ~d); word = (7 * i) % 16; break;
      }
      const sum = (a + mix + constants[i] + words.getUint32(block + word * 4, true)) >>> 0;
      const shift = shifts[round][i % 4];
      [a, b, c, d] = [d, (b + ((sum << shift) | (sum >>> (32 - shift)))) >>> 0, b, c];
    }
    state[0] = (state[0] + a) >>> 0;
    state[1] = (state[1] + b) >>> 0;
    state[2] = (state[2] + c) >>> 0;
    state[3] = (state[3] + d) >>> 0;
  }
  state.forEach((word, i) => words.setUint32(i * 4, word, true));
  return Buffer.from(padded.subarray(0, 16)).toString('hex');
}

function accountPasswordDigest(userId, password) {
  return loginDigest(loginDigest('', userId.toLowerCase()), password);
}

function isGuestPassword(userId, password) {
  return !password || password === 'offline' ||
    password === accountPasswordDigest(userId, 'offline') ||
    (/^anon\d{6}$/.test(userId) && password === accountPasswordDigest(userId, 'test'));
}

module.exports = { loginDigest, accountPasswordDigest, isGuestPassword };
