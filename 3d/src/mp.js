// ============================================================
//  PECKVENTURE 3D – Mehrspieler (Client-Seite)
//  Der Host schickt neuen Spielern die Welt, danach werden
//  Spielerpositionen, Blockänderungen, Tageszeit und Chat geteilt.
// ============================================================
/* global Snd, ARMORS, BEAKS, mixHex */
import { World } from './world.js';
import { G, toast } from './state.js';
import { buildWoodpecker } from './models.js';
import { playerVisual, deathChat } from './player.js';

export const MP_PORT = 24680;
const PROTO = 1;

export const MP = {
  ws: null, on: false, isHost: false, id: 0, peers: new Map(), chat: [], ips: [], port: MP_PORT,
  applying: false, outBlocks: [], pending: [], ready: false, handlers: {}, sendT: 0, last: '',

  connect(url, name, host) {
    return new Promise((resolve, reject) => {
      let ws;
      try { ws = new WebSocket(url); } catch (e) { reject(new Error('Ungültige Adresse')); return; }
      let settled = false;
      const fail = msg => { if (!settled) { settled = true; reject(new Error(msg)); } };
      const timer = setTimeout(() => { fail('Keine Antwort vom Host.'); try { ws.close(); } catch (e) {} }, 8000);
      ws.onopen = () => ws.send(JSON.stringify({ t: 'hello', proto: PROTO, name, host: !!host }));
      ws.onerror = () => fail('Verbindung fehlgeschlagen.');
      ws.onclose = () => {
        clearTimeout(timer);
        fail('Verbindung geschlossen.');
        if (this.ws === ws) this.closed();
      };
      ws.onmessage = ev => {
        let m; try { m = JSON.parse(ev.data); } catch (e) { return; }
        if (m.t === 'error') { clearTimeout(timer); fail(m.msg); return; }
        if (m.t === 'welcome' && !settled) {
          settled = true; clearTimeout(timer);
          this.ws = ws; this.on = true; this.isHost = !!m.host; this.dedicated = !!m.dedicated; this.server = m.server || ''; this.id = m.id; this.name = name;
          this.ready = this.isHost; this.peers.clear(); this.chat = []; this.pending = []; this.outBlocks = [];
          resolve(m);
          return;
        }
        this.receive(m);
      };
    });
  },
  send(o) { if (this.ws && this.ws.readyState === 1) this.ws.send(JSON.stringify(o)); },
  close() {
    const ws = this.ws; this.ws = null;
    if (ws) { try { ws.close(); } catch (e) {} }
    this.closed(true);
  },
  closed(quiet) {
    const was = this.on;
    this.on = false; this.ready = false;
    for (const p of this.peers.values()) this.removePeer(p);
    this.peers.clear();
    if (was && !quiet && this.handlers.lost) this.handlers.lost();
  },

  // ---------- Empfangen ----------
  receive(m) {
    if (m.t === 'world') { if (this.handlers.world) this.handlers.world(m); return; }
    if (m.t === 'need-world') { if (this.isHost && this.handlers.needWorld) this.handlers.needWorld(m); return; }
    if (m.t === 'hostgone') { toast(this.dedicated ? 'Der Server wurde beendet.' : 'Der Host hat die Welt geschlossen.', '#ff9c7a'); return; }
    // solange die Welt noch lädt: zwischenspeichern
    if (!this.ready) { this.pending.push(m); return; }
    this.apply(m);
  },
  flushPending() { const p = this.pending; this.pending = []; for (const m of p) this.apply(m); },
  apply(m) {
    switch (m.t) {
      case 'roster': for (const p of m.list) this.peer(p.id, p.name); break;
      case 'join': this.peer(m.id, m.name); this.say(null, m.name + ' ist der Welt beigetreten.', '#9ee07a'); Snd.play('bird'); break;
      case 'left': { const p = this.peers.get(m.id); if (p) { this.removePeer(p); this.peers.delete(m.id); } this.say(null, (m.name || 'Ein Specht') + ' hat die Welt verlassen.', '#ffb070'); break; }
      case 'p': {
        if (!Array.isArray(m.s)) break;
        const p = this.peer(m.from), now = performance.now();
        p.tgt = m.s; p.seen = now; if (!p.cur) p.cur = m.s.slice();
        // Verlauf für weiches Nachführen (wir zeigen Mitspieler ~120 ms in der Vergangenheit)
        (p.buf = p.buf || []).push([now, m.s]); if (p.buf.length > 12) p.buf.shift();
        break;
      }
      case 'died': { const p = this.peers.get(m.from); this.say(null, (p ? p.name : 'Ein Specht') + ' ' + String(m.msg || 'ist gestorben.').slice(0, 80), '#ff9c7a'); break; }
      case 'b': this.applyBlocks(m.l); break;
      case 'chat': { const p = this.peers.get(m.from); this.say(p ? p.name : '?', m.msg); Snd.play('ui'); break; }
      case 'time': if (!this.isHost) { G.time = m.time; G.day = m.day; if (this.handlers.weather) this.handlers.weather(m.rain); } break;
      case 'peck': { const p = this.peers.get(m.from); if (p) p.peckT = 6; break; }
      case 'an': case 'ahit': case 'aloot': case 'agone': case 'phurt': if (this.handlers[m.t]) this.handlers[m.t](m); break;
      case 'chest': { if (typeof m.k !== 'string') break; if (Array.isArray(m.inv)) World.chests[m.k] = m.inv; else delete World.chests[m.k]; break; }
    }
  },
  peer(id, name) {
    let p = this.peers.get(id);
    if (!p) { p = { id, name: name || 'Specht', cur: null, tgt: null, P: null, armor: -1, beak: -1, peckT: 0, seen: performance.now() }; this.peers.set(id, p); }
    if (name) p.name = name;
    return p;
  },
  removePeer(p) { if (p.P && p.P.model) { G.scene.remove(p.P.model.root); p.P.model.dispose(); } if (p.P && p.P.tongueMesh) G.scene.remove(p.P.tongueMesh); },

  // ---------- Blöcke ----------
  queueBlock(x, y, z, id) { if (this.on && !this.applying) this.outBlocks.push(x, y, z, id); },
  queueCells(cells, id) { if (!this.on) return; for (const c of cells) this.outBlocks.push(c[0], c[1], c[2], id); },
  applyBlocks(l) {
    const n = l.length / 4;
    this.applying = true;
    if (n <= 12) {
      for (let i = 0; i < l.length; i += 4) World.set(l[i], l[i + 1], l[i + 2], l[i + 3]);
    } else {
      // große Änderung (z. B. gefällter Baum): direkt schreiben, einmal neu beleuchten
      let x0 = 1e9, y0 = 1e9, z0 = 1e9, x1 = -1e9, y1 = -1e9, z1 = -1e9;
      for (let i = 0; i < l.length; i += 4) {
        const x = l[i], y = l[i + 1], z = l[i + 2];
        if (!World.inside(x, y, z)) continue;
        World.b[World.idx(x, y, z)] = l[i + 3];
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); z0 = Math.min(z0, z); z1 = Math.max(z1, z);
      }
      if (x1 >= x0) {
        const cx = (x0 + x1) >> 1, cz = (z0 + z1) >> 1;
        World.relight(cx, y0 + 6, cz);
        for (let y = y0 - 1; y <= y1 + 8; y += 8) for (let z = z0 - 8; z <= z1 + 8; z += 8) for (let x = x0 - 8; x <= x1 + 8; x += 8) World.markDirty(x, y, z);
        if (this.handlers.mapAround) this.handlers.mapAround(cx, cz);
      }
    }
    this.applying = false;
  },

  // ---------- Chat ----------
  say(name, msg, col) { this.chat.push({ name, msg: String(msg).slice(0, 120), col, t: performance.now() }); if (this.chat.length > 40) this.chat.shift(); },
  sendChat(msg) { msg = msg.trim(); if (!msg) return; this.send({ t: 'chat', msg }); this.say(this.name, msg, '#ffe08a'); },

  // ---------- jedes Bild ----------
  tick(P, dt) {
    if (!this.on) return;
    // eigene Position ~15x pro Sekunde
    if (++this.sendT >= 4 && this.ready) {
      this.sendT = 0;
      const f = (P.cling ? 1 : 0) | (P.onGround ? 2 : 0) | (P.swim ? 4 : 0) | (P.gliding ? 8 : 0) | (P.dead ? 16 : 0) | (P.flapT > 0 ? 64 : 0);
      const s = [+P.x.toFixed(2), +P.y.toFixed(2), +P.z.toFixed(2), +P.yaw.toFixed(2), f, +P.vy.toFixed(1), P.armor, P.beak, Math.max(0, Math.round(P.hp)), Math.round(P.maxhp || 100)];
      const key = s.join(',');
      if (key !== this.last || (this.idle = (this.idle || 0) + 1) > 15) { this.last = key; this.idle = 0; this.send({ t: 'p', s }); }
    }
    if (P.dead && !this.wasDead) this.send({ t: 'died', msg: deathChat(P.lastCause) });
    this.wasDead = P.dead;
    if (P.peckT > 0 && !this.pk) this.send({ t: 'peck' });
    this.pk = P.peckT > 0;
    if (this.outBlocks.length) { this.send({ t: 'b', l: this.outBlocks }); this.outBlocks = []; }
    if (this.isHost && G.frame % 120 === 0 && this.handlers.timeMsg) this.send(this.handlers.timeMsg());
    // Mitspieler bewegen und zeichnen
    for (const p of this.peers.values()) {
      if (!p.tgt) continue;
      if (!p.P) p.P = { x: p.tgt[0], y: p.tgt[1], z: p.tgt[2], vx: 0, vy: 0, vz: 0, yaw: p.tgt[3], hopT: 0, flapT: 0, peckT: 0, iframes: 0 };
      const R = p.P, s = p.tgt;
      if (p.armor !== s[6] || p.beak !== s[7] || !R.model) {
        if (R.model) { G.scene.remove(R.model.root); R.model.dispose(); }
        p.armor = s[6]; p.beak = s[7];
        const ar = ARMORS[p.armor] || ARMORS[0], bk = BEAKS[p.beak] || BEAKS[0];
        R.model = buildWoodpecker(p.armor ? mixHex('#1c1a22', ar.col, 0.5) : null, bk.col);
        G.scene.add(R.model.root);
      }
      const ox = R.x, oz = R.z;
      // Zwischen zwei empfangenen Ständen einblenden (unabhängig von der Bildrate)
      let tx = s[0], ty = s[1], tz = s[2], tyaw = s[3];
      const b = p.buf, rt = performance.now() - 120;
      if (b && b.length > 1) {
        let i = b.length - 1; while (i > 0 && b[i - 1][0] > rt) i--;
        if (i > 0 && b[i][0] >= rt) {
          const [t0, a] = b[i - 1], [t1, c] = b[i], u = Math.min(1, Math.max(0, (rt - t0) / Math.max(1, t1 - t0)));
          tx = a[0] + (c[0] - a[0]) * u; ty = a[1] + (c[1] - a[1]) * u; tz = a[2] + (c[2] - a[2]) * u;
          let dy = c[3] - a[3]; dy -= Math.round(dy / (Math.PI * 2)) * Math.PI * 2; tyaw = a[3] + dy * u;
        }
      }
      const d = Math.hypot(tx - R.x, ty - R.y, tz - R.z);
      const k = d > 8 ? 1 : 1 - Math.pow(0.0005, dt);
      R.x += (tx - R.x) * k; R.y += (ty - R.y) * k; R.z += (tz - R.z) * k;
      R.vx = (R.x - ox) / dt; R.vz = (R.z - oz) / dt; R.vy = s[5];
      let dyaw = tyaw - R.yaw; dyaw -= Math.round(dyaw / (Math.PI * 2)) * Math.PI * 2;
      R.yaw += dyaw * Math.min(1, k * 1.5);
      R.hp = s[8]; R.maxhp = s[9];
      R.cling = s[4] & 1 ? {} : null; R.onGround = !!(s[4] & 2); R.swim = !!(s[4] & 4); R.gliding = !!(s[4] & 8); R.dead = !!(s[4] & 16);
      R.flapT = s[4] & 64 ? (R.flapT > 1 ? R.flapT - 1 : 14) : 0;
      if (R.onGround && Math.hypot(R.vx, R.vz) > 0.5) R.hopT++; else R.hopT = 0;
      R.peckT = p.peckT > 0 ? p.peckT-- : 0;
      playerVisual(R, dt, true);
      // verschwundene Verbindungen ausblenden
      R.model.root.visible = R.model.root.visible && performance.now() - p.seen < 6000;
    }
  },
};

// ---------- Offene Welten im Netzwerk suchen ----------
// Fragt jede Adresse im eigenen Subnetz kurz an (Port 24680) und meldet Hosts, die antworten.
function probe(host, port, ms) {
  return new Promise(res => {
    let ws = null, done = false;
    const fin = v => { if (done) return; done = true; clearTimeout(t); if (ws) { ws.onopen = ws.onmessage = ws.onerror = ws.onclose = null; try { ws.close(); } catch (e) {} } res(v); };
    const t = setTimeout(() => fin(null), ms);
    try { ws = new WebSocket('ws://' + host + ':' + port); } catch (e) { fin(null); return; }
    ws.onopen = () => { try { ws.send(JSON.stringify({ t: 'ping' })); } catch (e) { fin(null); } };
    ws.onmessage = ev => { let m = null; try { m = JSON.parse(ev.data); } catch (e) {} fin(m && m.t === 'pong' ? { host, name: m.name || '', players: m.players || 0, max: m.max || 8, open: !!m.open, proto: m.proto, dedicated: !!m.dedicated } : null); };
    ws.onerror = ws.onclose = () => fin(null);
  });
}
export function subnetsFrom(ips) {
  const nets = [];
  for (const ip of ips || []) { const m = /^(\d+\.\d+\.\d+)\.\d+$/.exec(ip); if (m && m[1] !== '127.0.0' && !nets.includes(m[1])) nets.push(m[1]); }
  return nets;
}
export const LanScan = {
  busy: false, found: [], progress: 0, run: 0,
  async start(ips, port = MP_PORT) {
    const run = ++this.run;
    this.busy = true; this.found = []; this.progress = 0;
    let nets = subnetsFrom(ips);
    // eigene IP unbekannt (Browser): die üblichen Heimnetze probieren
    if (!nets.length) nets = ['192.168.178', '192.168.0', '192.168.1', '192.168.2'];
    nets = nets.slice(0, 4);
    const own = new Set(ips || []);
    const list = [];
    for (const n of nets) for (let i = 1; i < 255; i++) list.push(n + '.' + i);
    // eigener Rechner zuerst (Host auf demselben Gerät)
    list.unshift('127.0.0.1');
    let next = 0, finished = 0;
    const worker = async () => {
      while (next < list.length && run === this.run) {
        const h = list[next++];
        const r = await probe(h, port, h === '127.0.0.1' ? 800 : 1600);
        finished++; this.progress = finished / list.length;
        if (r && run === this.run && r.open) {
          // dieselbe Welt nicht doppelt zeigen (127.0.0.1 und die eigene LAN-IP)
          if (own.has(h) && this.found.some(f => f.host === '127.0.0.1')) continue;
          if (h === '127.0.0.1') r.local = true;
          this.found.push(r);
        }
      }
    };
    await Promise.all(Array.from({ length: 48 }, worker));
    if (run === this.run) { this.busy = false; this.progress = 1; }
  },
  stop() { this.run++; this.busy = false; },
};
