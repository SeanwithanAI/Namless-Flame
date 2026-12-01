// The Nameless Flame desktop shell. Wraps the game in a native window with fullscreen and window-size control.
const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');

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
