// Neon Drift desktop app (Windows / macOS / Linux). Runs the game in its own native window, fully offline.
const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');
function create() {
  const w = new BrowserWindow({
    width: 1280, height: 720, minWidth: 640, minHeight: 360,
    title: 'Neon Drift', icon: path.join(__dirname, 'build', 'icon.png'),
    backgroundColor: '#0a0420', autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true, backgroundThrottling: false }
  });
  if (process.platform !== 'darwin') Menu.setApplicationMenu(null);
  w.setTitle('Neon Drift');
  w.loadFile(path.join(__dirname, 'www', 'index.html'));
  w.webContents.on('before-input-event', (e, i) => {
    if (i.type === 'keyDown' && i.key === 'F11') { w.setFullScreen(!w.isFullScreen()); e.preventDefault(); }
  });
  w.on('page-title-updated', e => e.preventDefault());
}
app.whenReady().then(() => { create(); app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) create(); }); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
