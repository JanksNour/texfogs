@echo off
title Worlds FRVR
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 goto nonode
echo Getting the game files. The first time can take a while, leave this open.
node scripts\download_assets.js
if errorlevel 1 goto failed
for %%F in (*.apk) do node scripts\extract_apk_assets.js "%%F"
echo.
echo Starting Worlds FRVR. Keep this window open while you play.
start "" http://localhost:3000
node server\index.js
pause
exit /b
:nonode
echo You need Node.js first. Install the LTS version, then double-click this again.
start "" https://nodejs.org
pause
exit /b
:failed
echo.
echo Some game files did not download. Check your internet and double-click this again.
echo It continues where it stopped. If it keeps failing, screenshot this window.
pause
