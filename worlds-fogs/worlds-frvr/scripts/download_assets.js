'use strict';

const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');
const zlib = require('zlib');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC_A = path.join(ROOT, 'public', 'a');
const MANIFEST_PATH = path.join(PUBLIC_A, '1750785844.js');
const CDX_PATH = path.join(__dirname, 'cdx_a_files.json');

function loadManifest() {
  const src = fs.readFileSync(MANIFEST_PATH, 'utf8');
  const glob = {};
  const mod = { exports: {} };
  new Function('glob', 'module', 'exports', 'window', src)(glob, mod, mod.exports, glob);
  return glob.glov_asset_mappings ||
    (mod.exports && (mod.exports.glov_asset_mappings || (Object.keys(mod.exports).length ? mod.exports : null)));
}

function loadCdxIndex() {
  const rows = JSON.parse(fs.readFileSync(CDX_PATH, 'utf8')).slice(1);
  const byHashLower = new Map();
  for (const r of rows) {
    const original = r[2];
    const part = original.split('/a/')[1];
    if (!part) continue;
    const clean = part.split('?')[0];
    const dot = clean.lastIndexOf('.');
    if (dot === -1) continue;
    const hash = clean.slice(0, dot);
    const ext = clean.slice(dot);
    byHashLower.set(hash.toLowerCase(), {
      timestamp: r[1],
      original,
      mimetype: r[3],
      length: Number(r[6]) || 0,
      hash,
      ext
    });
  }
  return byHashLower;
}

function fetchUrl(url, redirectsLeft = 6) {
  return new Promise((resolve, reject) => {
    const lib = url.startsWith('https://') ? https : http;
    const req = lib.get(
      url,
      {
        headers: {
          'User-Agent': 'WorldsFRVR-Offline-Preserver/1.0',
          'Accept-Encoding': 'gzip, deflate, br'
        },
        timeout: 25000
      },
      (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          res.resume();
          if (redirectsLeft <= 0) {
            return reject(new Error('Too many redirects for ' + url));
          }
          const next = new URL(res.headers.location, url).toString();
          return resolve(fetchUrl(next, redirectsLeft - 1));
        }
        if (res.statusCode !== 200) {
          res.resume();
          return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        }
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => {
          const buf = Buffer.concat(chunks);
          const enc = String(res.headers['content-encoding'] || '').toLowerCase();
          try {
            if (enc === 'br') {
              return resolve(zlib.brotliDecompressSync(buf));
            }
            if (enc === 'gzip') {
              return resolve(zlib.gunzipSync(buf));
            }
            if (enc === 'deflate') {
              return resolve(zlib.inflateSync(buf));
            }
          } catch (e) {
            return reject(new Error(`Decompress (${enc}) failed for ${url}: ${e.message}`));
          }
          resolve(buf);
        });
      }
    );
    req.on('timeout', () => {
      req.destroy(new Error('Timeout fetching ' + url));
    });
    req.on('error', reject);
  });
}

function isTextExt(ext) {
  return ext === '.js' || ext === '.css' || ext === '.json' || ext === '.txt';
}

function maybeFixTextEncoding(buf, ext) {
  if (!isTextExt(ext)) return buf;
  if (buf.length >= 2 && buf[0] === 0x1f && buf[1] === 0x8b) {
    try {
      return zlib.gunzipSync(buf);
    } catch (_) {}
  }
  return buf;
}

async function main() {
  fs.mkdirSync(PUBLIC_A, { recursive: true });
  const cdx = loadCdxIndex();
  if (!fs.existsSync(MANIFEST_PATH) || fs.statSync(MANIFEST_PATH).size === 0) {
    const manifestHit = cdx.get('1750785844');
    if (!manifestHit) {
      throw new Error('Asset manifest 1750785844.js not found in cdx_a_files.json');
    }
    const manifestUrl = `https://web.archive.org/web/${manifestHit.timestamp}id_/${manifestHit.original}`;
    console.log(`Fetching asset manifest ${manifestHit.original} from Web Archive...`);
    let buf = await fetchUrl(manifestUrl);
    buf = maybeFixTextEncoding(buf, '.js');
    if (!buf || buf.length === 0) {
      throw new Error('Empty manifest body from Web Archive');
    }
    fs.writeFileSync(MANIFEST_PATH, buf);
  }
  const mappings = loadManifest();

  const tasks = [];
  const seenFiles = new Set();

  for (const [logicalPath, hashVal] of Object.entries(mappings)) {
    if (logicalPath === 'asset_dir') continue;
    const hash = String(hashVal);
    const hit = cdx.get(hash.toLowerCase());
    if (!hit) continue;
    const ext = path.extname(logicalPath) || hit.ext;
    const outName = hash + ext;
    if (seenFiles.has(outName.toLowerCase())) continue;
    seenFiles.add(outName.toLowerCase());
    const outPath = path.join(PUBLIC_A, outName);
    if (fs.existsSync(outPath) && fs.statSync(outPath).size > 0) {
      continue;
    }
    const wbUrl = `https://web.archive.org/web/${hit.timestamp}id_/${hit.original}`;
    tasks.push({ logicalPath, outName, outPath, ext, wbUrl });
  }

  console.log(`Queued ${tasks.length} archived assets to download (skipping already cached files).`);

  let completed = 0;
  let failed = [];
  let idx = 0;

  async function worker() {
    while (idx < tasks.length) {
      const myIdx = idx++;
      const task = tasks[myIdx];
      let ok = false;
      let lastErr = null;
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          let buf = await fetchUrl(task.wbUrl);
          buf = maybeFixTextEncoding(buf, task.ext);
          if (buf.length === 0) {
            throw new Error('Empty body');
          }
          fs.writeFileSync(task.outPath, buf);
          ok = true;
          break;
        } catch (err) {
          lastErr = err;
          await new Promise((r) => setTimeout(r, 400 * attempt));
        }
      }
      completed++;
      if (ok) {
        if (completed % 15 === 0 || completed === tasks.length) {
          console.log(`[${completed}/${tasks.length}] Downloaded ${task.logicalPath} -> a/${task.outName}`);
        }
      } else {
        console.warn(`[FAIL] ${task.logicalPath} (${task.outName}): ${lastErr.message}`);
        failed.push(task);
      }
    }
  }

  const concurrency = 4;
  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  const critical = [
    '1750785844.js',
    'zWhuH5XE.js',
    'qD4G46sg.js',
    'gZIZdcKC.js',
    'q8ZKSAyb.js',
    '3OfYuQqI.css',
    'yaa3vVmR.js',
    'AxnXz2Rd.glb',
    'i1Wvo3NS.txp',
    'Aw1IRaLK.png',
    'nMzkCOD8.png',
    'GXhRuhxq.png',
    'NVzuVjhp.png',
    'OtNdrBnf.png',
    'jywmgOIB.png',
    'sNKixoZ2.png',
    '66mSJQOO.png',
    'pXTWkQhD.png',
    'iUhtzvkP.png',
    'Gu8yrOpQ.jpg'
  ];

  const missingCritical = critical.filter((f) => {
    const p = path.join(PUBLIC_A, f);
    return !fs.existsSync(p) || fs.statSync(p).size === 0;
  });

  console.log(`Download complete. Downloaded=${tasks.length - failed.length}, Failed=${failed.length}`);
  if (missingCritical.length) {
    console.error('MISSING CRITICAL ASSETS:', missingCritical);
    process.exit(1);
  }
  console.log('All critical Worlds FRVR assets verified present in public/a/.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
