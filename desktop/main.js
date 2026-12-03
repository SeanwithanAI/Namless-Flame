// The Nameless Flame desktop shell. Wraps the game in a native window with fullscreen and window-size control.
const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');
const fs = require('fs');

// ---- Steam ----
// When the game is started from Steam (Steam sets SteamAppId), or a steam_appid.txt holding the App ID sits next to the
// executable or in the working folder (for testing), achievements earned in the game are unlocked on Steam too, and the
// Steam overlay works. Without Steam nothing changes: achievements still live in the game. steamworks.js is an optional
// dependency; if it is missing or Steam is not running, the game carries on without it.
let steam = null;
function steamAppId() {
  const env = parseInt(process.env.SteamAppId || '', 10);
  if (env > 0) return env;
  for (const dir of [path.dirname(process.execPath), __dirname, process.cwd()]) {
    try { const n = parseInt(fs.readFileSync(path.join(dir, 'steam_appid.txt'), 'utf8').trim(), 10); if (n > 0) return n; } catch (e) { /* none here */ }
  }
  return 0;
}
const STEAM_APP_ID = steamAppId();
if (STEAM_APP_ID) {
  try {
    const sw = require('steamworks.js');
    steam = sw.init(STEAM_APP_ID);
    try { sw.electronEnableSteamOverlay(); } catch (e) { /* the overlay is a nicety */ }
  } catch (e) { steam = null; console.warn('Steam is not available:', e && e.message); }
}
const ACH_ID = /^[A-Z0-9_]{1,64}$/;   // Steam API names, as in ACH in game/src/50_story.js
ipcMain.handle('steam', () => !!steam);
ipcMain.handle('achieve', (_e, ids) => {
  if (!steam || !Array.isArray(ids)) return false;
  let changed = false;
  for (const id of ids.slice(0, 200)) {
    if (typeof id !== 'string' || !ACH_ID.test(id)) continue;
    try { if (!steam.achievement.isActivated(id)) changed = steam.achievement.activate(id) || changed; } catch (e) { /* not set up in Steamworks */ }
  }
  if (changed) { try { steam.stats.store(); } catch (e) { /* Steam stores on exit anyway */ } }
  return changed;
});

app.commandLine.appendSwitch('disable-renderer-backgrounding');
app.commandLine.appendSwitch('enable-gpu-rasterization');

let win;
function createWindow() {
  win = new BrowserWindow({
    width: 1600, height: 900, minWidth: 960, minHeight: 540,
    title: 'The Nameless Flame', backgroundColor: '#050306', show: false, autoHideMenuBar: true,
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false
    }
  });
  win.setMenu(null);
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  win.once('ready-to-show', () => win.show());
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
}

ipcMain.handle('display', (_e, o) => {
  if (!win) return null;
  if (o && o.mode === 'fullscreen') {
    win.setFullScreen(true);
  } else {
    win.setFullScreen(false);
    if (o && o.w && o.h) { win.setContentSize(o.w, o.h); win.center(); }
  }
  return { fullscreen: win.isFullScreen() };
});
ipcMain.handle('quit', () => app.quit());

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
