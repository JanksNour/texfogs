'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { crc32 } = require('./glov_packet');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const ASSETS_DIR = path.join(PUBLIC_DIR, 'a');
const MANIFEST_PATH = path.join(ASSETS_DIR, '1750785844.js');
const FSDATA_PATH = path.join(ASSETS_DIR, 'gZIZdcKC.js');

// Exact resting bone poses from fsdata animations/animation_data/idle
const DEFAULT_BONES = [
  { name: 'leg_r', rotation: [{ time: 0, value: [0, 0, -0.049, 0.999], pos: [4.462, 0, 11] }] },
  { name: 'leg_l', rotation: [{ time: 0, value: [0, 0, 0.057, 0.998], pos: [-4.566, 0, 11] }] },
  { name: 'torso', rotation: [{ time: 0, value: [0, 0, 0, 1], pos: [0, 0, 16.3] }] },
  { name: 'arm_r', rotation: [{ time: 0, value: [0.015, 0.604, 0.216, 0.767], pos: [11.93, 0.277, 9.367] }] },
  { name: 'arm_l', rotation: [{ time: 0, value: [0.052, -0.615, -0.184, 0.765], pos: [-11.68, 0.292, 9.367] }] },
  { name: 'head', rotation: [{ time: 0, value: [-0.013, 0, 0, 1], pos: [0, 0, 17.73] }] },
];

// ---------------------------------------------------------------------------
// PNG rasterization helpers
// ---------------------------------------------------------------------------

function makePngChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.allocUnsafe(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.allocUnsafe(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, crcInput, crcBuf]);
}

function encodePngRGBA(w, h, rgbaBytes) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.allocUnsafe(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = 1 + w * 4;
  const raw = Buffer.allocUnsafe(stride * h);
  for (let y = 0; y < h; y++) {
    const row = y * stride;
    raw[row] = 0;
    rgbaBytes.copy(raw, row + 1, y * w * 4, (y + 1) * w * 4);
  }
  const idat = zlib.deflateSync(raw);
  return Buffer.concat([
    sig,
    makePngChunk('IHDR', ihdr),
    makePngChunk('IDAT', idat),
    makePngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function buildSolidPng(w, h, rgba) {
  const buf = Buffer.allocUnsafe(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const p = i * 4;
    buf[p] = rgba[0];
    buf[p + 1] = rgba[1];
    buf[p + 2] = rgba[2];
    buf[p + 3] = rgba[3];
  }
  return encodePngRGBA(w, h, buf);
}

function createCanvas(w, h, fillRgba) {
  const data = Buffer.alloc(w * h * 4);
  if (fillRgba && (fillRgba[0] || fillRgba[1] || fillRgba[2] || fillRgba[3])) {
    for (let i = 0; i < w * h; i++) {
      const p = i * 4;
      data[p] = fillRgba[0];
      data[p + 1] = fillRgba[1];
      data[p + 2] = fillRgba[2];
      data[p + 3] = fillRgba[3];
    }
  }
  return { w, h, data };
}

function blendPixel(c, x, y, r, g, b, a) {
  const ix = Math.round(x);
  const iy = Math.round(y);
  if (ix < 0 || iy < 0 || ix >= c.w || iy >= c.h || a <= 0) return;
  const p = (iy * c.w + ix) * 4;
  const srcA = Math.min(1, a / 255);
  const dstA = c.data[p + 3] / 255;
  const outA = srcA + dstA * (1 - srcA);
  if (outA <= 0) return;
  c.data[p] = Math.round((r * srcA + c.data[p] * dstA * (1 - srcA)) / outA);
  c.data[p + 1] = Math.round((g * srcA + c.data[p + 1] * dstA * (1 - srcA)) / outA);
  c.data[p + 2] = Math.round((b * srcA + c.data[p + 2] * dstA * (1 - srcA)) / outA);
  c.data[p + 3] = Math.round(outA * 255);
}

function fillCircle(c, cx, cy, rad, rgba) {
  const x0 = Math.max(0, Math.floor(cx - rad - 1));
  const x1 = Math.min(c.w - 1, Math.ceil(cx + rad + 1));
  const y0 = Math.max(0, Math.floor(cy - rad - 1));
  const y1 = Math.min(c.h - 1, Math.ceil(cy + rad + 1));
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const d = Math.hypot(x - cx, y - cy);
      if (d <= rad + 0.5) {
        const cov = Math.max(0, Math.min(1, rad + 0.5 - d));
        blendPixel(c, x, y, rgba[0], rgba[1], rgba[2], Math.round(rgba[3] * cov));
      }
    }
  }
}

function strokeCircle(c, cx, cy, rad, thickness, rgba) {
  const half = thickness * 0.5;
  const x0 = Math.max(0, Math.floor(cx - rad - half - 1));
  const x1 = Math.min(c.w - 1, Math.ceil(cx + rad + half + 1));
  const y0 = Math.max(0, Math.floor(cy - rad - half - 1));
  const y1 = Math.min(c.h - 1, Math.ceil(cy + rad + half + 1));
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const d = Math.abs(Math.hypot(x - cx, y - cy) - rad);
      if (d <= half + 0.5) {
        const cov = Math.max(0, Math.min(1, half + 0.5 - d));
        blendPixel(c, x, y, rgba[0], rgba[1], rgba[2], Math.round(rgba[3] * cov));
      }
    }
  }
}

function fillRoundedRect(c, rx, ry, rw, rh, rad, rgba) {
  const x0 = Math.max(0, Math.floor(rx));
  const x1 = Math.min(c.w - 1, Math.ceil(rx + rw));
  const y0 = Math.max(0, Math.floor(ry));
  const y1 = Math.min(c.h - 1, Math.ceil(ry + rh));
  const r = Math.min(rad, rw / 2, rh / 2);
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const qx = Math.max(rx + r - x, 0, x - (rx + rw - r));
      const qy = Math.max(ry + r - y, 0, y - (ry + rh - r));
      const d = Math.hypot(qx, qy) - r;
      if (d <= 0.5) {
        const cov = Math.max(0, Math.min(1, 0.5 - d));
        blendPixel(c, x, y, rgba[0], rgba[1], rgba[2], Math.round(rgba[3] * cov));
      }
    }
  }
}

function drawCapsuleLine(c, x1, y1, x2, y2, thickness, rgba) {
  const half = thickness * 0.5;
  const minX = Math.max(0, Math.floor(Math.min(x1, x2) - half - 1));
  const maxX = Math.min(c.w - 1, Math.ceil(Math.max(x1, x2) + half + 1));
  const minY = Math.max(0, Math.floor(Math.min(y1, y2) - half - 1));
  const maxY = Math.min(c.h - 1, Math.ceil(Math.max(y1, y2) + half + 1));
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy || 1;
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / lenSq));
      const px = x1 + t * dx;
      const py = y1 + t * dy;
      const d = Math.hypot(x - px, y - py);
      if (d <= half + 0.5) {
        const cov = Math.max(0, Math.min(1, half + 0.5 - d));
        blendPixel(c, x, y, rgba[0], rgba[1], rgba[2], Math.round(rgba[3] * cov));
      }
    }
  }
}

function drawArc(c, cx, cy, rad, a0, a1, thickness, rgba) {
  const steps = Math.max(12, Math.ceil(Math.abs(a1 - a0) * rad));
  let px = cx + Math.cos(a0) * rad;
  let py = cy + Math.sin(a0) * rad;
  for (let i = 1; i <= steps; i++) {
    const a = a0 + ((a1 - a0) * i) / steps;
    const nx = cx + Math.cos(a) * rad;
    const ny = cy + Math.sin(a) * rad;
    drawCapsuleLine(c, px, py, nx, ny, thickness, rgba);
    px = nx;
    py = ny;
  }
}

function drawEmoteTile(canvas, tileName, ox, oy, size) {
  const cx = ox + size * 0.5;
  const cy = oy + size * 0.5;
  const white = [255, 255, 255, 255];
  const cream = [255, 232, 178, 255];
  const gold = [255, 206, 72, 255];
  const cyan = [120, 224, 255, 255];
  const green = [120, 238, 138, 255];
  const red = [255, 118, 118, 255];
  const dark = [36, 48, 72, 220];

  // Subtle dark circular badge behind icon for readability on light/dark UI
  fillCircle(canvas, cx, cy, size * 0.42, [30, 44, 70, 110]);
  strokeCircle(canvas, cx, cy, size * 0.42, 3, [255, 255, 255, 70]);

  switch (tileName) {
    case 'button': {
      fillCircle(canvas, cx, cy, 28, gold);
      fillCircle(canvas, cx - 10, cy - 8, 4.5, dark);
      fillCircle(canvas, cx + 10, cy - 8, 4.5, dark);
      drawArc(canvas, cx, cy + 2, 13, 0.25, Math.PI - 0.25, 5, dark);
      break;
    }
    case 'wave': {
      // Waving hand + motion arcs
      fillRoundedRect(canvas, cx - 16, cy - 6, 32, 34, 12, cream);
      drawCapsuleLine(canvas, cx - 12, cy - 6, cx - 15, cy - 28, 7, cream);
      drawCapsuleLine(canvas, cx - 4, cy - 8, cx - 4, cy - 34, 7, cream);
      drawCapsuleLine(canvas, cx + 5, cy - 8, cx + 7, cy - 32, 7, cream);
      drawCapsuleLine(canvas, cx + 13, cy - 4, cx + 18, cy - 23, 6.5, cream);
      drawCapsuleLine(canvas, cx - 15, cy + 12, cx - 26, cy + 2, 7, cream);
      drawArc(canvas, cx, cy, 42, -2.55, -2.0, 4, cyan);
      drawArc(canvas, cx, cy, 42, -1.15, -0.6, 4, cyan);
      break;
    }
    case 'raise_hand': {
      // Raised arm + hand up high
      drawCapsuleLine(canvas, cx, cy + 34, cx, cy - 4, 12, cyan);
      fillRoundedRect(canvas, cx - 14, cy - 24, 28, 24, 10, cream);
      drawCapsuleLine(canvas, cx - 10, cy - 22, cx - 11, cy - 38, 6, cream);
      drawCapsuleLine(canvas, cx - 3, cy - 23, cx - 3, cy - 41, 6, cream);
      drawCapsuleLine(canvas, cx + 4, cy - 23, cx + 5, cy - 39, 6, cream);
      drawCapsuleLine(canvas, cx + 11, cy - 20, cx + 13, cy - 33, 5.5, cream);
      break;
    }
    case 'yes': {
      fillCircle(canvas, cx, cy, 32, green);
      drawCapsuleLine(canvas, cx - 15, cy + 2, cx - 4, cy + 14, 8, white);
      drawCapsuleLine(canvas, cx - 4, cy + 14, cx + 17, cy - 12, 8, white);
      break;
    }
    case 'no': {
      fillCircle(canvas, cx, cy, 32, red);
      drawCapsuleLine(canvas, cx - 14, cy - 14, cx + 14, cy + 14, 8, white);
      drawCapsuleLine(canvas, cx + 14, cy - 14, cx - 14, cy + 14, 8, white);
      break;
    }
    case 'clap': {
      // Two angled hands meeting + spark bursts
      drawCapsuleLine(canvas, cx - 22, cy + 24, cx - 4, cy - 12, 13, cream);
      drawCapsuleLine(canvas, cx + 22, cy + 24, cx + 4, cy - 12, 13, cream);
      drawCapsuleLine(canvas, cx - 24, cy - 26, cx - 14, cy - 16, 4.5, gold);
      drawCapsuleLine(canvas, cx, cy - 34, cx, cy - 20, 4.5, gold);
      drawCapsuleLine(canvas, cx + 24, cy - 26, cx + 14, cy - 16, 4.5, gold);
      break;
    }
    case 'confused': {
      // Bold question mark + subtle tilt
      drawArc(canvas, cx, cy - 14, 16, Math.PI * 0.9, Math.PI * 2.2, 8, gold);
      drawCapsuleLine(canvas, cx + 12, cy - 4, cx, cy + 10, 8, gold);
      fillCircle(canvas, cx, cy + 24, 5.5, gold);
      break;
    }
    case 'cry': {
      fillCircle(canvas, cx, cy - 4, 28, [130, 190, 255, 255]);
      drawCapsuleLine(canvas, cx - 14, cy - 10, cx - 6, cy - 10, 4.5, dark);
      drawCapsuleLine(canvas, cx + 6, cy - 10, cx + 14, cy - 10, 4.5, dark);
      drawArc(canvas, cx, cy + 14, 10, Math.PI + 0.3, Math.PI * 2 - 0.3, 4.5, dark);
      // Tears
      drawCapsuleLine(canvas, cx - 11, cy - 2, cx - 11, cy + 26, 6, cyan);
      drawCapsuleLine(canvas, cx + 11, cy - 2, cx + 11, cy + 26, 6, cyan);
      break;
    }
    case 'joy': {
      // Happy star + cheering smile
      fillCircle(canvas, cx, cy, 30, gold);
      drawArc(canvas, cx - 10, cy - 6, 5.5, Math.PI + 0.2, Math.PI * 2 - 0.2, 4, dark);
      drawArc(canvas, cx + 10, cy - 6, 5.5, Math.PI + 0.2, Math.PI * 2 - 0.2, 4, dark);
      drawArc(canvas, cx, cy + 4, 14, 0.15, Math.PI - 0.15, 5.5, dark);
      fillCircle(canvas, cx - 30, cy - 28, 4.5, white);
      fillCircle(canvas, cx + 30, cy - 26, 4, cyan);
      break;
    }
    case 'sit': {
      // Seated stick silhouette
      fillCircle(canvas, cx - 8, cy - 26, 9, white);
      drawCapsuleLine(canvas, cx - 8, cy - 15, cx - 8, cy + 10, 9, white);
      drawCapsuleLine(canvas, cx - 8, cy + 10, cx + 16, cy + 10, 9, white);
      drawCapsuleLine(canvas, cx + 16, cy + 10, cx + 18, cy + 32, 9, white);
      drawCapsuleLine(canvas, cx - 8, cy - 6, cx + 10, cy + 2, 7, cyan);
      break;
    }
    case 'dance_shuffle': {
      // Dynamic dancing figure + music note
      fillCircle(canvas, cx - 6, cy - 26, 8.5, white);
      drawCapsuleLine(canvas, cx - 6, cy - 16, cx - 2, cy + 8, 9, white);
      drawCapsuleLine(canvas, cx - 20, cy - 6, cx + 14, cy - 14, 7, cyan);
      drawCapsuleLine(canvas, cx - 2, cy + 8, cx - 18, cy + 30, 8, white);
      drawCapsuleLine(canvas, cx - 2, cy + 8, cx + 16, cy + 28, 8, white);
      // Music note
      fillCircle(canvas, cx + 24, cy - 10, 5.5, gold);
      drawCapsuleLine(canvas, cx + 28, cy - 10, cx + 28, cy - 30, 4, gold);
      drawCapsuleLine(canvas, cx + 28, cy - 30, cx + 36, cy - 26, 4, gold);
      break;
    }
    case 'dance_bangbang': {
      // Double-arm upbeat pose + sparkles
      fillCircle(canvas, cx, cy - 24, 8.5, white);
      drawCapsuleLine(canvas, cx, cy - 14, cx, cy + 10, 9, white);
      drawCapsuleLine(canvas, cx - 26, cy - 24, cx + 26, cy - 24, 7, gold);
      drawCapsuleLine(canvas, cx, cy + 10, cx - 14, cy + 32, 8, white);
      drawCapsuleLine(canvas, cx, cy + 10, cx + 14, cy + 32, 8, white);
      fillCircle(canvas, cx - 30, cy - 24, 5, cyan);
      fillCircle(canvas, cx + 30, cy - 24, 5, cyan);
      break;
    }
    case 'dance_spin': {
      // Swirling spin arrows around dancer
      fillCircle(canvas, cx, cy - 22, 8, white);
      drawCapsuleLine(canvas, cx, cy - 12, cx, cy + 14, 8, white);
      drawCapsuleLine(canvas, cx - 20, cy - 6, cx + 20, cy - 6, 7, white);
      drawArc(canvas, cx, cy + 8, 28, 0.3, Math.PI * 1.65, 5.5, cyan);
      drawCapsuleLine(canvas, cx + 22, cy - 8, cx + 32, cy + 2, 5, cyan);
      drawCapsuleLine(canvas, cx + 22, cy - 8, cx + 14, cy + 4, 5, cyan);
      break;
    }
    default: {
      fillCircle(canvas, cx, cy, 24, cyan);
      break;
    }
  }
}

function buildEmotesAtlasPng(emotesAuat) {
  const w = (emotesAuat && emotesAuat.w) || 1024;
  const h = (emotesAuat && emotesAuat.h) || 512;
  const tiles = (emotesAuat && Array.isArray(emotesAuat.tiles)) ? emotesAuat.tiles : [
    ['button', 8, 8, [128], [128]],
    ['clap', 152, 8, [128], [128]],
    ['confused', 296, 8, [128], [128]],
    ['cry', 440, 8, [128], [128]],
    ['dance_bangbang', 584, 8, [128], [128]],
    ['dance_shuffle', 728, 8, [128], [128]],
    ['dance_spin', 872, 8, [128], [128]],
    ['joy', 8, 152, [128], [128]],
    ['no', 152, 152, [128], [128]],
    ['raise_hand', 296, 152, [128], [128]],
    ['sit', 440, 152, [128], [128]],
    ['wave', 584, 152, [128], [128]],
    ['yes', 728, 152, [128], [128]],
  ];
  const c = createCanvas(w, h, [0, 0, 0, 0]);
  for (const t of tiles) {
    const [name, x, y, tw] = t;
    drawEmoteTile(c, name, x, y, Array.isArray(tw) ? tw[0] : 128);
  }
  return encodePngRGBA(w, h, c.data);
}

function buildShadowPlayerPng() {
  const w = 64, h = 64;
  const c = createCanvas(w, h, [0, 0, 0, 0]);
  const cx = 31.5, cy = 31.5;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const r = Math.hypot(x - cx, y - cy) / 30;
      if (r < 1) {
        const a = Math.round(165 * Math.pow(1 - r * r, 1.6));
        const p = (y * w + x) * 4;
        c.data[p] = 0;
        c.data[p + 1] = 0;
        c.data[p + 2] = 0;
        c.data[p + 3] = a;
      }
    }
  }
  return encodePngRGBA(w, h, c.data);
}

function buildBoundsPng() {
  const w = 64, h = 64;
  const c = createCanvas(w, h, [80, 210, 255, 22]);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const border = x < 3 || x >= w - 3 || y < 3 || y >= h - 3;
      const hatch = ((x + y) % 16) < 2;
      if (border) {
        blendPixel(c, x, y, 160, 240, 255, 200);
      } else if (hatch) {
        blendPixel(c, x, y, 120, 225, 255, 45);
      }
    }
  }
  return encodePngRGBA(w, h, c.data);
}

function buildBlueprintGridPng(withCubeIcon) {
  const w = 256, h = 256;
  const c = createCanvas(w, h, [28, 72, 138, 255]);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const major = (x % 64 === 0) || (y % 64 === 0);
      const minor = (x % 16 === 0) || (y % 16 === 0);
      if (major) blendPixel(c, x, y, 165, 212, 255, 110);
      else if (minor) blendPixel(c, x, y, 130, 185, 245, 45);
    }
  }
  if (withCubeIcon) {
    // Crisp isometric cube outline in center
    const cx = 128, cy = 128, r = 48;
    const top = [cx, cy - r];
    const leftTop = [cx - r * 0.866, cy - r * 0.5];
    const rightTop = [cx + r * 0.866, cy - r * 0.5];
    const mid = [cx, cy];
    const leftBot = [cx - r * 0.866, cy + r * 0.5];
    const rightBot = [cx + r * 0.866, cy + r * 0.5];
    const bot = [cx, cy + r];
    const col = [235, 248, 255, 230];
    for (const [a, b] of [
      [top, leftTop], [top, rightTop], [leftTop, mid], [rightTop, mid],
      [leftTop, leftBot], [rightTop, rightBot], [mid, bot],
      [leftBot, bot], [rightBot, bot],
    ]) {
      drawCapsuleLine(c, a[0], a[1], b[0], b[1], 4, col);
    }
  }
  return encodePngRGBA(w, h, c.data);
}

function buildSheenPng() {
  const w = 64, h = 64;
  const c = createCanvas(w, h, [0, 0, 0, 0]);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const d = Math.abs((x / w) - (y / h));
      if (d < 0.35) {
        const a = Math.round(180 * Math.pow(1 - d / 0.35, 2));
        const p = (y * w + x) * 4;
        c.data[p] = 255;
        c.data[p + 1] = 255;
        c.data[p + 2] = 255;
        c.data[p + 3] = a;
      }
    }
  }
  return encodePngRGBA(w, h, c.data);
}

function buildGradientPng(w, h, topRgb, botRgb) {
  const c = createCanvas(w, h);
  for (let y = 0; y < h; y++) {
    const t = y / Math.max(1, h - 1);
    const r = Math.round(topRgb[0] + (botRgb[0] - topRgb[0]) * t);
    const g = Math.round(topRgb[1] + (botRgb[1] - topRgb[1]) * t);
    const b = Math.round(topRgb[2] + (botRgb[2] - topRgb[2]) * t);
    for (let x = 0; x < w; x++) {
      const p = (y * w + x) * 4;
      c.data[p] = r;
      c.data[p + 1] = g;
      c.data[p + 2] = b;
      c.data[p + 3] = 255;
    }
  }
  return encodePngRGBA(w, h, c.data);
}

// ---------------------------------------------------------------------------
// Voxel .vm ('P' and 'T' XRAW) character/outfit sculpting
// ---------------------------------------------------------------------------

function createVoxelModelP(sx, sy, sz, px, py, pz, painter) {
  const out = Buffer.alloc(10 + sx * sy * sz);
  out[0] = 80; // 'P'
  out[1] = sx;
  out[2] = sy;
  out[3] = sz;
  out[4] = px;
  out[5] = py;
  out[6] = pz;
  out[7] = 0;
  out[8] = 0;
  out[9] = 0;
  let idx = 10;
  for (let z = 0; z < sz; z++) {
    for (let y = 0; y < sy; y++) {
      for (let x = 0; x < sx; x++) {
        out[idx++] = painter(x, y, z, sx, sy, sz) || 0;
      }
    }
  }
  return out;
}

function createVoxelModelT(sx, sy, sz, px, py, pz, tx, ty, tz, painter) {
  const out = Buffer.alloc(13 + sx * sy * sz);
  out[0] = 84; // 'T'
  out[1] = sx;
  out[2] = sy;
  out[3] = sz;
  out[4] = px;
  out[5] = py;
  out[6] = pz;
  out[7] = tx;
  out[8] = ty;
  out[9] = tz;
  out[10] = 0;
  out[11] = 0;
  out[12] = 0;
  let idx = 13;
  for (let z = 0; z < sz; z++) {
    for (let y = 0; y < sy; y++) {
      for (let x = 0; x < sx; x++) {
        out[idx++] = painter(x, y, z, sx, sy, sz) || 0;
      }
    }
  }
  return out;
}

// Fixed non-placeholder palette bands in character.pal (1..180)
const FIXED_COLOR_RAMPS = {
  gray: [9, 10, 11, 12],
  white: [13, 14, 15, 16],
  charcoal: [18, 20, 22, 24],
  cream: [25, 26, 27, 28],
  pink: [33, 34, 35, 36],
  violet: [49, 50, 51, 52],
  purple: [53, 54, 55, 56],
  blue: [61, 62, 63, 64],
  sky: [69, 70, 71, 72],
  navy: [73, 74, 75, 76],
  teal: [77, 78, 79, 80],
  olive: [81, 82, 83, 84],
  sage: [89, 90, 91, 92],
  forest: [97, 98, 99, 100],
  tan: [105, 106, 107, 108],
  gold: [113, 114, 115, 116],
  amber: [121, 122, 123, 124],
  orange: [125, 126, 127, 128],
  red: [137, 138, 139, 140],
  maroon: [145, 146, 147, 148],
  brown: [153, 154, 155, 156],
  leather: [161, 162, 163, 164],
  darkbrown: [169, 170, 171, 172],
  green: [97, 98, 102, 104],
  skin_human: [117, 118, 119, 120],
  skin_eyra: [106, 107, 108, 109],
  skin_gnarl: [153, 154, 155, 162],
  skin_khornos: [65, 66, 67, 68],
  skin_frizard: [89, 90, 91, 92],
  bone: [25, 26, 27, 28],
};

function selectColorHelper(lower, swapKeys) {
  const has = (k) => Boolean(swapKeys && swapKeys.has(k));

  // Theme-aware non-swapped fallback colors
  let clothRamp = FIXED_COLOR_RAMPS.blue;
  let trimRamp = FIXED_COLOR_RAMPS.leather;
  let accentRamp = FIXED_COLOR_RAMPS.gold;
  let legRamp = FIXED_COLOR_RAMPS.navy;
  let bootRamp = FIXED_COLOR_RAMPS.darkbrown;

  if (lower.includes('santa') || lower.includes('christmas') || lower.includes('sweater')) {
    clothRamp = FIXED_COLOR_RAMPS.red;
    trimRamp = FIXED_COLOR_RAMPS.white;
    accentRamp = FIXED_COLOR_RAMPS.forest;
  } else if (lower.includes('farmer') || lower.includes('harvester') || lower.includes('lumberjack')) {
    clothRamp = FIXED_COLOR_RAMPS.green;
    trimRamp = FIXED_COLOR_RAMPS.leather;
    legRamp = FIXED_COLOR_RAMPS.navy;
  } else if (lower.includes('king') || lower.includes('queen') || lower.includes('prince') || lower.includes('princess') || lower.includes('noble')) {
    clothRamp = FIXED_COLOR_RAMPS.purple;
    trimRamp = FIXED_COLOR_RAMPS.gold;
    accentRamp = FIXED_COLOR_RAMPS.red;
  } else if (lower.includes('knight') || lower.includes('captain') || lower.includes('guardian') || lower.includes('sentinel') || lower.includes('warrior') || lower.includes('defender')) {
    clothRamp = FIXED_COLOR_RAMPS.gray;
    trimRamp = FIXED_COLOR_RAMPS.charcoal;
    accentRamp = FIXED_COLOR_RAMPS.gold;
    legRamp = FIXED_COLOR_RAMPS.gray;
    bootRamp = FIXED_COLOR_RAMPS.charcoal;
  } else if (lower.includes('botanist') || lower.includes('gnarl') || lower.includes('shaman') || lower.includes('cactoid')) {
    clothRamp = FIXED_COLOR_RAMPS.forest;
    trimRamp = FIXED_COLOR_RAMPS.brown;
    accentRamp = FIXED_COLOR_RAMPS.sage;
    legRamp = FIXED_COLOR_RAMPS.darkbrown;
  } else if (lower.includes('occultist') || lower.includes('mummy') || lower.includes('skeleton') || lower.includes('black_')) {
    clothRamp = FIXED_COLOR_RAMPS.charcoal;
    trimRamp = FIXED_COLOR_RAMPS.violet;
    accentRamp = FIXED_COLOR_RAMPS.cream;
    legRamp = FIXED_COLOR_RAMPS.charcoal;
  } else if (lower.includes('buccaneer') || lower.includes('sea') || lower.includes('barmaid')) {
    clothRamp = FIXED_COLOR_RAMPS.teal;
    trimRamp = FIXED_COLOR_RAMPS.leather;
    accentRamp = FIXED_COLOR_RAMPS.cream;
  } else if (lower.includes('pajamas') || lower.includes('easter') || lower.includes('bunny')) {
    clothRamp = FIXED_COLOR_RAMPS.sky;
    trimRamp = FIXED_COLOR_RAMPS.cream;
    accentRamp = FIXED_COLOR_RAMPS.pink;
 } else if (lower.includes('blacksmith') || lower.includes('kindler')) {
    clothRamp = FIXED_COLOR_RAMPS.leather;
    trimRamp = FIXED_COLOR_RAMPS.charcoal;
    accentRamp = FIXED_COLOR_RAMPS.orange;
    legRamp = FIXED_COLOR_RAMPS.charcoal;
  } else if (lower.includes('panda')) {
    clothRamp = FIXED_COLOR_RAMPS.white;
    trimRamp = FIXED_COLOR_RAMPS.charcoal;
    accentRamp = FIXED_COLOR_RAMPS.sage;
    legRamp = FIXED_COLOR_RAMPS.charcoal;
  } else if (lower.includes('tv') || lower.includes('monitor') || lower.includes('robot') || lower.includes('cyber') || lower.includes('mech')) {
    clothRamp = FIXED_COLOR_RAMPS.gray;
    trimRamp = FIXED_COLOR_RAMPS.sky;
    accentRamp = FIXED_COLOR_RAMPS.teal;
    legRamp = FIXED_COLOR_RAMPS.charcoal;
  } else if (lower.includes('fire') || lower.includes('flame') || lower.includes('magma') || lower.includes('lava') || lower.includes('inferno')) {
    clothRamp = FIXED_COLOR_RAMPS.charcoal;
    trimRamp = FIXED_COLOR_RAMPS.red;
    accentRamp = FIXED_COLOR_RAMPS.gold;
    legRamp = FIXED_COLOR_RAMPS.maroon;
  }

  let skinRamp = FIXED_COLOR_RAMPS.skin_human;
  if (lower.includes('eyra')) skinRamp = FIXED_COLOR_RAMPS.skin_eyra;
  else if (lower.includes('gnarl')) skinRamp = FIXED_COLOR_RAMPS.skin_gnarl;
  else if (lower.includes('khornos')) skinRamp = FIXED_COLOR_RAMPS.skin_khornos;
  else if (lower.includes('frizard')) skinRamp = FIXED_COLOR_RAMPS.skin_frizard;
  else if (lower.includes('skeleton') || lower.includes('skull')) skinRamp = FIXED_COLOR_RAMPS.bone;
  else if (lower.includes('snowman')) skinRamp = FIXED_COLOR_RAMPS.white;
  else if (lower.includes('pumpkin')) skinRamp = FIXED_COLOR_RAMPS.orange;
  else if (lower.includes('frankenstein') || lower.includes('cactoid')) skinRamp = FIXED_COLOR_RAMPS.sage;
  else if (lower.includes('mummy')) skinRamp = FIXED_COLOR_RAMPS.cream;
  if (!has('torso_primary')) {
    if (has('detail_primary')) {
      clothRamp = [185, 186, 187, 188];
    } else if (has('metal_primary')) {
      clothRamp = [225, 226, 227, 228];
    }
  }
  if (!has('torso_secondary') && has('detail_secondary')) {
    trimRamp = [189, 190, 191, 192];
  }
  if (lower.includes('gembot')) {
    clothRamp = FIXED_COLOR_RAMPS.teal;
    trimRamp = FIXED_COLOR_RAMPS.purple;
    legRamp = FIXED_COLOR_RAMPS.teal;
  }

  const pickSwap = (swapKey, bandStart, fallbackRamp, shadeIdx = 1) => {
    if (has(swapKey)) return bandStart + shadeIdx;
    return fallbackRamp[Math.min(fallbackRamp.length - 1, shadeIdx)];
  };

  const isRaceWithSkinSwap = !lower.includes('snowman') && !lower.includes('pumpkin') && !lower.includes('skeleton') && !lower.includes('cactoid') && !lower.includes('mummy');

  return {
    skin: (s = 2) => ((has('skin') || isRaceWithSkinSwap) ? Math.min(240, 233 + s) : skinRamp[Math.min(3, s)]),
    hair: (s = 1) => ((has('hair') || isRaceWithSkinSwap) ? Math.min(244, 241 + s) : FIXED_COLOR_RAMPS.darkbrown[Math.min(3, s)]),
    eyeIris: () => 246,
    eyePupil: () => 249,
    eyeWhite: () => 245,
    torso1: (s = 1) => pickSwap('torso_primary', 209, clothRamp, s),
    torso2: (s = 1) => pickSwap('torso_secondary', 213, trimRamp, s),
    arms1: (s = 1) => pickSwap('arms_primary', 201, clothRamp, s),
    arms2: (s = 1) => pickSwap('arms_secondary', 205, trimRamp, s),
    legs1: (s = 1) => pickSwap('legs_primary', 193, legRamp, s),
    legs2: (s = 1) => pickSwap('legs_secondary', 197, bootRamp, s),
    metal1: (s = 1) => (has('metal_primary') ? 225 + s : (s >= 2 ? 226 : 225)),
    metal2: (s = 1) => (has('metal_secondary') ? 229 + s : (s >= 2 ? 230 : 229)),
    detail1: (s = 1) => pickSwap('detail_primary', 185, accentRamp, s),
    detail2: (s = 1) => pickSwap('detail_secondary', 189, trimRamp, s),
    fixed: (ramp, s = 1) => FIXED_COLOR_RAMPS[ramp][Math.min(3, s)],
  };
}

/**
 * Builds an authentic, bone-aligned `'P'` or `'T'` XRAW `.vm` model for any character part
 * or prop fallback, respecting `character.pal` fixed indices and declared swap bands.
 */
function buildVmModel(logicalPath, partMeta = null) {
  const lower = logicalPath.toLowerCase();
  const swapKeys = partMeta && partMeta.swapKeys;
  const col = selectColorHelper(lower, swapKeys);
  const bone = (partMeta && partMeta.bone) || null;

  const isLlamoo = lower.includes('llamoo');
  const isSkeleton = lower.includes('skeleton') || lower.includes('skull');
  const isSnowman = lower.includes('snowman');
  const isPumpkin = lower.includes('pumpkin');
  const isSanta = lower.includes('santahat') || lower.includes('santa');
  const isCrown = lower.includes('crown') || lower.includes('king') || lower.includes('queen') || lower.includes('prince') || lower.includes('princess');
  const isHelmet = lower.includes('helmet') || lower.includes('knight') || lower.includes('armor') || lower.includes('guardian') || lower.includes('sentinel') || lower.includes('defender');
  const isSunglasses = lower.includes('sunglass');
  const isRoundShades = lower.includes('round_sunglass');
  const isHat = isSanta || lower.includes('hat') || lower.includes('cap') || lower.includes('hood') || lower.includes('captain') || lower.includes('buccaneer');
  const isBunny = lower.includes('bunny');
  const isReindeer = lower.includes('reindeer');
  const isEyra = lower.includes('eyra');
  const isKhornos = lower.includes('khornos');
  const isGnarl = lower.includes('gnarl');
  const isFrizard = lower.includes('frizard');
  const isCactoid = lower.includes('cactoid');
  const isMummy = lower.includes('mummy');
  const isFrank = lower.includes('frankenstein');
  const isDress = (partMeta && partMeta.skeleton_variant === 'player-dress') || lower.includes('dress') || lower.includes('yukata') || lower.includes('princess') || lower.includes('queen') || lower.includes('barmaid');
  const isWide = (partMeta && partMeta.skeleton_variant === 'player-wide_torso') || isHelmet || lower.includes('sweater') || lower.includes('jacket');
// Custom voxel sculpts for unarchived skins (Panda, TV/Monitor, Fire/Magma, Blacksmith)
  if (lower.includes('panda')) {
    if (lower.includes('head') || bone === 'head') {
      return createVoxelModelP(12, 12, 12, 6, 6, 0, (x, y, z) => {
        if (z >= 10 && (x <= 3 || x >= 8) && y >= 4 && y <= 8) return col.fixed('charcoal', 2);
        if (y >= 10 && z >= 3 && z <= 6 && (x === 3 || x === 4 || x === 7 || x === 8)) return col.fixed('charcoal', 3);
        if (y === 11 && z === 5 && (x === 4 || x === 7)) return col.fixed('white', 3);
        if (y === 11 && z === 3 && (x === 5 || x === 6)) return col.fixed('charcoal', 3);
        if (z <= 9 && x >= 1 && x <= 10 && y >= 1 && y <= 10) return col.fixed('white', 2);
        return 0;
      });
    }
    if (lower.includes('torso') || bone === 'torso') {
      return createVoxelModelP(10, 6, 12, 5, 3, 0, (x, y, z) => {
        if (z >= 9) return col.fixed('charcoal', 2);
        if (z === 4) return col.fixed('sage', 2);
        return col.fixed('white', 2);
      });
    }
  }

  if (lower.includes('tv') || lower.includes('monitor')) {
    if (lower.includes('head') || bone === 'head') {
      return createVoxelModelP(14, 12, 13, 7, 6, 0, (x, y, z) => {
        if (z >= 11 && ((x === 4 && y === 5) || (x === 9 && y === 6))) return col.fixed('gray', 1);
        if (z >= 11) return 0;
        if (y === 11 && x >= 2 && x <= 11 && z >= 2 && z <= 9) {
          if ((z === 7 && (x === 4 || x === 9)) || (z === 4 && x >= 5 && x <= 8)) return col.fixed('sky', 3);
          return col.fixed('navy', 3);
        }
        return col.fixed('cream', 1);
      });
    }
    if (lower.includes('torso') || bone === 'torso') {
      return createVoxelModelP(10, 6, 12, 5, 3, 0, (x, y, z) => {
        if (y === 5 && z >= 4 && z <= 8 && x >= 3 && x <= 6) return col.fixed('sky', 2);
        if (z === 2 || z === 10) return col.fixed('charcoal', 2);
        return col.fixed('gray', 2);
      });
    }
  }

  if (lower.includes('fire') || lower.includes('flame') || lower.includes('magma') || lower.includes('lava')) {
    if (lower.includes('head') || bone === 'head') {
      return createVoxelModelP(12, 12, 14, 6, 6, 0, (x, y, z) => {
        if (z >= 10) {
          return ((x + y + z) % 2 === 0 && x >= 2 && x <= 9 && y >= 2 && y <= 9) ? col.fixed('gold', 3) : 0;
        }
        if (y === 11 && z === 5 && (x === 3 || x === 4 || x === 7 || x === 8)) return col.fixed('gold', 3);
        if (x >= 1 && x <= 10 && y >= 1 && y <= 10) {
          return (z % 3 === 0) ? col.fixed('orange', 2) : col.fixed('red', 2);
        }
        return 0;
      });
    }
    if (lower.includes('torso') || bone === 'torso') {
      return createVoxelModelP(10, 6, 12, 5, 3, 0, (x, y, z) => {
        if (y === 5 && x >= 3 && x <= 6 && z >= 3 && z <= 9) return col.fixed('orange', 2);
        return col.fixed('charcoal', 2);
      });
    }
  }

  if (lower.includes('blacksmith')) {
    if (lower.includes('torso') || bone === 'torso') {
      return createVoxelModelP(10, 6, 12, 5, 3, 0, (x, y, z) => {
        if (y === 5 && x >= 2 && x <= 7 && z <= 9) return col.fixed('leather', 2);
        if (z === 4) return col.fixed('charcoal', 2);
        return col.fixed('maroon', 1);
      });
    }
  }
  // Llamoo quadruped parts aligned with animations/skeletons/skeleton_variants/llamoo
  if (isLlamoo && !lower.includes('pajamas')) {
    if (lower.includes('head') || bone === 'head') {
      return createVoxelModelP(14, 16, 18, 7, 6, 2, (x, y, z) => {
        // Tall fuzzy ears
        if (z >= 13 && z <= 17 && y >= 4 && y <= 7 && (x <= 3 || x >= 10)) {
          return (x === 2 || x === 11) && z <= 15 ? col.fixed('pink', 2) : col.fixed('cream', 2);
        }
        // Snout protruding +Y
        if (y >= 11 && z >= 2 && z <= 7 && x >= 4 && x <= 9) {
          if (y === 15 && z === 5 && (x === 5 || x === 8)) return col.eyePupil();
          if (y === 15 && z === 3 && x >= 5 && x <= 8) return col.fixed('brown', 1);
          return col.fixed('tan', 2);
        }
        if (z >= 13 || y >= 12) return 0;
        if (x <= 1 || x >= 12 || y <= 1) return 0;
        // Eyes
        if (y === 11 && z >= 7 && z <= 8 && (x === 3 || x === 10)) return col.eyePupil();
        return col.fixed('cream', (x + y + z) % 3 === 0 ? 1 : 2);
      });
    }
    if (lower.includes('torso') || bone === 'torso') {
      return createVoxelModelP(18, 22, 16, 9, 11, 5, (x, y, z) => {
        const dx = Math.min(x, 17 - x);
        const dy = Math.min(y, 21 - y);
        if (dx === 0 && dy === 0) return 0;
        if (z <= 1 && (dx <= 1 || dy <= 1)) return 0;
        if (z >= 14 && (dx <= 1 || dy <= 1)) return 0;
        // Saddle blanket strip on back
        if (z >= 13 && y >= 6 && y <= 15 && x >= 3 && x <= 14) return col.fixed('teal', 1);
        return col.fixed('cream', (x + y + z) % 4 === 0 ? 1 : 3);
      });
    }
    return createVoxelModelP(6, 6, 12, 3, 3, 11, (x, y, z) => {
      if ((x === 0 || x === 5) && (y === 0 || y === 5)) return 0;
      return z <= 2 ? col.fixed('darkbrown', 1) : col.fixed('cream', 2);
    });
  }

  // HEAD
  if (bone === 'head' || /[-_]head/.test(lower) || lower.endsWith('head.vm')) {
    const hasTallCrown = isBunny || isReindeer || isKhornos || isGnarl || isSanta || isCrown || isHat;
    const sz = hasTallCrown ? 26 : 20;
    const sx = isEyra || isFrizard || isKhornos ? 24 : 20;
    const sy = isFrizard ? 22 : 20;
    const px = sx >> 1;
    const py = 10;
    const pz = 2;
    const hx0 = px - 8;
    const hx1 = px + 7;
    const hy0 = py - 8;
    const hy1 = py + 7;

    return createVoxelModelP(sx, sy, sz, px, py, pz, (x, y, z) => {
      // Special tall headgear / antlers / ears above head z >= 18
      if (isBunny && z >= 17 && y >= hy0 + 4 && y <= hy0 + 7) {
        if ((x >= px - 5 && x <= px - 3) || (x >= px + 2 && x <= px + 4)) {
          if (y === hy0 + 6 && z <= 23 && (x === px - 4 || x === px + 3)) return col.fixed('pink', 2);
          return col.detail1(2);
        }
      }
      if ((isReindeer || isGnarl) && z >= 17 && y >= py - 2 && y <= py + 2) {
        if (x === hx0 + 2 || x === hx1 - 2) return col.fixed('darkbrown', 2);
        if (z >= 21 && (x === hx0 + 1 || x === hx0 + 3 || x === hx1 - 1 || x === hx1 - 3)) return col.fixed('brown', 2);
      }
      if (isKhornos && z >= 15 && z <= 23 && y >= py - 2 && y <= py + 2) {
        if ((x <= hx0 && x >= hx0 - 2) || (x >= hx1 && x <= hx1 + 2)) {
          if (z >= 17) return col.fixed('cream', z >= 21 ? 3 : 1);
        }
      }
      if (isCrown && z >= 17 && z <= 21 && x >= hx0 + 2 && x <= hx1 - 2 && y >= hy0 + 2 && y <= hy1 - 2) {
        const edge = x === hx0 + 2 || x === hx1 - 2 || y === hy0 + 2 || y === hy1 - 2;
        if (edge && (z <= 19 || (x + y) % 2 === 0)) {
          return (z === 18 && (x === px || y === py)) ? col.fixed('red', 2) : col.metal1(2);
        }
      }
      if (isSanta && z >= 16) {
        if (z <= 17 && x >= hx0 && x <= hx1 && y >= hy0 && y <= hy1) return col.detail2(2); // white fur brim
        if (z >= 18 && z <= 23) {
          const inset = Math.floor((z - 17) * 0.8);
          if (x >= hx0 + inset && x <= hx1 - inset && y >= hy0 + inset && y <= hy1 - inset) return col.detail1(1);
        }
        if (z >= 23 && Math.abs(x - px) <= 1 && Math.abs(y - py) <= 1) return col.detail2(3); // pompom
      } else if (isHat && !isSanta) {
        if (z === 16 && x >= hx0 - 1 && x <= hx1 + 1 && y >= hy0 - 1 && y <= hy1 + 1) return col.detail2(1);
        if (z >= 17 && z <= 21 && x >= hx0 + 2 && x <= hx1 - 2 && y >= hy0 + 2 && y <= hy1 - 2) {
          return z === 17 ? col.metal1(1) : col.detail1(1);
        }
      }

      // Eyra long elf ears
      if (isEyra && z >= 7 && z <= 11 && y >= py - 2 && y <= py + 1) {
        if ((x < hx0 && x >= hx0 - 3 && z <= 10) || (x > hx1 && x <= hx1 + 3 && z <= 10)) {
          return col.skin(2);
        }
      }

      // Frizard snout (+Y) and crest
      if (isFrizard && y > hy1 && y <= hy1 + 3 && x >= px - 4 && x <= px + 3 && z >= 2 && z <= 7) {
        if (y === hy1 + 3 && z === 6 && (x === px - 2 || x === px + 1)) return col.eyePupil();
        return col.skin(2);
      }

      if (x < hx0 || x > hx1 || y < hy0 || y > hy1 || z >= 18) return 0;

      const dx = Math.min(x - hx0, hx1 - x);
      const dy = Math.min(y - hy0, hy1 - y);
      if (z >= 16 && (dx < 2 || dy < 2)) return 0; // rounded top
      if (z <= 1 && (dx === 0 || dy === 0)) return 0; // chin bevel
      if (dx === 0 && dy === 0) return 0;

      // Knight helmet visor
      if (isHelmet && (z >= 14 || y <= hy0 + 3 || dx <= 1)) {
        if (y >= hy1 - 1 && z >= 6 && z <= 9 && x >= px - 4 && x <= px + 3) return 0;
        if (z === 15 && y >= hy1 - 1) return col.metal1(2);
        return col.metal2(dx <= 1 ? 1 : 2);
      }

      // Front face (+Y: y === hy1 || y === hy1 - 1)
      const isFront = y >= hy1 - 1;
      if (isFront) {
        // Hairline / bangs
        const isBald = lower.includes('bald');
        const isBuzz = lower.includes('buzzcut') || lower.includes('shaved');
        if (!isBald && !isSkeleton && !isSnowman && !isPumpkin && !isMummy && !isFrizard && !isCactoid) {
          if (z >= 14) {
            if (!isBuzz && z === 14 && (x < hx0 + 3 || x > hx1 - 3 || (x >= px - 1 && x <= px + 1))) {
              return col.hair(1);
            }
            if (z >= 15) return col.hair((x + z) % 2);
          }
        }
        // Sunglasses
        if (isSunglasses && z >= 6 && z <= 10 && x >= hx0 + 2 && x <= hx1 - 2) {
          if (x === px - 1 || x === px) return z === 9 ? col.fixed('charcoal', 1) : col.skin(2);
          if (isRoundShades && (z === 6 || z === 10) && (x === hx0 + 2 || x === hx1 - 2)) return col.skin(2);
          return (z === 9 && (x === hx0 + 3 || x === px + 2)) ? col.fixed('gray', 3) : col.fixed('charcoal', 0);
        }
        // Expressive 2x3 eyes
        if (z >= 6 && z <= 9 && ((x >= hx0 + 3 && x <= hx0 + 5) || (x >= hx1 - 5 && x <= hx1 - 3))) {
          if (z === 9) return (isSkeleton || isMummy) ? col.fixed('charcoal', 1) : col.hair(2); // eyebrow
          if (isPumpkin) return col.fixed('gold', 3); // glowing jack-o-lantern eyes
          const isOuter = x === hx0 + 3 || x === hx1 - 3;
          if (isOuter) return col.eyeWhite();
          if (z === 8 && (x === hx0 + 4 || x === hx1 - 4)) return col.eyeWhite();
          return z === 7 ? col.eyePupil() : col.eyeIris();
        }
        // Goatee / beard / mustache
        if (lower.includes('goatee') || lower.includes('beard') || lower.includes('villager_02')) {
          if (z <= 4 && x >= px - 3 && x <= px + 2) return col.hair(1);
          if (z === 5 && x >= px - 2 && x <= px + 1) return col.hair(0);
        }
        // Reindeer red nose / snowman carrot / mouth
        if (isReindeer && z === 5 && (x === px - 1 || x === px)) return col.fixed('red', 2);
        if (isSnowman && z === 5 && (x === px - 1 || x === px)) return col.fixed('orange', 2);
        if (z === 3 && x >= px - 2 && x <= px + 1) {
          if (isPumpkin) return col.fixed('gold', 2);
          if (isSkeleton) return col.fixed('charcoal', 1);
          return col.skin(3);
        }
        // Frankenstein forehead scar & bolts
        if (isFrank && z === 13 && x >= px - 4 && x <= px + 2) return col.fixed('charcoal', 1);
        // Subtle blush
        if (z === 4 && (x === hx0 + 2 || x === hx1 - 2)) return col.fixed('pink', 2);
        return y === hy1 ? col.skin(1) : col.skin(2);
      }

      // Ears & Frankenstein bolts on sides
      if (isFrank && z >= 4 && z <= 6 && (x === hx0 || x === hx1) && y >= py - 1 && y <= py + 1) {
        return col.metal2(2);
      }
      if (!isSkeleton && !isSnowman && !isPumpkin && !isMummy) {
        if (dx === 0 && y >= py - 2 && y <= py + 2 && z >= 5 && z <= 9) return col.skin(3);
        const isLongHair = lower.includes('long') || lower.includes('bob') || lower.includes('bun') || lower.includes('queen') || lower.includes('princess') || lower.includes('warrioress') || lower.includes('barmaid');
        if (y <= hy0 + 2 || z >= 14 || (isLongHair && y <= py && z >= 2)) {
          return col.hair((x + y + z) % 3);
        }
        if (lower.includes('bun') && y <= hy0 + 1 && z >= 11 && z <= 15 && Math.abs(x - px) <= 3) {
          return col.hair(1);
        }
      }
      if (isMummy && (z + x) % 4 === 0) return col.fixed('tan', 2);
      if (isPumpkin && (x % 3 === 0)) return col.fixed('amber', 1);
      return z <= 2 ? col.skin(3) : col.skin(2);
    });
  }

  // TORSO / BODY
  if (bone === 'torso' || /[-_](?:torso|body)/.test(lower) || lower.endsWith('torso.vm')) {
    const sx = isWide ? 24 : 22;
    const sy = isDress ? 14 : 12;
    const sz = isDress ? 24 : 21;
    const px = sx >> 1;
    const py = sy >> 1;
    const pz = isDress ? 7 : 5;
    return createVoxelModelP(sx, sy, sz, px, py, pz, (x, y, z) => {
      const dx = Math.min(x, sx - 1 - x);
      const dy = Math.min(y, sy - 1 - y);
      if (z >= sz - 2 && (dx < 5 || dy < 2)) return z === sz - 2 ? col.skin(2) : 0;
      if (dx === 0 && dy === 0) return 0;
      if (z >= sz - 4 && dx <= 1 && dy <= 1) return 0;

      // Taper waist slightly unless dress/robe
      if (!isDress && z >= 4 && z <= 10 && dx === 0) return 0;

      // Skeleton ribcage
      if (isSkeleton) {
        if (z <= 3) return col.fixed('bone', 1);
        if (y >= sy - 2 && (z % 3 === 0) && dx >= 2) return col.fixed('bone', 2);
        if (x >= px - 1 && x <= px) return col.fixed('bone', 1);
        if (y <= 1) return col.fixed('bone', 0);
        return col.torso1(1);
      }

      // Belt & buckle
      if (z === pz + 1 || z === pz + 2) {
        if (y === sy - 1 && x >= px - 2 && x <= px + 1) return col.metal1(2);
        return col.detail2(1);
      }

      // Front collar / placket / vest / corset / apron
      if (y === sy - 1) {
        if (z >= sz - 6 && x >= px - 3 && x <= px + 2) {
          if (z >= sz - 4 && x >= px - 2 && x <= px + 1) return col.skin(2);
          return col.torso2(2);
        }
        if (lower.includes('zipper') && z > pz + 2 && (x === px - 1 || x === px)) {
          return col.metal1(2);
        }
        if ((lower.includes('vest') || lower.includes('corset') || lower.includes('blacksmith')) && dx >= 3 && z > pz + 2 && z < sz - 4) {
          return col.detail1(1);
        }
        if (z > pz + 2 && z < sz - 6 && (x === px - 1 || x === px)) {
          return col.torso2(1);
        }
      }

      // Cape / cloak on back (-Y)
      if ((isCrown || isKnightOrRoyal(lower)) && y <= 1 && z <= sz - 4) {
        return col.detail1(z <= 3 ? 2 : 1);
      }

      // Sweater stripes / pattern shirt
      if (lower.includes('sweater') || lower.includes('pattern') || lower.includes('pajamas')) {
        if (z % 4 === 0) return col.torso2(2);
      }

      if (z < pz) {
        if (!isDress && y === sy - 1 && z < 2 && (x === px - 1 || x === px)) return 0;
        return col.torso1(2);
      }
      if (dx <= 1 || dy === 0) return col.torso1(2);
      return z >= sz - 6 ? col.torso1(0) : col.torso1(1);
    });
  }

  // ARM R (extends outward along +X, includes 'T' tool_pos at right hand!)
  if (bone === 'arm_r' || /[-_]arm[-_]?r/.test(lower)) {
    return createVoxelModelT(14, 7, 7, 1, 3, 3, 12, 5, 3, (x, y, z) => {
      const dy = Math.min(y, 6 - y);
      const dz = Math.min(z, 6 - z);
      if (dy === 0 && dz === 0 && (x === 0 || x >= 12)) return 0;
      if (dy === 0 && dz === 0) return 0;
      if (x >= 10) return isSkeleton ? col.fixed('bone', 2) : col.skin(2); // hand
      if (x === 9) return col.arms2(2); // cuff
      if (isHelmet && x <= 4) return col.metal1(2); // shoulder pauldron
      if (x <= 3) return col.arms2(1);
      return (dy <= 1 && dz <= 1) ? col.arms1(1) : col.arms1(2);
    });
  }

  // ARM L (extends outward along -X)
  if (bone === 'arm_l' || /[-_]arm[-_]?l/.test(lower)) {
    return createVoxelModelP(14, 7, 7, 12, 3, 3, (x, y, z) => {
      const dy = Math.min(y, 6 - y);
      const dz = Math.min(z, 6 - z);
      if (dy === 0 && dz === 0 && (x === 13 || x <= 1)) return 0;
      if (dy === 0 && dz === 0) return 0;
      if (x <= 3) return isSkeleton ? col.fixed('bone', 2) : col.skin(2); // hand
      if (x === 4) return col.arms2(2); // cuff
      if (isHelmet && x >= 9) return col.metal1(2); // shoulder pauldron
      if (x >= 10) return col.arms2(1);
      return (dy <= 1 && dz <= 1) ? col.arms1(1) : col.arms1(2);
    });
  }

  // Generic arm
  if (/[-_]arm(?:[^a-z]|$)/.test(lower)) {
    return createVoxelModelP(7, 7, 14, 3, 3, 11, (x, y, z) => (z <= 3 ? col.skin(2) : col.arms1(1)));
  }

  // LEG R / LEG L (hip pivot at z=11 so boots rest flat on z=0)
  if (bone === 'leg_r' || bone === 'leg_l' || /[-_]leg/.test(lower)) {
    return createVoxelModelP(8, 9, 13, 4, 4, 11, (x, y, z, sx, sy) => {
      const dx = Math.min(x, sx - 1 - x);
      const dy = Math.min(y, sy - 1 - y);
      if (dx === 0 && dy === 0) return 0;
      if (z <= 4) {
        if (z === 0 && y >= sy - 1) return 0; // boot toe bevel
        if (z === 4) return col.legs2(0); // boot cuff
        return y >= sy - 2 && z === 1 ? col.legs2(2) : col.legs2(1);
      }
      if (isSkeleton) return col.fixed('bone', 2);
      if (isHelmet) return col.metal2(1);
      return (dx === 0 || dy === 0) ? col.legs1(2) : col.legs1(1);
    });
  }

  // Generic prop/accessory .vm fallback
  return createVoxelModelP(8, 8, 8, 4, 4, 0, (x, y, z) => {
    const dx = Math.min(x, 7 - x);
    const dy = Math.min(y, 7 - y);
    if (dx === 0 && dy === 0 && (z === 0 || z === 7)) return 0;
    return z >= 6 ? col.fixed('gold', 2) : col.fixed('blue', 1);
  });
}

function isKnightOrRoyal(lower) {
  return lower.includes('king') || lower.includes('queen') || lower.includes('prince') || lower.includes('princess') || lower.includes('knight') || lower.includes('noble');
}

// ---------------------------------------------------------------------------
// Quaternion & Animation Synthesis for ALL 20 Streamed Animations
// ---------------------------------------------------------------------------

function quatMul(a, b) {
  const ax = a[0], ay = a[1], az = a[2], aw = a[3];
  const bx = b[0], by = b[1], bz = b[2], bw = b[3];
  return [
    aw * bx + ax * bw + ay * bz - az * by,
    aw * by - ax * bz + ay * bw + az * bx,
    aw * bz + ax * by - ay * bx + az * bw,
    aw * bw - ax * bx - ay * by - az * bz,
  ];
}

function quatEulerDeg(rxDeg, ryDeg, rzDeg) {
  const rx = (rxDeg * Math.PI) / 360;
  const ry = (ryDeg * Math.PI) / 360;
  const rz = (rzDeg * Math.PI) / 360;
  const qx = [Math.sin(rx), 0, 0, Math.cos(rx)];
  const qy = [0, Math.sin(ry), 0, Math.cos(ry)];
  const qz = [0, 0, Math.sin(rz), Math.cos(rz)];
  return quatMul(qz, quatMul(qy, qx)).map((n) => Number(n.toFixed(4)));
}

function makePose(restPos, restRot, dx = 0, dy = 0, dz = 0, rx = 0, ry = 0, rz = 0, time = 0) {
  const rot = (rx || ry || rz) ? quatMul(quatEulerDeg(rx, ry, rz), restRot) : restRot;
  return {
    time,
    value: rot.map((n) => Number(n.toFixed(4))),
    pos: [
      Number((restPos[0] + dx).toFixed(3)),
      Number((restPos[1] + dy).toFixed(3)),
      Number((restPos[2] + dz).toFixed(3)),
    ],
  };
}

function buildAnimationFallback(logicalPath) {
  const name = path.basename(logicalPath, '.json');
  const lower = name.toLowerCase();
  const R = {
    leg_r: DEFAULT_BONES[0].rotation[0],
    leg_l: DEFAULT_BONES[1].rotation[0],
    torso: DEFAULT_BONES[2].rotation[0],
    arm_r: DEFAULT_BONES[3].rotation[0],
    arm_l: DEFAULT_BONES[4].rotation[0],
    head: DEFAULT_BONES[5].rotation[0],
  };
  const ID = [0, 0, 0, 1];

  let length = 1000;
  let blendTime = 150;
  let speed = 1;
  let additiveHead = 0;
  let loop = 1;
  let priority = 1;
  let bones;

  switch (lower) {
    case 'wave': {
      length = 1200;
      loop = 0;
      additiveHead = 1;
      bones = [
        {
          name: 'arm_r',
          rotation: [
            makePose(R.arm_r.pos, ID, 0, 0.5, 4.5, 0, 0, 145, 0),
            makePose(R.arm_r.pos, ID, 0, 0.5, 4.5, 0, 0, 115, 250),
            makePose(R.arm_r.pos, ID, 0, 0.5, 4.5, 0, 0, 155, 500),
            makePose(R.arm_r.pos, ID, 0, 0.5, 4.5, 0, 0, 115, 750),
            makePose(R.arm_r.pos, ID, 0, 0.5, 4.5, 0, 0, 145, 1000),
          ],
        },
        {
          name: 'head',
          rotation: [
            makePose(R.head.pos, ID, 0, 0, 0, 0, -8, 0, 0),
            makePose(R.head.pos, ID, 0, 0, 0, 0, 8, 0, 600),
            makePose(R.head.pos, ID, 0, 0, 0, 0, 0, 0, 1100),
          ],
        },
      ];
      break;
    }

    case 'raise_hand': {
      length = 1400;
      loop = 0;
      additiveHead = 1;
      bones = [
        {
          name: 'arm_r',
          rotation: [
            makePose(R.arm_r.pos, ID, 0, 1.0, 5.0, 0, 0, 155, 0),
            makePose(R.arm_r.pos, ID, 0, 1.0, 5.5, 0, 0, 162, 700),
            makePose(R.arm_r.pos, ID, 0, 1.0, 5.0, 0, 0, 155, 1300),
          ],
        },
        {
          name: 'head',
          rotation: [
            makePose(R.head.pos, ID, 0, 0, 0, -8, 0, 0, 0),
            makePose(R.head.pos, ID, 0, 0, 0, -10, 0, 0, 700),
            makePose(R.head.pos, ID, 0, 0, 0, 0, 0, 0, 1300),
          ],
        },
      ];
      break;
    }

    case 'yes': {
      length = 900;
      loop = 0;
      additiveHead = 1;
      bones = [
        {
          name: 'head',
          rotation: [
            makePose(R.head.pos, ID, 0, 0, 0, 0, 0, 0, 0),
            makePose(R.head.pos, ID, 0, 0.5, -0.3, 28, 0, 0, 180),
            makePose(R.head.pos, ID, 0, 0, 0, -8, 0, 0, 380),
            makePose(R.head.pos, ID, 0, 0.5, -0.3, 28, 0, 0, 580),
            makePose(R.head.pos, ID, 0, 0, 0, 0, 0, 0, 820),
          ],
        },
      ];
      break;
    }

    case 'no': {
      length = 900;
      loop = 0;
      additiveHead = 1;
      bones = [
        {
          name: 'head',
          rotation: [
            makePose(R.head.pos, ID, 0, 0, 0, 0, 0, 0, 0),
            makePose(R.head.pos, ID, 0, 0, 0, 0, 0, 32, 180),
            makePose(R.head.pos, ID, 0, 0, 0, 0, 0, -32, 420),
            makePose(R.head.pos, ID, 0, 0, 0, 0, 0, 26, 660),
            makePose(R.head.pos, ID, 0, 0, 0, 0, 0, 0, 850),
          ],
        },
      ];
      break;
    }

    case 'clap': {
      length = 700;
      loop = 1;
      additiveHead = 1;
      bones = [
        {
          name: 'arm_r',
          rotation: [
            makePose(R.arm_r.pos, ID, -2, 3.5, 1.5, 0, 0, -68, 0),
            makePose(R.arm_r.pos, ID, -4.5, 5.2, 2.0, 0, 0, -98, 175),
            makePose(R.arm_r.pos, ID, -2, 3.5, 1.5, 0, 0, -68, 350),
            makePose(R.arm_r.pos, ID, -4.5, 5.2, 2.0, 0, 0, -98, 525),
          ],
        },
        {
          name: 'arm_l',
          rotation: [
            makePose(R.arm_l.pos, ID, 2, 3.5, 1.5, 0, 0, 68, 0),
            makePose(R.arm_l.pos, ID, 4.5, 5.2, 2.0, 0, 0, 98, 175),
            makePose(R.arm_l.pos, ID, 2, 3.5, 1.5, 0, 0, 68, 350),
            makePose(R.arm_l.pos, ID, 4.5, 5.2, 2.0, 0, 0, 98, 525),
          ],
        },
        {
          name: 'head',
          rotation: [
            makePose(R.head.pos, ID, 0, 0, 0, 6, 0, 0, 0),
            makePose(R.head.pos, ID, 0, 0, 0, -4, 0, 0, 350),
          ],
        },
      ];
      break;
    }

    case 'confused': {
      length = 1400;
      loop = 0;
      additiveHead = 1;
      bones = [
        {
          name: 'head',
          rotation: [
            makePose(R.head.pos, ID, 0, 0, 0, 5, 22, 0, 0),
            makePose(R.head.pos, ID, 0, 0, 0, -5, -18, 10, 700),
            makePose(R.head.pos, ID, 0, 0, 0, 0, 0, 0, 1300),
          ],
        },
        {
          name: 'arm_r',
          rotation: [
            makePose(R.arm_r.pos, ID, 0, 0.5, 4.5, 0, 0, 140, 0),
            makePose(R.arm_r.pos, ID, -1.5, 1.0, 5.5, 20, 0, 155, 450),
            makePose(R.arm_r.pos, ID, 0, 0.5, 4.5, -10, 0, 135, 900),
            makePose(R.arm_r.pos, R.arm_r.value, 0, 0, 0, 0, 0, 0, 1350),
          ],
        },
        {
          name: 'arm_l',
          rotation: [
            makePose(R.arm_l.pos, ID, 0, 0, 1.0, 0, 0, 25, 0),
            makePose(R.arm_l.pos, ID, 0, 0, 1.5, 0, 0, 15, 700),
            makePose(R.arm_l.pos, R.arm_l.value, 0, 0, 0, 0, 0, 0, 1350),
          ],
        },
      ];
      break;
    }

    case 'cry': {
      length = 1200;
      loop = 1;
      additiveHead = 1;
      bones = [
        {
          name: 'torso',
          rotation: [
            makePose(R.torso.pos, ID, 0, 0, -0.5, 14, 0, 0, 0),
            makePose(R.torso.pos, ID, 0, 0, -1.0, 18, 0, 0, 300),
            makePose(R.torso.pos, ID, 0, 0, -0.5, 14, 0, 0, 600),
            makePose(R.torso.pos, ID, 0, 0, -1.0, 18, 0, 0, 900),
          ],
        },
        {
          name: 'head',
          rotation: [
            makePose(R.head.pos, ID, 0, 1.0, -0.5, 22, 0, -8, 0),
            makePose(R.head.pos, ID, 0, 1.0, -0.5, 25, 0, 8, 300),
            makePose(R.head.pos, ID, 0, 1.0, -0.5, 22, 0, -8, 600),
            makePose(R.head.pos, ID, 0, 1.0, -0.5, 25, 0, 8, 900),
          ],
        },
        {
          name: 'arm_r',
          rotation: [
            makePose(R.arm_r.pos, ID, -4.0, 3.8, 5.5, 0, 0, -125, 0),
            makePose(R.arm_r.pos, ID, -4.5, 4.2, 6.2, 0, 0, -135, 300),
            makePose(R.arm_r.pos, ID, -4.0, 3.8, 5.5, 0, 0, -125, 600),
            makePose(R.arm_r.pos, ID, -4.5, 4.2, 6.2, 0, 0, -135, 900),
          ],
        },
        {
          name: 'arm_l',
          rotation: [
            makePose(R.arm_l.pos, ID, 4.0, 3.8, 5.5, 0, 0, 125, 0),
            makePose(R.arm_l.pos, ID, 4.5, 4.2, 6.2, 0, 0, 135, 300),
            makePose(R.arm_l.pos, ID, 4.0, 3.8, 5.5, 0, 0, 125, 600),
            makePose(R.arm_l.pos, ID, 4.5, 4.2, 6.2, 0, 0, 135, 900),
          ],
        },
      ];
      break;
    }

    case 'joy': {
      length = 1000;
      loop = 0;
      additiveHead = 1;
      bones = [
        {
          name: 'torso',
          rotation: [
            makePose(R.torso.pos, ID, 0, 0, -1.5, 8, 0, 0, 0),
            makePose(R.torso.pos, ID, 0, 0, 5.0, -8, 0, 0, 300),
            makePose(R.torso.pos, ID, 0, 0, 5.5, -10, 0, 0, 500),
            makePose(R.torso.pos, ID, 0, 0, -1.0, 4, 0, 0, 800),
            makePose(R.torso.pos, ID, 0, 0, 0, 0, 0, 0, 950),
          ],
        },
        {
          name: 'leg_r',
          rotation: [
            makePose(R.leg_r.pos, R.leg_r.value, 0, 0, 0, -15, 0, 0, 0),
            makePose(R.leg_r.pos, ID, 0, 0, 5.0, 35, 0, -12, 350),
            makePose(R.leg_r.pos, R.leg_r.value, 0, 0, 0, 0, 0, 0, 900),
          ],
        },
        {
          name: 'leg_l',
          rotation: [
            makePose(R.leg_l.pos, R.leg_l.value, 0, 0, 0, -15, 0, 0, 0),
            makePose(R.leg_l.pos, ID, 0, 0, 5.0, 35, 0, 12, 350),
            makePose(R.leg_l.pos, R.leg_l.value, 0, 0, 0, 0, 0, 0, 900),
          ],
        },
        {
          name: 'arm_r',
          rotation: [
            makePose(R.arm_r.pos, R.arm_r.value, 0, 0, 0, 0, 0, 0, 0),
            makePose(R.arm_r.pos, ID, 0, 0.5, 5.5, 0, 0, 160, 350),
            makePose(R.arm_r.pos, R.arm_r.value, 0, 0, 0, 0, 0, 0, 900),
          ],
        },
        {
          name: 'arm_l',
          rotation: [
            makePose(R.arm_l.pos, R.arm_l.value, 0, 0, 0, 0, 0, 0, 0),
            makePose(R.arm_l.pos, ID, 0, 0.5, 5.5, 0, 0, -160, 350),
            makePose(R.arm_l.pos, R.arm_l.value, 0, 0, 0, 0, 0, 0, 900),
          ],
        },
        {
          name: 'head',
          rotation: [
            makePose(R.head.pos, ID, 0, 0, 0, 0, 0, 0, 0),
            makePose(R.head.pos, ID, 0, 0, 0, -14, 0, 0, 350),
            makePose(R.head.pos, ID, 0, 0, 0, 0, 0, 0, 900),
          ],
        },
      ];
      break;
    }

    case 'sit': {
      length = 1000;
      loop = 1;
      additiveHead = 0;
      bones = [
        { name: 'torso', rotation: [makePose(R.torso.pos, ID, 0, 0, -5.2, 4, 0, 0, 0)] },
        { name: 'leg_r', rotation: [makePose(R.leg_r.pos, ID, 0, 2.0, -4.5, 86, 0, -8, 0)] },
        { name: 'leg_l', rotation: [makePose(R.leg_l.pos, ID, 0, 2.0, -4.5, 86, 0, 8, 0)] },
        { name: 'arm_r', rotation: [makePose(R.arm_r.pos, R.arm_r.value, 0, 1.5, -0.5, 18, 0, 0, 0)] },
        { name: 'arm_l', rotation: [makePose(R.arm_l.pos, R.arm_l.value, 0, 1.5, -0.5, 18, 0, 0, 0)] },
        { name: 'head', rotation: [makePose(R.head.pos, R.head.value, 0, 0, 0, 0, 0, 0, 0)] },
      ];
      break;
    }

    case 'dance_shuffle': {
      length = 800;
      loop = 1;
      additiveHead = 1;
      bones = [
        {
          name: 'torso',
          rotation: [
            makePose(R.torso.pos, ID, -1.5, 0, 0, 6, 8, 8, 0),
            makePose(R.torso.pos, ID, 0, 0, -1.2, 8, 0, 0, 200),
            makePose(R.torso.pos, ID, 1.5, 0, 0, 6, -8, -8, 400),
            makePose(R.torso.pos, ID, 0, 0, -1.2, 8, 0, 0, 600),
          ],
        },
        {
          name: 'leg_r',
          rotation: [
            makePose(R.leg_r.pos, ID, 1.2, 2.5, 1.5, 32, 0, -10, 0),
            makePose(R.leg_r.pos, ID, 0, 0, 0, -8, 0, 0, 200),
            makePose(R.leg_r.pos, ID, 0.5, -2.5, 0.5, -24, 0, -5, 400),
            makePose(R.leg_r.pos, ID, 0, 0, 0, 0, 0, 0, 600),
          ],
        },
        {
          name: 'leg_l',
          rotation: [
            makePose(R.leg_l.pos, ID, -0.5, -2.5, 0.5, -24, 0, 5, 0),
            makePose(R.leg_l.pos, ID, 0, 0, 0, 0, 0, 0, 200),
            makePose(R.leg_l.pos, ID, -1.2, 2.5, 1.5, 32, 0, 10, 400),
            makePose(R.leg_l.pos, ID, 0, 0, 0, -8, 0, 0, 600),
          ],
        },
        {
          name: 'arm_r',
          rotation: [
            makePose(R.arm_r.pos, ID, 0, 2.5, 2.0, 0, 0, 35, 0),
            makePose(R.arm_r.pos, ID, 0, -1.0, 0, 0, 0, -45, 400),
          ],
        },
        {
          name: 'arm_l',
          rotation: [
            makePose(R.arm_l.pos, ID, 0, -1.0, 0, 0, 0, 45, 0),
            makePose(R.arm_l.pos, ID, 0, 2.5, 2.0, 0, 0, -35, 400),
          ],
        },
        {
          name: 'head',
          rotation: [
            makePose(R.head.pos, ID, 0, 0, 0, 0, -10, 0, 0),
            makePose(R.head.pos, ID, 0, 0, 0, 0, 10, 0, 400),
          ],
        },
      ];
      break;
    }

    case 'dance_bangbang': {
      length = 800;
      loop = 1;
      additiveHead = 1;
      bones = [
        {
          name: 'torso',
          rotation: [
            makePose(R.torso.pos, ID, 0, 0, 0.5, -6, 0, 14, 0),
            makePose(R.torso.pos, ID, 0, 0, -1.2, 4, 0, 0, 200),
            makePose(R.torso.pos, ID, 0, 0, 0.5, -6, 0, -14, 400),
            makePose(R.torso.pos, ID, 0, 0, -1.2, 4, 0, 0, 600),
          ],
        },
        {
          name: 'leg_r',
          rotation: [
            makePose(R.leg_r.pos, R.leg_r.value, 0, 0, 0, 14, 0, -8, 0),
            makePose(R.leg_r.pos, R.leg_r.value, 0, 0, 0, -10, 0, 0, 200),
            makePose(R.leg_r.pos, R.leg_r.value, 0, 0, 0, 14, 0, -8, 400),
            makePose(R.leg_r.pos, R.leg_r.value, 0, 0, 0, -10, 0, 0, 600),
          ],
        },
        {
          name: 'leg_l',
          rotation: [
            makePose(R.leg_l.pos, R.leg_l.value, 0, 0, 0, -10, 0, 0, 0),
            makePose(R.leg_l.pos, R.leg_l.value, 0, 0, 0, 14, 0, 8, 200),
            makePose(R.leg_l.pos, R.leg_l.value, 0, 0, 0, -10, 0, 0, 400),
            makePose(R.leg_l.pos, R.leg_l.value, 0, 0, 0, 14, 0, 8, 600),
          ],
        },
        {
          name: 'arm_r',
          rotation: [
            makePose(R.arm_r.pos, ID, 0, 1.5, 4.5, 0, 0, 140, 0),
            makePose(R.arm_r.pos, ID, 0, 2.5, 1.5, 0, 0, 75, 200),
            makePose(R.arm_r.pos, ID, 0, 1.5, 4.5, 0, 0, 140, 400),
            makePose(R.arm_r.pos, ID, 0, 2.5, 1.5, 0, 0, 75, 600),
          ],
        },
        {
          name: 'arm_l',
          rotation: [
            makePose(R.arm_l.pos, ID, 0, 2.5, 1.5, 0, 0, -75, 0),
            makePose(R.arm_l.pos, ID, 0, 1.5, 4.5, 0, 0, -140, 200),
            makePose(R.arm_l.pos, ID, 0, 2.5, 1.5, 0, 0, -75, 400),
            makePose(R.arm_l.pos, ID, 0, 1.5, 4.5, 0, 0, -140, 600),
          ],
        },
        {
          name: 'head',
          rotation: [
            makePose(R.head.pos, ID, 0, 0, 0, 8, 0, -10, 0),
            makePose(R.head.pos, ID, 0, 0, 0, -8, 0, 10, 400),
          ],
        },
      ];
      break;
    }

    case 'dance_spin': {
      length = 1200;
      loop = 1;
      additiveHead = 1;
      bones = [
        {
          name: 'torso',
          rotation: [
            makePose(R.torso.pos, ID, 0, 0, 1.0, 0, 0, 0, 0),
            makePose(R.torso.pos, ID, 0, 0, 2.0, 0, 0, 90, 300),
            makePose(R.torso.pos, ID, 0, 0, 1.0, 0, 0, 180, 600),
            makePose(R.torso.pos, ID, 0, 0, 2.0, 0, 0, 270, 900),
          ],
        },
        {
          name: 'leg_r',
          rotation: [
            makePose(R.leg_r.pos, ID, 0, 0, 0.5, 15, 0, 0, 0),
            makePose(R.leg_r.pos, ID, 0, 0, 1.0, 15, 0, 90, 300),
            makePose(R.leg_r.pos, ID, 0, 0, 0.5, 15, 0, 180, 600),
            makePose(R.leg_r.pos, ID, 0, 0, 1.0, 15, 0, 270, 900),
          ],
        },
        {
          name: 'leg_l',
          rotation: [
            makePose(R.leg_l.pos, ID, 0, 0, 0.5, -15, 0, 0, 0),
            makePose(R.leg_l.pos, ID, 0, 0, 1.0, -15, 0, 90, 300),
            makePose(R.leg_l.pos, ID, 0, 0, 0.5, -15, 0, 180, 600),
            makePose(R.leg_l.pos, ID, 0, 0, 1.0, -15, 0, 270, 900),
          ],
        },
        { name: 'arm_r', rotation: [makePose(R.arm_r.pos, ID, 0, 0, 2.0, 0, 0, 20, 0)] },
        { name: 'arm_l', rotation: [makePose(R.arm_l.pos, ID, 0, 0, 2.0, 0, 0, -20, 0)] },
        { name: 'head', rotation: [makePose(R.head.pos, ID, 0, 0, 0, 0, 0, 0, 0)] },
      ];
      break;
    }

    case 'dig': {
      length = 600;
      loop = 1;
      additiveHead = 0;
      bones = [
        {
          name: 'torso',
          rotation: [
            makePose(R.torso.pos, ID, 0, 0, 0.6, -6, 0, -18, 0),
            makePose(R.torso.pos, ID, 0, 0, -0.8, 16, 0, 18, 300),
          ],
        },
        {
          name: 'arm_r',
          rotation: [
            makePose(R.arm_r.pos, ID, 0, 1.5, 5.5, 25, 0, 125, 0),
            makePose(R.arm_r.pos, ID, -1.5, 4.5, 0.5, -20, 0, -70, 300),
          ],
        },
        {
          name: 'arm_l',
          rotation: [
            makePose(R.arm_l.pos, ID, 0, 1.0, 2.0, 0, 0, 45, 0),
            makePose(R.arm_l.pos, ID, 1.5, 3.0, 0.5, 0, 0, 70, 300),
          ],
        },
        {
          name: 'head',
          rotation: [
            makePose(R.head.pos, ID, 0, 0, 0, -8, 0, 12, 0),
            makePose(R.head.pos, ID, 0, 0, 0, 14, 0, -12, 300),
          ],
        },
      ];
      break;
    }

    case 'crouch_idle':
    case 'crouch_walk':
    case 'crouch_run': {
      priority = 2;
      loop = 1;
      length = lower === 'crouch_run' ? 500 : (lower === 'crouch_walk' ? 700 : 1000);
      const isMoving = lower !== 'crouch_idle';
      const swing = lower === 'crouch_run' ? 38 : (isMoving ? 26 : 0);
      bones = [
        {
          name: 'torso',
          rotation: [
            makePose(R.torso.pos, ID, 0, 0, -3.2, 22, 0, 0, 0),
            makePose(R.torso.pos, ID, 0, 0, -3.6, 24, 0, 0, length / 2),
          ],
        },
        {
          name: 'leg_r',
          rotation: isMoving
            ? [
                makePose(R.leg_r.pos, ID, 0, 0, 0, swing, 0, 0, 0),
                makePose(R.leg_r.pos, ID, 0, 0, 0, -swing, 0, 0, length / 2),
              ]
            : [makePose(R.leg_r.pos, R.leg_r.value, 0, 0, -1.0, 18, 0, 0, 0)],
        },
        {
          name: 'leg_l',
          rotation: isMoving
            ? [
                makePose(R.leg_l.pos, ID, 0, 0, 0, -swing, 0, 0, 0),
                makePose(R.leg_l.pos, ID, 0, 0, 0, swing, 0, 0, length / 2),
              ]
            : [makePose(R.leg_l.pos, R.leg_l.value, 0, 0, -1.0, 18, 0, 0, 0)],
        },
        {
          name: 'arm_r',
          rotation: isMoving
            ? [
                makePose(R.arm_r.pos, R.arm_r.value, 0, 0, 0, -swing * 0.7, 0, 0, 0),
                makePose(R.arm_r.pos, R.arm_r.value, 0, 0, 0, swing * 0.7, 0, 0, length / 2),
              ]
            : [makePose(R.arm_r.pos, R.arm_r.value, 0, 0, 0, 0, 0, 0, 0)],
        },
        {
          name: 'arm_l',
          rotation: isMoving
            ? [
                makePose(R.arm_l.pos, R.arm_l.value, 0, 0, 0, swing * 0.7, 0, 0, 0),
                makePose(R.arm_l.pos, R.arm_l.value, 0, 0, 0, -swing * 0.7, 0, 0, length / 2),
              ]
            : [makePose(R.arm_l.pos, R.arm_l.value, 0, 0, 0, 0, 0, 0, 0)],
        },
        { name: 'head', rotation: [makePose(R.head.pos, ID, 0, 0, 0, -18, 0, 0, 0)] },
      ];
      break;
    }

    case 'ladder_idle':
    case 'ladder_climb':
    case 'ladder_sprint':
    case 'ladder_slide': {
      loop = 1;
      length = lower === 'ladder_sprint' ? 450 : 700;
      const climbing = lower === 'ladder_climb' || lower === 'ladder_sprint';
      bones = [
        { name: 'torso', rotation: [makePose(R.torso.pos, ID, 0, -1.0, 0, 5, 0, 0, 0)] },
        {
          name: 'arm_r',
          rotation: climbing
            ? [
                makePose(R.arm_r.pos, ID, -1.5, 4.0, 4.5, 0, 0, -135, 0),
                makePose(R.arm_r.pos, ID, -1.5, 4.0, 1.0, 0, 0, -85, length / 2),
              ]
            : [makePose(R.arm_r.pos, ID, -1.5, 4.0, 4.0, 0, 0, -120, 0)],
        },
        {
          name: 'arm_l',
          rotation: climbing
            ? [
                makePose(R.arm_l.pos, ID, 1.5, 4.0, 1.0, 0, 0, 85, 0),
                makePose(R.arm_l.pos, ID, 1.5, 4.0, 4.5, 0, 0, 135, length / 2),
              ]
            : [makePose(R.arm_l.pos, ID, 1.5, 4.0, 4.0, 0, 0, 120, 0)],
        },
        {
          name: 'leg_r',
          rotation: climbing
            ? [
                makePose(R.leg_r.pos, ID, 0, 1.5, 0.5, 25, 0, 0, 0),
                makePose(R.leg_r.pos, ID, 0, 2.5, 2.5, 50, 0, 0, length / 2),
              ]
            : [makePose(R.leg_r.pos, R.leg_r.value, 0, 1.0, 0, 18, 0, 0, 0)],
        },
        {
          name: 'leg_l',
          rotation: climbing
            ? [
                makePose(R.leg_l.pos, ID, 0, 2.5, 2.5, 50, 0, 0, 0),
                makePose(R.leg_l.pos, ID, 0, 1.5, 0.5, 25, 0, 0, length / 2),
              ]
            : [makePose(R.leg_l.pos, R.leg_l.value, 0, 1.0, 0, 18, 0, 0, 0)],
        },
        { name: 'head', rotation: [makePose(R.head.pos, ID, 0, 0, 0, -15, 0, 0, 0)] },
      ];
      break;
    }

    default: {
      bones = JSON.parse(JSON.stringify(DEFAULT_BONES));
      break;
    }
  }

  return Buffer.from(JSON.stringify({
    name,
    length,
    blendTime,
    speed,
    additiveHead,
    loop,
    priority,
    animationBones: bones,
    trigger: {},
  }));
}

/** Synthesizes clean fallback responses for unarchived hashed Worlds FRVR assets. */
class FallbackAssets {
  constructor() {
    this.hashToLogical = new Map();
    this.geomToPartInfo = new Map();
    this.emotesAtlasDef = null;
    this.cache = new Map();
    this._loadManifest();
    this._loadFsData();
    this.fallbackPng = buildSolidPng(4, 4, [72, 92, 112, 255]);
  }

  _loadManifest() {
    if (!fs.existsSync(MANIFEST_PATH)) return;
    const src = fs.readFileSync(MANIFEST_PATH, 'utf8');
    const glob = {};
    const mod = { exports: {} };
    new Function('glob', 'module', 'exports', 'window', src)(glob, mod, mod.exports, glob);
    const mappings = glob.glov_asset_mappings || {};
    for (const [logicalPath, hash] of Object.entries(mappings)) {
      if (logicalPath === 'asset_dir' || logicalPath === 'assets.js') continue;
      if (typeof hash !== 'string') continue;
      const ext = path.extname(logicalPath);
      this.hashToLogical.set(hash + ext, logicalPath);
    }
  }

  _loadFsData() {
    if (!fs.existsSync(FSDATA_PATH)) return;
    try {
      const src = fs.readFileSync(FSDATA_PATH, 'utf8');
      const glob = {};
      new Function('window', 'self', 'globalThis', src)(glob, glob, glob);
      const wfs = glob.glov_webfs;
      if (!wfs || typeof wfs !== 'object') return;

      if (wfs['emotes.auat']) {
        this.emotesAtlasDef = wfs['emotes.auat'];
      }

      const partSwapUnion = new Map();
      for (const [k, v] of Object.entries(wfs)) {
        if (!k.startsWith('cosmetics/costumes/') || !v || !Array.isArray(v.parts)) continue;
        const costumeSwaps = v.swaps || {};
        for (const p of v.parts) {
          const pName = typeof p === 'string' ? p : p.name;
          if (!pName) continue;
          let set = partSwapUnion.get(pName);
          if (!set) partSwapUnion.set(pName, (set = new Set()));
          for (const sk of Object.keys(costumeSwaps)) set.add(sk);
          if (p && p.swaps) {
            for (const sk of Object.keys(p.swaps)) set.add(sk);
          }
        }
      }

      for (const [k, v] of Object.entries(wfs)) {
        if (!k.startsWith('cosmetics/parts/') || !v || !v.geom) continue;
        const partName = k.slice('cosmetics/parts/'.length);
        const vmName = v.geom.endsWith('.vm') ? v.geom : `${v.geom}.vm`;
        let swapSet = partSwapUnion.get(partName);
        if (!swapSet) swapSet = new Set();
        if (v.swaps) {
          for (const sk of Object.keys(v.swaps)) swapSet.add(sk);
        }
        const existing = this.geomToPartInfo.get(vmName);
        if (existing) {
          for (const sk of swapSet) existing.swapKeys.add(sk);
        } else {
          this.geomToPartInfo.set(vmName, {
            bone: v.bone,
            origin: v.origin,
            skeleton_variant: v.skeleton_variant || null,
            swapKeys: new Set(swapSet),
          });
        }
      }
    } catch (err) {
      console.warn('[FallbackAssets] Failed to inspect fsdata.js:', err.message);
    }
  }

  _readArchivedIfExists(hashFile) {
    const p = path.join(ASSETS_DIR, hashFile);
    if (fs.existsSync(p)) return fs.readFileSync(p);
    return null;
  }

  getFallback(hashFilename) {
    if (this.cache.has(hashFilename)) {
      return this.cache.get(hashFilename);
    }
    const ext = path.extname(hashFilename).toLowerCase();
    const logical = this.hashToLogical.get(hashFilename) || hashFilename;
    let body = null;
    let contentType = 'application/octet-stream';

    if (ext === '.vm') {
      const vmBase = path.basename(logical);
      const partMeta = this.geomToPartInfo.get(vmBase) || null;
      body = buildVmModel(logical, partMeta);
      contentType = 'application/octet-stream';
    } else if (ext === '.json') {
      if (logical.startsWith('animations/')) {
        body = buildAnimationFallback(logical);
      } else {
        body = Buffer.from('{}');
      }
      contentType = 'application/json';
    } else if (ext === '.ogg') {
      body = this._readArchivedIfExists('uQp1iZBH.ogg');
      contentType = 'audio/ogg';
    } else if (ext === '.mp3') {
      body = this._readArchivedIfExists('p8fLBmnb.mp3');
      contentType = 'audio/mpeg';
    } else if (ext === '.png') {
      if (hashFilename === 'plH3zCZb.png') {
        body = this._readArchivedIfExists('iUhtzvkP.png') || this.fallbackPng;
      } else if (logical === 'img/atlas_emotes.png' || hashFilename === 'Cz9lTrv8.png') {
        body = buildEmotesAtlasPng(this.emotesAtlasDef);
      } else if (logical === 'img/shadow_player.png' || hashFilename === 'IU92V8ak.png') {
        body = buildShadowPlayerPng();
      } else if (logical === 'img/bounds.png' || hashFilename === 'ViqP96e8.png') {
        body = buildBoundsPng();
      } else if (logical === 'img/placeholder_blueprint.png' || hashFilename === 'hBO5XC5F.png') {
        body = buildBlueprintGridPng(true);
      } else if (logical === 'img/blueprint_bg.png' || hashFilename === 'zOxzL93Q.png') {
        body = buildBlueprintGridPng(false);
      } else if (logical === 'img/sheen.png' || hashFilename === 'EuRbByXV.png') {
        body = buildSheenPng();
      } else if (logical === 'img/menu_bg.png' || hashFilename === 'jwN7q7o9.png') {
        body = buildGradientPng(128, 128, [34, 96, 178], [134, 198, 240]);
      } else if (logical === 'img/menu_bg_afternoon.png' || hashFilename === 'ySoGRT2B.png') {
        body = buildGradientPng(128, 128, [46, 118, 200], [164, 214, 246]);
      } else if (logical === 'img/menu_bg_dawn.png' || hashFilename === 'Gis1vn2g.png') {
        body = buildGradientPng(128, 128, [72, 82, 148], [238, 152, 118]);
      } else if (logical === 'img/menu_bg_sunset.png' || hashFilename === 'FPPl5nYz.png') {
        body = buildGradientPng(128, 128, [68, 52, 128], [242, 126, 86]);
      } else if (logical === 'img/menu_bg_midnight.png' || hashFilename === 'VrcOa2Qn.png') {
        body = buildGradientPng(128, 128, [12, 18, 44], [34, 52, 98]);
      } else {
        body = this.fallbackPng;
      }
      contentType = 'image/png';
    } else if (ext === '.jpg' || ext === '.jpeg') {
      body = this._readArchivedIfExists('eQWJ0a6B.jpg') || this.fallbackPng;
      contentType = 'image/jpeg';
    } else {
      return null;
    }

    if (!body) return null;
    const entry = { body, contentType };
    this.cache.set(hashFilename, entry);
    return entry;
  }
}

module.exports = {
  FallbackAssets,
  buildVmModel,
  buildAnimationFallback,
  buildSolidPng,
  buildEmotesAtlasPng,
  buildShadowPlayerPng,
};
