'use strict';

/**
 * Extracts authentic game assets from a Worlds FRVR Android APK into `public/a/`,
 * mapping logical asset paths (from `assets/` inside the APK) to the v0.145.0
 * hashed filenames declared in `public/a/1750785844.js`.
 *
 * Usage:
 *   node scripts/extract_apk_assets.js <path-to-worlds-frvr.apk>
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const zlib = require('zlib');

const REPO_ROOT = path.join(__dirname, '..');
const ASSETS_DIR = path.join(REPO_ROOT, 'public', 'a');
const MANIFEST_PATH = path.join(ASSETS_DIR, '1750785844.js');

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

/**
 * Minimal zero-dependency ZIP reader using the Central Directory so entry sizes
 * are accurate even when Local File Headers use data descriptors.
 */
function openZip(zipPath) {
  const fd = fs.openSync(zipPath, 'r');
  const stat = fs.fstatSync(fd);
  const fileSize = stat.size;

  // Locate End of Central Directory record (EOCD, signature 0x06054b50)
  const searchLen = Math.min(fileSize, 65535 + 22);
  const tailBuf = Buffer.allocUnsafe(searchLen);
  fs.readSync(fd, tailBuf, 0, searchLen, fileSize - searchLen);

  let eocdOffs = -1;
  for (let i = searchLen - 22; i >= 0; i--) {
    if (
      tailBuf[i] === 0x50 &&
      tailBuf[i + 1] === 0x4b &&
      tailBuf[i + 2] === 0x05 &&
      tailBuf[i + 3] === 0x06
    ) {
      const commentLen = tailBuf.readUInt16LE(i + 20);
      if (i + 22 + commentLen === searchLen) {
        eocdOffs = i;
        break;
      }
    }
  }
  if (eocdOffs === -1) {
    fs.closeSync(fd);
    throw new Error('Invalid ZIP/APK: EOCD signature not found');
  }

  const cdCount = tailBuf.readUInt16LE(eocdOffs + 10);
  const cdSize = tailBuf.readUInt32LE(eocdOffs + 12);
  const cdOffset = tailBuf.readUInt32LE(eocdOffs + 16);

  const cdBuf = Buffer.allocUnsafe(cdSize);
  fs.readSync(fd, cdBuf, 0, cdSize, cdOffset);

  const entries = new Map();
  let p = 0;
  for (let idx = 0; idx < cdCount; idx++) {
    const sig = cdBuf.readUInt32LE(p);
    if (sig !== 0x02014b50) {
      fs.closeSync(fd);
      throw new Error(`Corrupt Central Directory entry at offset ${p}`);
    }
    const flags = cdBuf.readUInt16LE(p + 8);
    const method = cdBuf.readUInt16LE(p + 10);
    const compressedSize = cdBuf.readUInt32LE(p + 20);
    const uncompressedSize = cdBuf.readUInt32LE(p + 24);
    const nameLen = cdBuf.readUInt16LE(p + 28);
    const extraLen = cdBuf.readUInt16LE(p + 30);
    const commentLen = cdBuf.readUInt16LE(p + 32);
    const localHeaderOffset = cdBuf.readUInt32LE(p + 42);
    const name = cdBuf.toString('utf8', p + 46, p + 46 + nameLen);

    entries.set(name, {
      name,
      flags,
      method,
      compressedSize,
      uncompressedSize,
      localHeaderOffset,
    });
    p += 46 + nameLen + extraLen + commentLen;
  }

  function readEntryBuffer(entry) {
    const lfh = Buffer.allocUnsafe(30);
    fs.readSync(fd, lfh, 0, 30, entry.localHeaderOffset);
    if (lfh.readUInt32LE(0) !== 0x04034b50) {
      throw new Error(`Invalid local file header for ${entry.name}`);
    }
    const nameLen = lfh.readUInt16LE(26);
    const extraLen = lfh.readUInt16LE(28);
    const dataOffset = entry.localHeaderOffset + 30 + nameLen + extraLen;

    const compBuf = Buffer.allocUnsafe(entry.compressedSize);
    fs.readSync(fd, compBuf, 0, entry.compressedSize, dataOffset);

    if (entry.method === 0) {
      return compBuf;
    }
    if (entry.method === 8) {
      return zlib.inflateRawSync(compBuf);
    }
    throw new Error(`Unsupported ZIP compression method ${entry.method} for ${entry.name}`);
  }

  return {
    entries,
    readEntryBuffer,
    close: () => fs.closeSync(fd),
  };
}

function classifyLogicalPath(logicalPath) {
  if (logicalPath.startsWith('models_streamed/') && logicalPath.endsWith('.vm')) {
    return 'models_streamed_vm';
  }
  if (logicalPath.startsWith('animations/animation_data/') && logicalPath.endsWith('.json')) {
    return 'animations_json';
  }
  if (logicalPath.startsWith('img/') && logicalPath.endsWith('.png')) {
    return 'img_png';
  }
  if (logicalPath.startsWith('img/') && logicalPath.endsWith('.jpg')) {
    return 'img_jpg';
  }
  if (logicalPath.startsWith('sounds/') && logicalPath.endsWith('.mp3')) {
    return 'sounds_mp3';
  }
  if (logicalPath.startsWith('sounds/') && logicalPath.endsWith('.ogg')) {
    return 'sounds_ogg';
  }
  return 'other';
}

function buildApkLogicalLookup(zip) {
  const byLogical = new Map();

  // Check if the APK contains an asset manifest (hashed layout) vs direct logical paths
  let apkMappings = null;
  let apkAssetDir = 'a';
  for (const [entryName, entry] of zip.entries) {
    if (entryName.startsWith('assets/') && entryName.endsWith('.js') && entry.uncompressedSize < 500000) {
      const text = zip.readEntryBuffer(entry).toString('utf8');
      if (text.includes('glov_asset_mappings')) {
        try {
          const modExports = {};
          const sandbox = { module: { exports: modExports } };
          vm.runInNewContext(text, sandbox);
          const mappings = sandbox.glov_asset_mappings || modExports.glov_asset_mappings;
          if (mappings && Object.keys(mappings).length > 50) {
            apkMappings = mappings;
            if (apkMappings.asset_dir) apkAssetDir = apkMappings.asset_dir;
            break;
          }
        } catch (_e) {
          // ignore non-manifest scripts
        }
      }
    }
  }

  if (apkMappings) {
    for (const [logicalPath, hashBase] of Object.entries(apkMappings)) {
      const ext = path.extname(logicalPath);
      if (!ext || logicalPath === 'asset_dir' || logicalPath === 'assets.js') continue;
      const candidates = [
        `assets/${apkAssetDir}/${hashBase}${ext}`,
        `assets/www/${apkAssetDir}/${hashBase}${ext}`,
        `assets/${logicalPath}`,
        `assets/www/${logicalPath}`,
      ];
      for (const c of candidates) {
        if (zip.entries.has(c)) {
          byLogical.set(logicalPath, zip.entries.get(c));
          break;
        }
      }
    }
  }

  // Also index direct unhashed logical paths under assets/ (or assets/www/)
  for (const [entryName, entry] of zip.entries) {
    let rel = null;
    if (entryName.startsWith('assets/www/')) {
      rel = entryName.slice('assets/www/'.length);
    } else if (entryName.startsWith('assets/')) {
      rel = entryName.slice('assets/'.length);
    }
    if (rel && !byLogical.has(rel)) {
      byLogical.set(rel, entry);
    }
  }

  return byLogical;
}

function main() {
  const apkPath = process.argv[2];
  if (!apkPath || !fs.existsSync(apkPath)) {
    console.error('Usage: node scripts/extract_apk_assets.js <path-to-worlds-frvr.apk>');
    process.exit(1);
  }

  const v145Map = loadAssetManifest(MANIFEST_PATH);
  const zip = openZip(apkPath);

  try {
    const apkByLogical = buildApkLogicalLookup(zip);

    const categories = [
      'models_streamed_vm',
      'animations_json',
      'img_png',
      'img_jpg',
      'sounds_mp3',
      'sounds_ogg',
      'other',
    ];
    const stats = {};
    for (const cat of categories) {
      stats[cat] = {
        total: 0,
        extracted: 0,
        alreadyPresent: 0,
        missingInApk: 0,
        missingList: [],
      };
    }

    const writtenTargets = new Set();
    let totalFilesWritten = 0;

    for (const [logicalPath, hashBase] of Object.entries(v145Map)) {
      if (logicalPath === 'asset_dir' || logicalPath === 'assets.js') continue;
      const ext = path.extname(logicalPath);
      if (!ext) continue;

      const cat = classifyLogicalPath(logicalPath);
      const st = stats[cat];
      st.total++;

      const targetFile = `${hashBase}${ext}`;
      const destPath = path.join(ASSETS_DIR, targetFile);

      if (fs.existsSync(destPath)) {
        if (writtenTargets.has(targetFile)) {
          st.extracted++;
        } else {
          st.alreadyPresent++;
        }
        continue;
      }

      const zipEntry = apkByLogical.get(logicalPath);
      if (!zipEntry) {
        st.missingInApk++;
        if (cat === 'models_streamed_vm' || cat === 'animations_json' || cat === 'img_png' || cat === 'img_jpg') {
          st.missingList.push(logicalPath);
        }
        continue;
      }

      const data = zip.readEntryBuffer(zipEntry);
      fs.writeFileSync(destPath, data);
      writtenTargets.add(targetFile);
      totalFilesWritten++;
      st.extracted++;
    }

    console.log('=== APK Asset Extraction Summary ===');
    console.log(`APK entries: ${zip.entries.size}`);
    console.log(`New unique files written to public/a/: ${totalFilesWritten}`);
    for (const cat of categories) {
      const s = stats[cat];
      console.log(
        `  ${cat.padEnd(20)} total=${String(s.total).padStart(4)}  extracted=${String(s.extracted).padStart(4)}  existing=${String(s.alreadyPresent).padStart(4)}  missing=${String(s.missingInApk).padStart(4)}`
      );
    }

    for (const cat of ['models_streamed_vm', 'animations_json', 'img_png', 'img_jpg']) {
      if (stats[cat].missingList.length > 0) {
        console.log(`\nStill missing in ${cat} (${stats[cat].missingList.length}):`);
        for (const p of stats[cat].missingList) {
          console.log(`  - ${p}`);
        }
      }
    }
  } finally {
    zip.close();
  }
}

main();
