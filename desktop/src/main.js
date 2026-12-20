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
const DEFAULTS = { fullscreen: true, width: 1280, height: 720, mode: '3d', updates: true };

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
ipcMain.on('cfg:set', (e, c) => saveCfg(Object.assign(loadCfg(), c)));
ipcMain.on('quit', () => { if (game) game.close(); else app.quit(); });
ipcMain.on('minimize', () => { if (launcher) launcher.minimize(); });
ipcMain.on('open-saves', () => shell.openPath(app.getPath('userData')));
// F2: Bildschirmfotos landen in Bilder/Peckventure
ipcMain.handle('shot:save', async (e, name, dataUrl) => {
  try {
    const dir = path.join(app.getPath('pictures'), 'Peckventure');
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, path.basename(String(name)).replace(/[^\w.\-]/g, '_'));
    fs.writeFileSync(file, Buffer.from(String(dataUrl).replace(/^data:image\/png;base64,/, ''), 'base64'));
    return { ok: true, file };
  } catch (err) { return { ok: false, error: err.message }; }
});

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

// ---------- Dauerserver: eigener Hintergrund-Prozess, läuft auch ohne Spiel weiter ----------
const { spawn } = require('child_process');
const SERVER_PORT = 24680;
const serverDir = () => path.join(app.getPath('userData'), 'server');
function readJSON(f) { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return null; } }
function alive(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } }
function serverStatus() {
  const dir = serverDir(), st = readJSON(path.join(dir, 'status.json'));
  const running = !!(st && st.pid && alive(st.pid));
  let name = st && st.name;
  const exists = fs.existsSync(path.join(dir, 'world.json'));
  if (!name && exists) { try { const head = fs.readFileSync(path.join(dir, 'world.json'), 'utf8').slice(0, 400); const m = /"name":"((?:[^"\\]|\\.)*)"/.exec(head); if (m) name = JSON.parse('"' + m[1] + '"'); } catch (e) {} }
  let autostart = false;
  try { if (process.platform !== 'linux') autostart = app.getLoginItemSettings({ args: ['--server'] }).openAtLogin; } catch (e) {}
  return { running, exists, name: name || '', port: running ? st.port : SERVER_PORT, ips: MP.lanIPs(), autostart, canAutostart: process.platform !== 'linux' };
}
function ping(port, ms = 1500) {
  return new Promise(res => {
    const { WebSocket } = require('ws');
    let done = false; const fin = v => { if (done) return; done = true; clearTimeout(t); try { ws.close(); } catch (e) {} res(v); };
    const ws = new WebSocket('ws://127.0.0.1:' + port);
    const t = setTimeout(() => fin(null), ms);
    ws.on('open', () => ws.send(JSON.stringify({ t: 'ping' })));
    ws.on('message', d => { try { fin(JSON.parse(d.toString())); } catch (e) { fin(null); } });
    ws.on('error', () => fin(null));
  });
}
function spawnServer(port) {
  const child = spawn(process.execPath, [path.join(__dirname, 'dedicated.js'), serverDir(), String(port)], {
    env: Object.assign({}, process.env, { ELECTRON_RUN_AS_NODE: '1' }), detached: true, stdio: 'ignore', windowsHide: true,
  });
  child.unref();
}
async function startServer() {
  const st = serverStatus();
  if (st.running) return Object.assign({ ok: true }, st);
  if (!st.exists) return { ok: false, error: 'Es gibt noch keine Server-Welt.' };
  if (await ping(SERVER_PORT, 600)) return { ok: false, error: 'Port ' + SERVER_PORT + ' ist schon belegt (ist "Für Freunde öffnen" aktiv?).' };
  spawnServer(SERVER_PORT);
  for (let i = 0; i < 40; i++) {
    await new Promise(r => setTimeout(r, 250));
    const p = await ping(SERVER_PORT, 500);
    if (p && p.dedicated) return Object.assign({ ok: true }, serverStatus());
  }
  const log = (() => { try { return fs.readFileSync(path.join(serverDir(), 'server.log'), 'utf8').trim().split('\n').pop(); } catch (e) { return ''; } })();
  return { ok: false, error: 'Server startet nicht. ' + (log || '') };
}
async function stopServer() {
  const dir = serverDir(), st = readJSON(path.join(dir, 'status.json'));
  if (!st || !alive(st.pid)) return true;
  let key = ''; try { key = fs.readFileSync(path.join(dir, 'admin.key'), 'utf8').trim(); } catch (e) {}
  await new Promise(res => {
    const { WebSocket } = require('ws');
    const ws = new WebSocket('ws://127.0.0.1:' + st.port);
    const t = setTimeout(() => { try { process.kill(st.pid); } catch (e) {} res(); }, 4000);
    ws.on('open', () => ws.send(JSON.stringify({ t: 'admin-stop', key })));
    ws.on('close', () => { clearTimeout(t); res(); });
    ws.on('error', () => { clearTimeout(t); try { process.kill(st.pid); } catch (e) {} res(); });
  });
  for (let i = 0; i < 20 && alive(st.pid); i++) await new Promise(r => setTimeout(r, 150));
  return true;
}
ipcMain.handle('server:status', () => serverStatus());
ipcMain.handle('server:start', () => startServer());
ipcMain.handle('server:stop', async () => { await stopServer(); return serverStatus(); });
ipcMain.handle('server:create', async (e, d) => {
  try {
    await stopServer();
    fs.mkdirSync(serverDir(), { recursive: true });
    const players = {};
    if (d.player && d.owner) players[String(d.owner).toLowerCase()] = d.player;
    const data = { v: 1, name: String(d.name || 'Peckventure-Server').slice(0, 24), world: d.world, meta: d.meta, time: d.time, day: d.day, rain: 0, players, created: Date.now() };
    fs.writeFileSync(path.join(serverDir(), 'world.json'), JSON.stringify(data));
    return await startServer();
  } catch (err) { return { ok: false, error: err.message }; }
});
ipcMain.handle('server:autostart', (e, on) => {
  try { app.setLoginItemSettings({ openAtLogin: !!on, args: ['--server'] }); } catch (err) {}
  return serverStatus();
});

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
    let ded = 'n/a';
    try { ded = await selfTestDedicated(); } catch (e) { ded = 'Fehler: ' + e.message; }
    console.log('SELFTEST ' + r + ' MP ' + mp + ' SERVER ' + ded + ' ERRORS ' + JSON.stringify(errs));
    app.exit(0);
  }, 15000);
}

// Selbsttest des Dauerservers: leere Welt anlegen, als eigenen Prozess starten, beitreten, beenden
async function selfTestDedicated() {
  const { encodeWorld } = require('./dedicated.js');
  const dir = path.join(os.tmpdir(), 'peck-selftest-' + process.pid), port = 24688;
  fs.mkdirSync(dir, { recursive: true });
  const b = new Uint8Array(384 * 96 * 384); b[5] = 3;
  fs.writeFileSync(path.join(dir, 'world.json'), JSON.stringify({ v: 1, name: 'Test', world: encodeWorld(b), meta: { seed: 1 }, time: 0.5, day: 2, players: {} }));
  const child = spawn(process.execPath, [path.join(__dirname, 'dedicated.js'), dir, String(port)], { env: Object.assign({}, process.env, { ELECTRON_RUN_AS_NODE: '1' }), stdio: 'ignore', windowsHide: true });
  let pong = null;
  for (let i = 0; i < 40 && !(pong && pong.dedicated); i++) { await new Promise(r => setTimeout(r, 250)); pong = await ping(port, 500); }
  if (!pong) { child.kill(); return 'startet nicht'; }
  const world = await new Promise(res => {
    const { WebSocket } = require('ws');
    const ws = new WebSocket('ws://127.0.0.1:' + port);
    const t = setTimeout(() => { ws.close(); res(null); }, 5000);
    ws.on('open', () => ws.send(JSON.stringify({ t: 'hello', proto: 1, name: 'Selbsttest' })));
    ws.on('message', d => { const m = JSON.parse(d.toString()); if (m.t === 'world') { clearTimeout(t); ws.close(); res(m); } });
    ws.on('error', () => res(null));
  });
  const key = fs.readFileSync(path.join(dir, 'admin.key'), 'utf8');
  await new Promise(res => { const { WebSocket } = require('ws'); const ws = new WebSocket('ws://127.0.0.1:' + port); ws.on('open', () => ws.send(JSON.stringify({ t: 'admin-stop', key }))); ws.on('close', res); ws.on('error', res); });
  await new Promise(r => setTimeout(r, 800));
  const okWorld = world && world.day === 2 && require('./dedicated.js').decodeWorld(world.world)[5] === 3;
  const stopped = !fs.existsSync(path.join(dir, 'status.json'));
  try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {}
  return (okWorld ? 'ok' : 'Welt falsch') + (stopped ? '' : ' (nicht beendet)');
}

// Nur eine Instanz gleichzeitig
// Mit --server (z. B. beim Systemstart): nur den Dauerserver starten, kein Fenster
if (process.argv.includes('--server')) {
  app.whenReady().then(async () => { await startServer(); app.quit(); });
} else if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { const w = game || launcher; if (w) { if (w.isMinimized()) w.restore(); w.focus(); } });
  app.whenReady().then(() => process.argv.includes('--selftest') ? selfTest() : createLauncher());
  app.on('window-all-closed', () => app.quit());
}
