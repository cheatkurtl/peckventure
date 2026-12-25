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
  const current = process.env.PECK_FAKE_VERSION || app.getVersion();
  try {
    const r = await net.fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' }, cache: 'no-store' });
    if (!r.ok) return { current, error: 'HTTP ' + r.status };
    latestRel = await r.json();
    const latest = String(latestRel.tag_name || '').replace(/^v/, '');
    return { current, latest, available: newer(latest, current), notes: String(latestRel.name || ''), auto: process.env.PECK_AUTO_UPDATE === '1' };
  } catch (e) { return { current, error: e.message }; }
});
// Lädt eine Release-Datei mit Fortschritt; prüft die SHA-256-Prüfsumme, wenn GitHub sie mitliefert
async function downloadAsset(asset, file, onProg) {
  const crypto = require('crypto');
  const r = await net.fetch(asset.browser_download_url);
  if (!r.ok || !r.body) throw new Error('Download fehlgeschlagen (HTTP ' + r.status + ')');
  const total = asset.size || Number(r.headers.get('content-length')) || 0;
  const out = fs.createWriteStream(file), hash = crypto.createHash('sha256'), reader = r.body.getReader();
  let got = 0, lastSent = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    got += value.length; hash.update(value);
    if (!out.write(Buffer.from(value))) await new Promise(res => out.once('drain', res));
    if (got - lastSent > 256 * 1024) { lastSent = got; onProg(total ? got / total : 0); }
  }
  await new Promise((res, rej) => out.end(err => err ? rej(err) : res()));
  if (total && got !== total) throw new Error('Download unvollständig');
  const want = /^sha256:([0-9a-f]{64})$/i.exec(asset.digest || '');
  if (want && hash.digest('hex') !== want[1].toLowerCase()) { try { fs.unlinkSync(file); } catch (e) {} throw new Error('Prüfsumme stimmt nicht'); }
  onProg(1);
}
function canWrite(dir) { try { fs.accessSync(dir, fs.constants.W_OK); return true; } catch (e) { return false; } }
// Läuft der Dauerserver, wird er vor dem Update sauber gespeichert/beendet und danach wieder gestartet
const RESTART_MARK = () => path.join(app.getPath('userData'), 'restart-server-after-update');
async function pauseServerForUpdate() {
  if (serverStatus().running) { await stopServer(); try { fs.writeFileSync(RESTART_MARK(), '1'); } catch (e) {} }
}
function resumeServerAfterUpdate() {
  if (!fs.existsSync(RESTART_MARK())) return;
  try { fs.unlinkSync(RESTART_MARK()); } catch (e) {}
  startServer().catch(() => {});
}

// Windows: Prozess über WMI starten. So hängt er nicht an Peckventure und läuft weiter,
// wenn sich Peckventure für das Update beendet (sonst kann Windows ihn mit beenden).
function launchDetachedWin(cmdLine) {
  return new Promise(res => {
    const ps1 = path.join(os.tmpdir(), 'peckventure-launch.ps1');
    fs.writeFileSync(ps1, [
      "$cl = @'", cmdLine, "'@",
      '$si = New-CimInstance -ClassName Win32_ProcessStartup -ClientOnly -Property @{ ShowWindow = [uint16]0 }',
      '$r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{ CommandLine = $cl; ProcessStartupInformation = $si }',
      'exit [int]$r.ReturnValue',
    ].join('\r\n'), 'utf8');
    const ps = spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-File', ps1], { stdio: 'ignore', windowsHide: true });
    ps.on('error', () => res(false));
    ps.on('exit', code => { try { fs.unlinkSync(ps1); } catch (e) {} res(code === 0); });
  });
}
async function launchOutside(file, args) {
  if (process.platform === 'win32') {
    const cl = [file].concat(args).map(a => /[\s"]/.test(a) ? '"' + a.replace(/"/g, '') + '"' : a).join(' ');
    if (await launchDetachedWin(cl)) return;
  }
  spawn(file, args, { detached: true, stdio: 'ignore', windowsHide: true }).unref();
}

let updating = false;
ipcMain.handle('update:install', async e => {
  if (!latestRel) return { ok: false, error: 'Keine Update-Info' };
  if (updating) return { ok: false, error: 'Update läuft schon' };
  const portable = process.platform === 'win32' && !!process.env.PORTABLE_EXECUTABLE_FILE;
  const want = process.platform === 'win32' ? (portable ? /portable\.exe$/i : /Setup.*\.exe$/i) : /Linux.*\.tar\.gz$/i;
  const asset = (latestRel.assets || []).find(a => want.test(a.name));
  if (!asset) return { ok: false, error: 'Keine passende Datei im Release' };
  const prog = p => { try { e.sender.send('update:progress', p); } catch (err) {} };
  const say = st => { try { e.sender.send('update:state', st); } catch (err) {} };
  updating = true;
  try {
    // --- Windows, installierte Version: Installer still ausführen, danach startet Peckventure neu ---
    if (process.platform === 'win32' && !portable) {
      const file = path.join(os.tmpdir(), 'peckventure-update-' + asset.name);
      await downloadAsset(asset, file, prog);
      say('installing');
      await pauseServerForUpdate();
      await launchOutside(file, ['/S', '--updated', '--force-run']);
      setTimeout(() => app.exit(0), 400);
      return { ok: true, installing: true };
    }
    // --- Windows, portable EXE: neue EXE neben die alte legen, alte nach dem Beenden löschen ---
    if (portable) {
      const old = process.env.PORTABLE_EXECUTABLE_FILE, dir = path.dirname(old);
      if (!canWrite(dir)) throw new Error('Keine Schreibrechte im Ordner der EXE');
      const target = path.join(dir, asset.name), tmp = target + '.download';
      await downloadAsset(asset, tmp, prog);
      say('installing');
      await pauseServerForUpdate();
      const q = s => s.replace(/"/g, '');
      const bat = path.join(os.tmpdir(), 'peckventure-update.cmd'), log = path.join(os.tmpdir(), 'peckventure-update.log');
      fs.writeFileSync(bat, [
        '@echo off', 'set n=0', `echo %date% %time% Update gestartet > "${q(log)}"`,
        ':wait', 'set /a n+=1', 'ping -n 2 127.0.0.1 >nul',
        `tasklist /FI "PID eq ${process.pid}" 2>nul | find "${process.pid}" >nul && if %n% lss 60 goto wait`,
        `move /Y "${q(tmp)}" "${q(target)}" >nul 2>&1 || if %n% lss 60 goto wait`,
        ':del',
        `if /I not "${q(old)}"=="${q(target)}" del /F /Q "${q(old)}" >nul 2>&1`,
        `if /I not "${q(old)}"=="${q(target)}" if exist "${q(old)}" if %n% lss 60 (set /a n+=1 & ping -n 2 127.0.0.1 >nul & goto del)`,
        `echo %date% %time% fertig, starte neue Version >> "${q(log)}"`,
        `start "" "${q(target)}"`,
        '(goto) 2>nul & del "%~f0"',
      ].join('\r\n'));
      await launchOutside(process.env.ComSpec || 'C:\\Windows\\System32\\cmd.exe', ['/d', '/c', bat]);
      setTimeout(() => app.exit(0), 400);
      return { ok: true, installing: true };
    }
    // --- Linux: Archiv entpacken, Programmordner nach dem Beenden austauschen, neu starten ---
    const appDir = path.dirname(process.execPath), parent = path.dirname(appDir);
    if (!canWrite(parent) || !canWrite(appDir)) throw new Error('Keine Schreibrechte im Programmordner');
    const work = fs.mkdtempSync(path.join(os.tmpdir(), 'peckventure-update-'));
    const file = path.join(work, asset.name);
    await downloadAsset(asset, file, prog);
    say('installing');
    const { spawnSync } = require('child_process');
    const x = spawnSync('tar', ['-xzf', file, '-C', work]);
    const newApp = path.join(work, 'Peckventure-Installer', 'app');
    if (x.status !== 0 || !fs.existsSync(path.join(newApp, 'peckventure'))) throw new Error('Archiv konnte nicht entpackt werden');
    await pauseServerForUpdate();
    const sq = s => "'" + s.replace(/'/g, "'\\''") + "'";
    const sh = path.join(work, 'update.sh');
    fs.writeFileSync(sh, [
      '#!/bin/sh',
      `while kill -0 ${process.pid} 2>/dev/null; do sleep 0.3; done`,
      `APP=${sq(appDir)}; NEW=${sq(newApp)}`,
      'rm -rf "$APP.new" "$APP.old"',
      'cp -r "$NEW" "$APP.new" && mv "$APP" "$APP.old" && mv "$APP.new" "$APP" && rm -rf "$APP.old"',
      'chmod +x "$APP/peckventure" "$APP/peckventure-start.sh" "$APP/chrome_crashpad_handler" 2>/dev/null',
      `rm -rf ${sq(work)}`,
      'if [ -x "$APP/peckventure-start.sh" ]; then exec "$APP/peckventure-start.sh"; else exec "$APP/peckventure"; fi',
    ].join('\n'), { mode: 0o755 });
    spawn('sh', [sh], { detached: true, stdio: 'ignore' }).unref();
    setTimeout(() => app.exit(0), 400);
    return { ok: true, installing: true };
  } catch (err) { updating = false; return { ok: false, error: err.message }; }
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
    // warten, bis die Schnellwelt fertig geladen ist (höchstens 45 s)
    for (let i = 0; i < 60; i++) {
      let st = ''; try { st = await w.webContents.executeJavaScript('window.PeckMain ? PeckMain.state : ""'); } catch (e) {}
      if (st === 'game') { await new Promise(res => setTimeout(res, 1500)); break; }
      await new Promise(res => setTimeout(res, 500));
    }
    let r = 'n/a';
    try { r = await w.webContents.executeJavaScript("JSON.stringify({state: PeckMain.state, gl2: !!document.getElementById('gl').getContext('webgl2'), sections: PeckR.sections.size, calls: PeckR.renderer.info.render.calls})"); } catch (e) { r = 'Fehler: ' + e.message; }
    let mp = 'n/a';
    try { const MPs = require('./mpserver.js'); const i = await MPs.start(24689); MPs.stop(); mp = 'ok:' + i.port; } catch (e) { mp = 'Fehler: ' + e.message; }
    let ded = 'n/a';
    try { ded = await selfTestDedicated(); } catch (e) { ded = 'Fehler: ' + e.message; }
    // Launcher: muss ohne Fehler laden und zeichnen
    let lau = 'n/a';
    try {
      const l = new BrowserWindow({ width: 1000, height: 640, show: false, paintWhenInitiallyHidden: true, webPreferences });
      l.webContents.on('console-message', (e, level, msg) => { if (level >= 3) errs.push('Launcher: ' + msg.slice(0, 200)); });
      await l.loadFile(GAME('launcher.html'));
      await new Promise(res => setTimeout(res, 2500));
      const n = await l.webContents.executeJavaScript('Launcher.draw(), Launcher.frames || 0');
      lau = n > 0 ? 'ok' : 'steht'; l.destroy();
    } catch (e) { lau = 'Fehler: ' + e.message; }
    const good = r.includes('"state":"game"') && mp.startsWith('ok') && ded.startsWith('ok') && lau === 'ok' && !errs.length;
    console.log('SELFTEST ' + r + ' MP ' + mp + ' SERVER ' + ded + ' LAUNCHER ' + lau + ' ERRORS ' + JSON.stringify(errs));
    app.exit(good ? 0 : 1);
  }, 3000);
}

// Selbsttest des Dauerservers: leere Welt anlegen, als eigenen Prozess starten, beitreten, beenden
async function selfTestDedicated() {
  const { encodeWorld } = require('./dedicated.js');
  const dir = path.join(os.tmpdir(), 'peck-selftest-' + process.pid), port = 24688;
  fs.mkdirSync(dir, { recursive: true });
  void encodeWorld;
  fs.writeFileSync(path.join(dir, 'world.json'), JSON.stringify({ v: 2, name: 'Test', world: '', meta: { seed: 1, inf: 2, edits: { '0,0': [5, 3] } }, time: 0.5, day: 2, players: {} }));
  const child = spawn(process.execPath, [path.join(__dirname, 'dedicated.js'), dir, String(port)], { env: Object.assign({}, process.env, { ELECTRON_RUN_AS_NODE: '1' }), stdio: 'ignore', windowsHide: true });
  let pong = null;
  for (let i = 0; i < 40 && !(pong && pong.dedicated); i++) { await new Promise(r => setTimeout(r, 250)); pong = await ping(port, 500); }
  if (!pong) { child.kill(); return 'startet nicht'; }
  const world = await new Promise(res => {
    const { WebSocket } = require('ws');
    const ws = new WebSocket('ws://127.0.0.1:' + port);
    const t = setTimeout(() => { ws.close(); res(null); }, 5000);
    ws.on('open', () => ws.send(JSON.stringify({ t: 'hello', proto: 3, name: 'Selbsttest' })));
    ws.on('message', d => { const m = JSON.parse(d.toString()); if (m.t === 'world') { clearTimeout(t); ws.close(); res(m); } });
    ws.on('error', () => res(null));
  });
  const key = fs.readFileSync(path.join(dir, 'admin.key'), 'utf8');
  await new Promise(res => { const { WebSocket } = require('ws'); const ws = new WebSocket('ws://127.0.0.1:' + port); ws.on('open', () => ws.send(JSON.stringify({ t: 'admin-stop', key }))); ws.on('close', res); ws.on('error', res); });
  await new Promise(r => setTimeout(r, 800));
  const okWorld = world && world.day === 2 && world.meta && world.meta.edits && world.meta.edits['0,0'][1] === 3;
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
  app.whenReady().then(() => { if (process.argv.includes('--selftest')) return selfTest(); resumeServerAfterUpdate(); createLauncher(); });
  app.on('window-all-closed', () => app.quit());
}
