// ============================================================
//  Peckventure – Dauerserver
//  Hält die Welt selbst (kein Host-Spieler nötig), speichert sie regelmäßig
//  und läuft weiter, auch wenn das Spiel geschlossen wird.
//  Start:  node dedicated.js <ordner> [port]
//  Der Ordner enthält world.json (vom Spiel über "Server erstellen" angelegt).
// ============================================================
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { WebSocketServer } = require('ws');
const { lanIPs } = require('./mpserver.js');

const PROTO = 2, MAX_PLAYERS = 12;
const WX = 384, WY = 96, WZ = 384, N = WX * WY * WZ;
const DAY_SECONDS = 720;                       // wie im Spiel: ein Tag dauert 12 Minuten

// ---------- Welt: gleiche Lauflängen-Kodierung wie World.serialize() im Spiel ----------
function decodeWorld(b64) {
  const s = Buffer.from(b64, 'base64'), b = new Uint8Array(N);
  let p = 0;
  for (let k = 0; k + 2 < s.length; k += 3) { const n = s[k + 1] | (s[k + 2] << 8); b.fill(s[k], p, p + n); p += n; }
  if (p !== N) throw new Error('Weltdaten unvollständig');
  return b;
}
function encodeWorld(b) {
  const out = Buffer.allocUnsafe(N * 3); let o = 0, i = 0;
  while (i < b.length) {
    const v = b[i]; let n = 1;
    while (i + n < b.length && b[i + n] === v && n < 65535) n++;
    out[o++] = v; out[o++] = n & 255; out[o++] = n >> 8; i += n;
  }
  return out.subarray(0, o).toString('base64');
}

function run(dir, port, log = console.log) {
  const file = path.join(dir, 'world.json'), statusFile = path.join(dir, 'status.json'), keyFile = path.join(dir, 'admin.key');
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  // Welt = Samen (+ alte Insel als Grundlage) + Änderungen je Chunk; die Grundlage bleibt unverändert
  const base = typeof data.world === 'string' ? data.world : '';
  const name = String(data.name || 'Peckventure-Server').slice(0, 24);
  const meta = data.meta || {};
  let time = typeof data.time === 'number' ? data.time : 0.3, day = data.day || 1, rain = data.rain || 0;
  const players = data.players || {};
  let dirty = false;
  const edits = new Map();
  for (const k in meta.edits || {}) { const a = meta.edits[k], m = new Map(); for (let i = 0; i + 1 < a.length; i += 2) m.set(a[i], a[i + 1]); edits.set(k, m); }
  meta.inf = 2;
  const adminKey = crypto.randomBytes(16).toString('hex');
  fs.writeFileSync(keyFile, adminKey);

  let metaCache = null;
  const metaNow = () => {
    if (!metaCache) {
      const o = {};
      for (const [k, m] of edits) { const a = []; for (const [i, id] of m) a.push(i, id); o[k] = a; }
      meta.edits = o; metaCache = meta;
    }
    return metaCache;
  };
  const worldString = () => base;
  function save() {
    const out = { v: 2, name, world: worldString(), meta: metaNow(), time, day, rain, players, saved: Date.now() };
    const tmp = file + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(out));
    fs.renameSync(tmp, file);
    dirty = false;
  }

  const wss = new WebSocketServer({ port, host: '0.0.0.0', maxPayload: 64 * 1024 * 1024, perMessageDeflate: { threshold: 4096 } });
  const clients = new Set();
  let nextId = 1;
  const sendTo = (ws, o) => { if (ws.readyState === 1) ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
  const broadcast = (from, o) => { const s = typeof o === 'string' ? o : JSON.stringify(o); for (const c of clients) if (c !== from && c.ready) sendTo(c, s); };

  wss.on('connection', ws => {
    ws.id = nextId++; ws.ready = false; ws.name = 'Specht';
    ws.on('message', raw => {
      let m; try { m = JSON.parse(raw.toString()); } catch (e) { return; }
      if (m.t === 'ping') { sendTo(ws, { t: 'pong', proto: PROTO, name, open: true, dedicated: true, players: clients.size, max: MAX_PLAYERS }); ws.close(); return; }
      if (m.t === 'admin-stop') { if (m.key === adminKey) { sendTo(ws, { t: 'bye' }); shutdown(); } return; }
      if (m.t === 'hello') {
        if (clients.has(ws)) return;
        if (m.proto !== PROTO) { sendTo(ws, { t: 'error', msg: 'Andere Spielversion - bitte beide auf die neueste Version aktualisieren.' }); ws.close(); return; }
        if (clients.size >= MAX_PLAYERS) { sendTo(ws, { t: 'error', msg: 'Der Server ist voll (' + MAX_PLAYERS + ' Spieler).' }); ws.close(); return; }
        ws.name = String(m.name || 'Specht').slice(0, 16);
        clients.add(ws);
        sendTo(ws, { t: 'welcome', id: ws.id, host: false, dedicated: true, server: name });
        sendTo(ws, { t: 'world', world: worldString(), meta: metaNow(), time, day, rain, player: players[ws.name.toLowerCase()] || null, server: name });
        ws.ready = true;
        sendTo(ws, { t: 'roster', list: [...clients].filter(c => c !== ws && c.ready).map(c => ({ id: c.id, name: c.name })) });
        broadcast(ws, { t: 'join', id: ws.id, name: ws.name });
        log(ws.name + ' ist beigetreten (' + clients.size + ' Spieler)');
        return;
      }
      if (!clients.has(ws)) return;
      // Spielerfortschritt (Rucksack, Ausrüstung, Bosse) für den nächsten Besuch merken
      if (m.t === 'psave') { if (m.d && typeof m.d === 'object') { players[ws.name.toLowerCase()] = m.d; dirty = true; } return; }
      if (m.t === 'b' && Array.isArray(m.l)) {
        const l = m.l;
        for (let i = 0; i + 3 < l.length; i += 4) {
          const x = l[i] | 0, y = l[i + 1] | 0, z = l[i + 2] | 0, id = l[i + 3] | 0;
          if (y >= 0 && y < WY && id >= 0 && id < 256 && Math.abs(x) < 3e7 && Math.abs(z) < 3e7) {
            const k = (x >> 4) + ',' + (z >> 4);
            let em = edits.get(k); if (!em) { em = new Map(); edits.set(k, em); }
            em.set(((z & 15) * 16 + (x & 15)) * WY + y, id);
          }
        }
        metaCache = null; dirty = true;
      }
      if (m.t === 'chest' && typeof m.k === 'string' && m.k.length < 40) {
        meta.chests = meta.chests || {};
        if (Array.isArray(m.inv) && m.inv.length <= 27) meta.chests[m.k] = m.inv; else delete meta.chests[m.k];
        dirty = true;
      }
      if (m.t === 'time' || m.t === 'world' || m.t === 'need-world') return;   // nur der Server bestimmt Zeit und Welt
      m.from = ws.id;
      broadcast(ws, m);
    });
    ws.on('close', () => {
      if (!clients.has(ws)) return;
      clients.delete(ws);
      broadcast(ws, { t: 'left', id: ws.id, name: ws.name });
      log(ws.name + ' hat den Server verlassen (' + clients.size + ' Spieler)');
    });
    ws.on('error', () => {});
  });

  // Tageszeit und Wetter laufen auf dem Server weiter
  let tick = 0;
  const timer = setInterval(() => {
    time += 1 / DAY_SECONDS;
    if (time >= 1) { time -= 1; day++; dirty = true; }
    if (++tick % 60 === 0 && Math.random() < 0.18) rain = rain ? 0 : 1;
    if (tick % 2 === 0) broadcast(null, { t: 'time', time, day, rain });
    if (tick % 60 === 0 && dirty) { try { save(); } catch (e) { log('Speichern fehlgeschlagen: ' + e.message); } }
  }, 1000);

  let stopped = false;
  function shutdown() {
    if (stopped) return; stopped = true;
    clearInterval(timer);
    try { save(); } catch (e) { log('Speichern fehlgeschlagen: ' + e.message); }
    for (const c of clients) { try { sendTo(c, { t: 'hostgone' }); c.close(); } catch (e) {} }
    try { fs.unlinkSync(statusFile); } catch (e) {}
    try { fs.unlinkSync(keyFile); } catch (e) {}
    wss.close();
    setTimeout(() => process.exit(0), 300);
  }
  process.on('SIGINT', shutdown); process.on('SIGTERM', shutdown);

  wss.once('listening', () => {
    fs.writeFileSync(statusFile, JSON.stringify({ pid: process.pid, port, name, started: Date.now() }));
    log('Peckventure-Server "' + name + '" läuft auf Port ' + port + ' · ' + lanIPs().join(', '));
  });
  wss.once('error', e => { log('Server-Fehler: ' + e.message); try { fs.unlinkSync(statusFile); } catch (er) {} process.exit(1); });
  return { shutdown };
}

module.exports = { run, decodeWorld, encodeWorld };

if (require.main === module) {
  const dir = process.argv[2] || path.join(process.cwd(), 'peckventure-server');
  const port = parseInt(process.argv[3], 10) || 24680;
  const logFile = path.join(dir, 'server.log');
  const log = msg => { const line = new Date().toISOString().slice(0, 19).replace('T', ' ') + '  ' + msg; try { console.log(line); } catch (e) {} try { fs.appendFileSync(logFile, line + '\n'); } catch (e) {} };
  try { run(dir, port, log); } catch (e) { log('Start fehlgeschlagen: ' + e.message); process.exit(1); }
}
