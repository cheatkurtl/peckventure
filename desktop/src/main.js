// ============================================================
//  Peckventure – Desktop-Hauptprozess (Launcher + Spielfenster)
// ============================================================
const { app, BrowserWindow, ipcMain, shell, net } = require('electron');
const os = require('os');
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

// ---------- Updates über GitHub-Releases ----------
const REPO = 'cheatkurtl/peckventure';
const verNum = v => String(v).replace(/^v/, '').split('.').map(n => parseInt(n, 10) || 0);
function newer(a, b) { const x = verNum(a), y = verNum(b); for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); } return false; }
let latestRel = null;
ipcMain.handle('update:check', async () => {
  const current = app.getVersion();
  try {
    const r = await net.fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) return { current, error: 'HTTP ' + r.status };
    latestRel = await r.json();
    const latest = String(latestRel.tag_name || '').replace(/^v/, '');
    return { current, latest, available: newer(latest, current), notes: String(latestRel.name || '') };
  } catch (e) { return { current, error: e.message }; }
});
ipcMain.handle('update:install', async e => {
  if (!latestRel) return { ok: false, error: 'Keine Update-Info' };
  const portable = !!process.env.PORTABLE_EXECUTABLE_FILE;
  const want = process.platform === 'win32' ? (portable ? /portable\.exe$/i : /Setup.*\.exe$/i) : /Linux.*\.tar\.gz$/i;
  const asset = (latestRel.assets || []).find(a => want.test(a.name));
  if (!asset) { shell.openExternal(latestRel.html_url); return { ok: true, opened: true }; }
  try {
    const dir = process.platform === 'win32' && !portable ? os.tmpdir() : app.getPath('downloads');
    const file = path.join(dir, asset.name);
    const r = await net.fetch(asset.browser_download_url);
    if (!r.ok || !r.body) throw new Error('HTTP ' + r.status);
    const total = asset.size || Number(r.headers.get('content-length')) || 0;
    const out = fs.createWriteStream(file);
    const reader = r.body.getReader();
    let got = 0, lastSent = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      got += value.length;
      if (!out.write(Buffer.from(value))) await new Promise(res => out.once('drain', res));
      if (got - lastSent > 512 * 1024) { lastSent = got; e.sender.send('update:progress', total ? got / total : 0); }
    }
    await new Promise(res => out.end(res));
    e.sender.send('update:progress', 1);
    if (process.platform === 'win32' && !portable) {
      // Installer starten und beenden, damit er die Dateien ersetzen kann
      await shell.openPath(file);
      setTimeout(() => app.quit(), 800);
      return { ok: true, installing: true };
    }
    shell.showItemInFolder(file);
    return { ok: true, file: asset.name, folder: true };
  } catch (err) { return { ok: false, error: err.message }; }
});
ipcMain.handle('app:version', () => app.getVersion());

// ---------- Mehrspieler ----------
const MP = require('./mpserver.js');
ipcMain.handle('mp:host', async (e, port) => {
  try { const r = await MP.start(port || 24680); return { ok: true, port: r.port, ips: r.ips }; }
  catch (err) { return { ok: false, error: err.code === 'EADDRINUSE' ? 'Port ' + (port || 24680) + ' ist schon belegt.' : err.message }; }
});
ipcMain.handle('mp:stop', () => { MP.stop(); return true; });
ipcMain.handle('mp:ips', () => MP.lanIPs());

// Selbsttest: 3D-Spiel unsichtbar laden, Zustand ausgeben, beenden (für Build-Prüfung)
function selfTest() {
  const w = new BrowserWindow({ width: 1280, height: 720, show: false, paintWhenInitiallyHidden: true, webPreferences });
  const errs = [];
  w.webContents.on('console-message', (e, level, msg) => { if (level >= 3) errs.push(msg.slice(0, 200)); });
  w.loadFile(GAME('peck3d.html'), { hash: 'quick' });
  setTimeout(async () => {
    let r = 'n/a';
    try { r = await w.webContents.executeJavaScript("JSON.stringify({state: PeckMain.state, gl2: !!document.getElementById('gl').getContext('webgl2'), sections: PeckR.sections.size, calls: PeckR.renderer.info.render.calls})"); } catch (e) { r = 'Fehler: ' + e.message; }
    let mp = 'n/a';
    try { const MPs = require('./mpserver.js'); const i = await MPs.start(24689); MPs.stop(); mp = 'ok:' + i.port; } catch (e) { mp = 'Fehler: ' + e.message; }
    console.log('SELFTEST ' + r + ' MP ' + mp + ' ERRORS ' + JSON.stringify(errs));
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
