# Worlds FRVR (v0.145.0) Vanilla Offline Backend

This archive contains **only** the vanilla base-game Node.js backend, HTML shell, and asset bootstrapper scripts for **Worlds FRVR (v0.145.0)**. All custom extensions, game mods, branding, and personal data have been removed.

## Included Files

- `server/` (zero npm runtime dependencies)
  - `index.js`: HTTP static server, WebSocket game endpoint, and `/media/` handler
  - `game_engine.js`: GLOV game protocol, world sessions, building, races, blueprints, photos, and chat
  - `world_store.js`: Local JSON/chunk persistence (`data/`)
  - `glov_packet.js`, `ws_frame.js`, `fallback_assets.js`, `triggerscript_server.js`, `login_digest.js`
- `public/`
  - `index.html`, `app.ver.json`, `manifest.json`
  - `a/`: Empty placeholder directory populated by the asset scripts below
- `scripts/`
  - `cdx_a_files.json`: Wayback Machine CDX index for v0.145.0 `/a/*` web assets
  - `download_assets.js`: Fetches `public/a/1750785844.js` and archived v0.145.0 web bundles/assets from Web Archive
  - `extract_apk_assets.js`: Extracts `.vm` models, animations, textures, and sounds from your Worlds FRVR APK into `public/a/`
  - `fetch_missing_assets.js`: Optional fallback fetcher for any remaining manifest assets
- `start_worlds.bat`: Windows quick-launcher

## Quickstart

Requires **Node.js >= 18.0.0** (no `npm install` needed).

1. **Populate `public/a/` from Web Archive and your Worlds FRVR APK:**
   ```bash
   npm run download-assets
   node scripts/extract_apk_assets.js /path/to/worlds-frvr.apk
   ```
2. **Start the server:**
   ```bash
   npm start
   ```
   (Or double-click `start_worlds.bat` on Windows.)
3. **Play:** Open `http://localhost:3000`. World saves and accounts are stored locally in `data/`.

## Local / LAN Multiplayer

- Same PC (second tab): `http://localhost:3000/?player=2` (or `http://127.0.0.1:3000`)
- Same LAN: `http://<your-LAN-IP>:3000`
