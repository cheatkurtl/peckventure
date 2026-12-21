// ============================================================
//  Peckventure – Mehrspieler-Server (läuft beim Host im Desktop-Prozess)
//  Der Host-Spieler hält die Welt; der Server verteilt nur Nachrichten.
//  Auch einzeln startbar: node mpserver.js [port]
// ============================================================
const { WebSocketServer } = require('ws');
const os = require('os');

const MAX_PLAYERS = 8;
const PROTO = 2;
let wss = null, port = 0;

function lanIPs() {
  const out = [];
  for (const list of Object.values(os.networkInterfaces())) {
    for (const a of list || []) if (a.family === 'IPv4' && !a.internal) out.push(a.address);
  }
  return out;
}

function start(p) {
  return new Promise((resolve, reject) => {
    if (wss) return resolve({ port, ips: lanIPs() });
    const server = new WebSocketServer({ port: p, host: '0.0.0.0', maxPayload: 64 * 1024 * 1024, perMessageDeflate: { threshold: 4096 } });
    let host = null, nextId = 1;
    const clients = new Set();
    const sendTo = (ws, o) => { if (ws.readyState === 1) ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
    const broadcast = (from, o) => { const s = typeof o === 'string' ? o : JSON.stringify(o); for (const c of clients) if (c !== from && c.ready) sendTo(c, s); };

    server.on('connection', ws => {
      ws.id = nextId++; ws.ready = false; ws.name = 'Specht';
      ws.on('message', raw => {
        let m; try { m = JSON.parse(raw.toString()); } catch (e) { return; }
        // Suche im Netzwerk: kurz antworten, wer hier spielt
        if (m.t === 'ping') { sendTo(ws, { t: 'pong', proto: PROTO, name: host ? host.name : '', open: !!host, players: clients.size, max: MAX_PLAYERS }); ws.close(); return; }
        if (m.t === 'hello') {
          if (m.proto !== PROTO) { sendTo(ws, { t: 'error', msg: 'Andere Spielversion - bitte beide auf die neueste Version aktualisieren.' }); ws.close(); return; }
          if (clients.size >= MAX_PLAYERS) { sendTo(ws, { t: 'error', msg: 'Die Welt ist voll (' + MAX_PLAYERS + ' Spieler).' }); ws.close(); return; }
          ws.name = String(m.name || 'Specht').slice(0, 16);
          clients.add(ws);
          if (m.host && !host) {
            host = ws; ws.ready = true;
            sendTo(ws, { t: 'welcome', id: ws.id, host: true });
          } else if (!host) {
            sendTo(ws, { t: 'error', msg: 'Hier ist noch keine Welt geöffnet.' }); ws.close();
          } else {
            sendTo(ws, { t: 'welcome', id: ws.id, host: false });
            sendTo(host, { t: 'need-world', id: ws.id, name: ws.name });
          }
          return;
        }
        if (!clients.has(ws)) return;
        if (m.t === 'world' && ws === host) {
          // Weltdaten nur an den neuen Spieler, danach gehört er dazu
          const target = [...clients].find(c => c.id === m.to);
          if (!target) return;
          delete m.to;
          sendTo(target, m);
          target.ready = true;
          // Liste der Mitspieler an den Neuen, Ankündigung an alle anderen
          sendTo(target, { t: 'roster', list: [...clients].filter(c => c !== target && c.ready).map(c => ({ id: c.id, name: c.name })) });
          broadcast(target, { t: 'join', id: target.id, name: target.name });
          return;
        }
        m.from = ws.id;
        broadcast(ws, m);
      });
      ws.on('close', () => {
        if (!clients.has(ws)) return;
        clients.delete(ws);
        if (ws === host) {
          host = null;
          for (const c of clients) { sendTo(c, { t: 'hostgone' }); c.close(); }
          clients.clear();
        } else broadcast(ws, { t: 'left', id: ws.id, name: ws.name });
      });
      ws.on('error', () => {});
    });
    server.once('listening', () => { wss = server; port = p; resolve({ port, ips: lanIPs() }); });
    server.once('error', e => { reject(e); });
  });
}

function stop() {
  if (!wss) return;
  for (const c of wss.clients) { try { c.close(); } catch (e) {} }
  wss.close(); wss = null;
}

module.exports = { start, stop, lanIPs };

if (require.main === module) {
  const p = parseInt(process.argv[2], 10) || 24680;
  start(p).then(i => console.log('Peckventure-Server läuft auf Port ' + i.port + ' · ' + i.ips.join(', ')), e => { console.error(e.message); process.exit(1); });
}
