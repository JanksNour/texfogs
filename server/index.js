'use strict';

const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');
const crypto = require('crypto');

const { upgradeWebSocket } = require('./ws_frame');
const { FallbackAssets } = require('./fallback_assets');
const { WorldStore } = require('./world_store');
const { createGameEngine, BUILD_TIMESTAMP, APP_VERSION } = require('./game_engine');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.ogg': 'audio/ogg',
  '.mp3': 'audio/mpeg',
  '.glb': 'model/gltf-binary',
  '.txp': 'application/octet-stream',
  '.vm': 'application/octet-stream',
  '.wasm': 'application/wasm',
};

function createServer(options = {}) {
  const dataDir = options.dataDir || path.join(__dirname, '..', 'data');
  const quiet = Boolean(options.quiet);
  const rawMaxPlayers = options.maxPlayers !== undefined ? options.maxPlayers : process.env.MAX_PLAYERS;
  const maxPlayers = rawMaxPlayers ? Math.max(1, Number(rawMaxPlayers) || 0) : 0;
  const store = new WorldStore(dataDir);
  const fallbacks = new FallbackAssets();
  const engine = createGameEngine({
    store,
    maxPlayers,
    quiet,
    randomBytes: crypto.randomBytes,
  });

  const httpServer = http.createServer((req, res) => {
    const rawUrl = (req.url || '/').split('?')[0];
    let urlPath;
    try {
      urlPath = decodeURIComponent(rawUrl);
    } catch (_) {
      urlPath = rawUrl;
    }
    urlPath = urlPath.replace(/^\/+/, '/');

    res.setHeader('Access-Control-Allow-Origin', '*');

    if (urlPath === '/api/ready' || urlPath === '/ready') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, ver: APP_VERSION }));
      return;
    }

    if (urlPath === '/app.ver.json') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ver: BUILD_TIMESTAMP, app_ver: APP_VERSION, build: BUILD_TIMESTAMP }));
      return;
    }

    if (urlPath === '/api/errorReport' || urlPath === '/errorReport') {
      req.resume();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true }));
      return;
    }

    if (urlPath.startsWith('/media/')) {
      const relMedia = path.normalize(urlPath.slice(7));
      if (!relMedia.startsWith('..') && !path.isAbsolute(relMedia)) {
        const mediaPath = path.join(store.mediaDir, relMedia);
        const resolvedMediaDir = path.resolve(store.mediaDir);
        const resolvedTarget = path.resolve(mediaPath);
        if (resolvedTarget.startsWith(resolvedMediaDir) && fs.existsSync(resolvedTarget) && fs.statSync(resolvedTarget).isFile()) {
          const ext = path.extname(resolvedTarget).toLowerCase();
          res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
          fs.createReadStream(resolvedTarget).pipe(res);
          return;
        }
      }
      res.writeHead(404);
      res.end('Not found');
      return;
    }

    // Normalize relative /w/<wid>/a/... (and /photo/, /blueprint/, /u/, /page/) asset requests
    const nestedAssets = urlPath.match(/^\/(?:w|photo|p|blueprint|u|page)\/(?:[^/]+\/)+(a\/.*)$/);
    if (nestedAssets) {
      urlPath = `/${nestedAssets[1]}`;
    }

    if (urlPath === '/' || /^\/(?:w|photo|p|blueprint|u|page)(?:\/.*)?$/.test(urlPath)) {
      const indexFile = path.join(PUBLIC_DIR, 'index.html');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      fs.createReadStream(indexFile).pipe(res);
      return;
    }

    if (urlPath === '/manifest.json') {
      const archived = path.join(PUBLIC_DIR, 'manifest.json');
      if (fs.existsSync(archived)) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        fs.createReadStream(archived).pipe(res);
        return;
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ name: 'Worlds FRVR', short_name: 'Worlds' }));
      return;
    }

    const safeRel = path.normalize(urlPath.replace(/^\/+/, ''));
    if (safeRel.startsWith('..') || path.isAbsolute(safeRel)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    const fullPath = path.join(PUBLIC_DIR, safeRel);
    if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
      const ext = path.extname(fullPath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(fullPath).pipe(res);
      return;
    }

    if (urlPath.startsWith('/a/')) {
      const hashFile = path.basename(urlPath);
      const fb = fallbacks.getFallback(hashFile);
      if (fb) {
        res.writeHead(200, { 'Content-Type': fb.contentType });
        res.end(fb.body);
        return;
      }
    }

    res.writeHead(404);
    res.end('Not found');
  });

  httpServer.on('upgrade', (req, socket, head) => {
    upgradeWebSocket(req, socket, head, (ws) => {
      const packetDebug = /^localhost(?::|$)/i.test(req.headers.host || '');
      engine.attachSession(ws, { packetDebug, url: req.url });
    });
  });

  return {
    httpServer,
    store,
    engine,
    maxPlayers,
    close: () => new Promise((resolve) => {
      engine.close();
      httpServer.closeAllConnections();
      httpServer.close(() => resolve());
    }),
  };
}

if (require.main === module) {
  let cliMaxPlayers;
  for (const arg of process.argv.slice(2)) {
    if (arg === '--two-player' || arg === '--2p') cliMaxPlayers = 2;
    else if (arg.startsWith('--max-players=')) cliMaxPlayers = Number(arg.split('=')[1]);
  }
  const port = Number(process.env.PORT || 3000);
  const { httpServer, maxPlayers } = createServer({ maxPlayers: cliMaxPlayers });
  httpServer.listen(port, '0.0.0.0', () => {
    const capLabel = maxPlayers ? `${maxPlayers} players max` : 'unlimited';
    console.log(`Worlds FRVR running (${capLabel}) at http://localhost:${port}`);
    if (maxPlayers) {
      console.log(`  Player 1 (Host):    http://localhost:${port}`);
      console.log(`  Player 2 (Same PC): http://localhost:${port}/?player=2  (or http://127.0.0.1:${port})`);
      const nets = os.networkInterfaces();
      for (const addrs of Object.values(nets)) {
        for (const info of addrs || []) {
          if (info.family === 'IPv4' && !info.internal) {
            console.log(`  Player 2 (LAN):     http://${info.address}:${port}`);
          }
        }
      }
    }
  });
}

module.exports = {
  createServer,
};
