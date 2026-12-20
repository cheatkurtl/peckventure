// ============================================================
//  Peckventure – Desktop-Hauptprozess (Launcher + Spielfenster)
// ============================================================
const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');
const fs = require('fs');

const ICON = path.join(__dirname, '..', 'build', process.platform === 'win32' ? 'icon.ico' : 'icon.png');
const PRELOAD = path.join(__dirname, 'preload.js');
const GAME = f => path.join(__dirname, '..', 'game', f);
const DEFAULTS = { fullscreen: true, width: 1280, height: 720, mode: '3d' };

const cfgFile = () => path.join(app.getPath('userData'), 'launcher.json');
function loadCfg() {
  try { return Object.assign({}, DEFAULTS, JSON.parse(fs.readFileSync(cfgFile(), 'utf8'))); }
  catch (e) { return Object.assign({}, DEFAULTS); }
}
function saveCfg(c) {
  try { fs.mkdirSync(path.dirname(cfgFile()), { recursive: true }); fs.writeFileSync(cfgFile(), JSON.stringify(c, null, 2)); } catch (e) {}
}

let launcher = null, game = null;
// Leistung: immer die schnelle Grafikkarte nutzen, auch wenn Chromium sie auf seine Sperrliste setzt
app.commandLine.appendSwitch('force_high_performance_gpu');
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('enable-gpu-rasterization');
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
  game.loadFile(GAME(cfg.mode === '2d' ? 'index.html' : 'peck3d.html'));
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

// Selbsttest: 3D-Spiel unsichtbar laden, Zustand ausgeben, beenden (für Build-Prüfung)
function selfTest() {
  const w = new BrowserWindow({ width: 1280, height: 720, show: false, paintWhenInitiallyHidden: true, webPreferences });
  const errs = [];
  w.webContents.on('console-message', (e, level, msg) => { if (level >= 3) errs.push(msg.slice(0, 200)); });
  w.loadFile(GAME('peck3d.html'), { hash: 'quick' });
  setTimeout(async () => {
    let r = 'n/a';
    try { r = await w.webContents.executeJavaScript("JSON.stringify({state: PeckMain.state, gl2: !!document.getElementById('gl').getContext('webgl2'), sections: PeckR.sections.size, calls: PeckR.renderer.info.render.calls})"); } catch (e) { r = 'Fehler: ' + e.message; }
    console.log('SELFTEST ' + r + ' ERRORS ' + JSON.stringify(errs));
    app.exit(0);
  }, 15000);
}

// Nur eine Instanz gleichzeitig
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { const w = game || launcher; if (w) { if (w.isMinimized()) w.restore(); w.focus(); } });
  app.whenReady().then(() => process.argv.includes('--selftest') ? selfTest() : createLauncher());
  app.on('window-all-closed', () => app.quit());
}
