// ============================================================
//  PECKVENTURE 3D – Tiere und Gegner im Mehrspieler
//  Jeder Spieler führt die Kreaturen, die bei ihm erschienen sind, und
//  schickt ihre Positionen an die anderen. Die anderen zeigen sie nur.
//  Gegner greifen den nächsten Specht an - auch Mitspieler; der Treffer
//  wird an diesen geschickt. Pickt jemand eine fremde Kreatur, geht der
//  Treffer an den Besitzer; stirbt sie, bekommt der Picker Beute und Zählung.
// ============================================================
import { MP } from './mp.js';
import { G } from './state.js';
import { Net, spawnEnemy, removeEnemy, hurtEnemy, spawnDrop, ETYPES, creditKill } from './enemies.js';
import { hurtPlayer } from './player.js';
import { stat } from './state.js';

const TYPES = Object.keys(ETYPES);
let seq = 1, sendT = 0;
const findNet = (id, remote) => G.enemies.find(e => e.netId === id && !!e.remote === remote);

export const AnimalSync = {
  init() {
    Net.hit = (e, dmg, src, light) => { if (MP.on) MP.send({ t: 'ahit', id: e.netId, dmg, light: !!light, x: src ? src.x : e.x, z: src ? src.z : e.z }); };
    Net.loot = (e, l) => { if (MP.on) MP.send({ t: 'aloot', to: e.killer, k: e.type, el: e.elite ? 1 : 0, l, x: +e.x.toFixed(2), y: +(e.y + 0.3).toFixed(2), z: +e.z.toFixed(2) }); };
    Net.targets = () => { const a = []; if (MP.on) for (const p of MP.peers.values()) if (p.P && p.P.model && p.P.model.root.visible) { p.P.peerId = p.id; a.push(p.P); } return a; };
    Net.hurtPeer = (T, e) => { MP.send({ t: 'phurt', to: T.peerId, dmg: e.dmg, x: +e.x.toFixed(2), z: +e.z.toFixed(2), n: e.n }); };
    Net.gone = e => { if (MP.on) MP.send({ t: 'agone', id: e.netId }); };
    const H = MP.handlers;
    H.an = m => {
      const l = m.l, now = performance.now();
      if (!Array.isArray(l)) return;
      for (let i = 0; i + 6 < l.length; i += 7) {
        const id = l[i], type = TYPES[l[i + 1]];
        if (!type) continue;
        let e = findNet(id, true);
        if (!e) {
          if (findNet(id, false)) continue;
          spawnEnemy(type, l[i + 2], l[i + 3], l[i + 4]);
          e = G.enemies[G.enemies.length - 1];
          e.remote = true; e.netId = id; e.owner = m.from;
        }
        e.net = [l[i + 2], l[i + 3], l[i + 4], l[i + 5], l[i + 6]]; e.netSeen = now;
      }
    };
    H.ahit = m => {
      const e = findNet(m.id, false);
      if (!e) return;
      e.killer = m.from;
      hurtEnemy(e, Math.min(200, +m.dmg || 0), { x: +m.x, z: +m.z }, m.light);
      e.killer = null;
    };
    H.aloot = m => {
      if (m.to !== MP.id || !Array.isArray(m.l)) return;
      for (const [id, n] of m.l) if (typeof id === 'string' && n > 0 && n < 100) spawnDrop(id, n, +m.x, +m.y, +m.z);
      const d = ETYPES[m.k];
      if (d && d.passive) stat('animal_' + m.k);
      else if (d) { G.kills++; creditKill(m.k, !!m.el); stat('kill_' + m.k); if (m.k === 'goldbeetle') stat('gold'); }
    };
    H.phurt = m => {
      if (m.to !== MP.id || !G.P) return;
      hurtPlayer(G.P, Math.min(60, +m.dmg || 0), { x: +m.x, z: +m.z }, { kind: 'enemy', name: String(m.n || 'einem Gegner').slice(0, 30) });
    };
    H.agone = m => { const e = findNet(m.id, true); if (e) removeEnemy(e); };
  },
  tick() {
    if (!MP.on || !MP.ready) return;
    const own = G.enemies.filter(e => !e.remote && !e.minion);
    for (const e of own) if (!e.netId) e.netId = MP.id * 1e6 + (seq++);
    if (++sendT < 4) return;
    sendT = 0;
    if (!own.length) return;
    const l = [];
    for (const e of own) l.push(e.netId, TYPES.indexOf(e.type), +e.x.toFixed(2), +e.y.toFixed(2), +e.z.toFixed(2), +e.yaw.toFixed(2), (e.curl ? 1 : 0) | (e.dive > 0 ? 2 : 0) | (e.elite ? 4 : 0));
    MP.send({ t: 'an', l });
  },
};
