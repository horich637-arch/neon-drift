// Neon Drift desktop app (Windows / macOS / Linux). Runs the game in its own native window, fully offline.
const { app, BrowserWindow, Menu, dialog } = require('electron');
const path = require('path');
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('enable-webgl');
function create() {
  const w = new BrowserWindow({
    width: 1280, height: 720, minWidth: 640, minHeight: 360,
    title: 'Neon Drift', icon: path.join(__dirname, 'build', 'icon.png'),
    backgroundColor: '#0a0420', autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, backgroundThrottling: false }
  });
  if (process.platform !== 'darwin') Menu.setApplicationMenu(null);
  w.loadFile(path.join(__dirname, 'www', 'index.html'));
  w.webContents.on('before-input-event', (e, i) => {
    if (i.type !== 'keyDown') return;
    if (i.key === 'F11') { w.setFullScreen(!w.isFullScreen()); e.preventDefault(); }
    if (i.key === 'F12') { w.webContents.toggleDevTools(); e.preventDefault(); }
  });
  w.webContents.on('did-fail-load', (e, code, desc) => dialog.showErrorBox('Neon Drift', 'Could not load the game: ' + desc));
  w.webContents.on('render-process-gone', (e, d) => dialog.showErrorBox('Neon Drift', 'The game crashed: ' + d.reason));
  w.on('page-title-updated', e => e.preventDefault());
}
app.whenReady().then(() => { create(); app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) create(); }); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
