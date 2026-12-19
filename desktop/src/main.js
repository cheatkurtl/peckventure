// ============================================================
//  Peckventure – Desktop-Hauptprozess (Launcher + Spielfenster)
// ============================================================
const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');
const fs = require('fs');

const ICON = path.join(__dirname, '..', 'build', process.platform === 'win32' ? 'icon.ico' : 'icon.png');
const PRELOAD = path.join(__dirname, 'preload.js');
const GAME = f => path.join(__dirname, '..', 'game', f);
const DEFAULTS = { fullscreen: true, width: 1280, height: 720 };

const cfgFile = () => path.join(app.getPath('userData'), 'launcher.json');
function loadCfg() {
  try { return Object.assign({}, DEFAULTS, JSON.parse(fs.readFileSync(cfgFile(), 'utf8'))); }
  catch (e) { return Object.assign({}, DEFAULTS); }
}
function saveCfg(c) {
  try { fs.mkdirSync(path.dirname(cfgFile()), { recursive: true }); fs.writeFileSync(cfgFile(), JSON.stringify(c, null, 2)); } catch (e) {}
}

let launcher = null, game = null;
const webPreferences = { preload: PRELOAD, contextIsolation: true, nodeIntegration: false, backgroundThrottling: false };

function createLauncher() {
  launcher = new BrowserWindow({
    width: 960, height: 600, useContentSize: true, resizable: false, maximizable: false, frame: false,
    backgroundColor: '#120a06', show: false, icon: ICON, title: 'Peckventure Launcher', webPreferences,
  });
  launcher.setMenu(null);
  launcher.loadFile(GAME('launcher.html'));
  launcher.once('ready-to-show', () => launcher.show());
  launcher.on('closed', () => { launcher = null; });
}

function startGame(c) {
  const cfg = Object.assign({}, DEFAULTS, c || {});
  saveCfg(cfg);
  game = new BrowserWindow({
    width: cfg.width, height: cfg.height, useContentSize: true, fullscreen: !!cfg.fullscreen, minWidth: 800, minHeight: 500,
    backgroundColor: '#120a06', show: false, icon: ICON, title: 'Peckventure', autoHideMenuBar: true, webPreferences,
  });
  game.setMenu(null);
  game.loadFile(GAME('index.html'));
  game.once('ready-to-show', () => { game.show(); game.focus(); if (launcher) launcher.close(); });
  game.webContents.on('before-input-event', (e, input) => {
    if (input.type === 'keyDown' && (input.key === 'F11' || (input.alt && input.key === 'Enter'))) { game.setFullScreen(!game.isFullScreen()); e.preventDefault(); }
  });
  game.on('closed', () => { game = null; app.quit(); });
}

ipcMain.handle('cfg:get', () => loadCfg());
ipcMain.on('play', (e, c) => startGame(c));
ipcMain.on('quit', () => { if (game) game.close(); else app.quit(); });
ipcMain.on('minimize', () => { if (launcher) launcher.minimize(); });
ipcMain.on('open-saves', () => shell.openPath(app.getPath('userData')));

// Nur eine Instanz gleichzeitig
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { const w = game || launcher; if (w) { if (w.isMinimized()) w.restore(); w.focus(); } });
  app.whenReady().then(createLauncher);
  app.on('window-all-closed', () => app.quit());
}
