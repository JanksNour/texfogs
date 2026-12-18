'use strict';

/**
 * Fetches any missing assets listed in `public/a/1750785844.js` directly from
 * `https://worlds.frvr.com/a/<hash><ext>` into `public/a/`.
 *
 * Existing files in `public/a/` are never overwritten.
 *
 * Usage:
 *   node scripts/fetch_missing_assets.js
 */

const fs = require('fs');
const http = require('http');
const https = require('https');
const path = require('path');
const vm = require('vm');
const zlib = require('zlib');

const REPO_ROOT = path.join(__dirname, '..');
const ASSETS_DIR = path.join(REPO_ROOT, 'public', 'a');
const MANIFEST_PATH = path.join(ASSETS_DIR, '1750785844.js');
const BASE_URL = 'https://worlds.frvr.com/a/';
const VALID_VM_MAGICS = new Set([80, 84, 67, 79, 88]); // P, T, C, O, X

function loadAssetManifest(manifestPath) {
  const code = fs.readFileSync(manifestPath, 'utf8');
  const modExports = {};
  const sandbox = { module: { exports: modExports } };
  vm.runInNewContext(code, sandbox);
  const mappings = sandbox.glov_asset_mappings || modExports.glov_asset_mappings;
  if (!mappings || typeof mappings !== 'object') {
    throw new Error(`Failed to parse glov_asset_mappings from ${manifestPath}`);
  }
  return mappings;
}

function fetchUrl(url, redirectsLeft = 6) {
  return new Promise((resolve, reject) => {
    const lib = url.startsWith('https://') ? https : http;
    const req = lib.get(
      url,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) WorldsFRVR-Preserver/1.0',
          'Accept-Encoding': 'gzip, deflate, br',
        },
        timeout: 25000,
      },
      (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          res.resume();
          if (redirectsLeft <= 0) {
            return reject(new Error(`Too many redirects for ${url}`));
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
            if (enc === 'br') return resolve(zlib.brotliDecompressSync(buf));
            if (enc === 'gzip') return resolve(zlib.gunzipSync(buf));
            if (enc === 'deflate') return resolve(zlib.inflateSync(buf));
          } catch (err) {
            return reject(new Error(`Decompress (${enc}) failed for ${url}: ${err.message}`));
          }
          return resolve(buf);
        });
      }
    );
    req.on('timeout', () => req.destroy(new Error(`Timeout fetching ${url}`)));
    req.on('error', reject);
  });
}

function validateDownloadedBuffer(task, buf) {
  if (!buf || buf.length === 0) {
    throw new Error(`Empty response body for ${task.targetFile}`);
  }
  if (task.ext === '.vm') {
    if (!VALID_VM_MAGICS.has(buf[0]) || buf.length <= 10) {
      throw new Error(`Invalid .vm header (${buf[0]}, len=${buf.length}) for ${task.targetFile}`);
    }
    if (buf[0] === 80) {
      const expected = 10 + buf[1] * buf[2] * buf[3];
      if (buf.length !== expected) {
        throw new Error(`Truncated 'P' .vm for ${task.targetFile}: got ${buf.length}, expected ${expected}`);
      }
    }
  }
  if (task.ext === '.js') {
    const head = buf.subarray(0, 64).toString('utf8').trimStart();
    if (head.startsWith('<')) {
      throw new Error(`Unexpected HTML payload for JS ${task.targetFile}`);
    }
  }
}

async function main() {
  const manifest = loadAssetManifest(MANIFEST_PATH);
  const seenTargets = new Set();
  const tasks = [];
  let totalEntries = 0;
  let alreadyPresent = 0;

  for (const [logicalPath, hashBase] of Object.entries(manifest)) {
    if (logicalPath === 'asset_dir' || logicalPath === 'assets.js') continue;
    const ext = path.extname(logicalPath);
    if (!ext) continue;
    totalEntries++;

    const targetFile = `${hashBase}${ext}`;
    if (seenTargets.has(targetFile)) continue;
    seenTargets.add(targetFile);

    const destPath = path.join(ASSETS_DIR, targetFile);
    if (fs.existsSync(destPath)) {
      alreadyPresent++;
      continue;
    }

    tasks.push({
      logicalPath,
      targetFile,
      ext: ext.toLowerCase(),
      destPath,
      url: `${BASE_URL}${targetFile}`,
    });
  }

  console.log(`Manifest entries: ${totalEntries}, unique targets already on disk: ${alreadyPresent}, missing to fetch: ${tasks.length}`);
  if (tasks.length === 0) {
    console.log('All manifest assets are already present on disk.');
    return;
  }

  let nextIdx = 0;
  const downloaded = [];
  const failed = [];
  const concurrency = 4;

  async function worker() {
    while (nextIdx < tasks.length) {
      const task = tasks[nextIdx++];
      if (fs.existsSync(task.destPath)) continue;

      let lastErr = null;
      let ok = false;
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          const buf = await fetchUrl(task.url);
          validateDownloadedBuffer(task, buf);
          if (!fs.existsSync(task.destPath)) {
            fs.writeFileSync(task.destPath, buf);
          }
          downloaded.push({ ...task, bytes: buf.length, magic: buf[0] });
          ok = true;
          break;
        } catch (err) {
          lastErr = err;
          if (attempt < 3) {
            await new Promise((r) => setTimeout(r, 400 * attempt));
          }
        }
      }

      if (!ok) {
        failed.push({ ...task, error: lastErr ? lastErr.message : 'Unknown error' });
        console.warn(`[FAIL] ${task.targetFile} (${task.logicalPath}): ${lastErr && lastErr.message}`);
      } else {
        console.log(`[OK] ${task.targetFile} (${task.logicalPath})`);
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  let remainingMissing = 0;
  for (const [logicalPath, hashBase] of Object.entries(manifest)) {
    if (logicalPath === 'asset_dir' || logicalPath === 'assets.js') continue;
    const ext = path.extname(logicalPath);
    if (!ext) continue;
    if (!fs.existsSync(path.join(ASSETS_DIR, `${hashBase}${ext}`))) {
      remainingMissing++;
    }
  }

  console.log('\n=== Missing Asset Fetch Summary ===');
  console.log(`Manifest total entries: ${totalEntries}`);
  console.log(`Present on disk before: ${alreadyPresent} unique targets`);
  console.log(`Downloaded now:         ${downloaded.length}`);
  console.log(`Failed:                 ${failed.length}`);
  console.log(`Present on disk now:    ${totalEntries - remainingMissing} / ${totalEntries} (missing entries: ${remainingMissing})`);

  if (failed.length > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
