// ============================================================
//  PECKVENTURE 3D – Tiere im Mehrspieler
//  Jeder Spieler führt die Tiere, die bei ihm erschienen sind, und
//  schickt ihre Positionen an die anderen. Die anderen zeigen sie nur.
//  Pickt jemand ein fremdes Tier, geht der Treffer an den Besitzer;
//  stirbt es, bekommt der Picker die Beute.
// ============================================================
import { MP } from './mp.js';
import { G } from './state.js';
import { Net, spawnEnemy, removeEnemy, hurtEnemy, spawnDrop, ETYPES } from './enemies.js';

const TYPES = Object.keys(ETYPES).filter(k => ETYPES[k].passive);
let seq = 1, sendT = 0;
const findNet = (id, remote) => G.enemies.find(e => e.netId === id && !!e.remote === remote);

export const AnimalSync = {
  init() {
    Net.hit = (e, dmg, src, light) => { if (MP.on) MP.send({ t: 'ahit', id: e.netId, dmg, light: !!light, x: src ? src.x : e.x, z: src ? src.z : e.z }); };
    Net.loot = (e, l) => { if (MP.on && l.length) MP.send({ t: 'aloot', to: e.killer, l, x: +e.x.toFixed(2), y: +(e.y + 0.3).toFixed(2), z: +e.z.toFixed(2) }); };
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
    };
    H.agone = m => { const e = findNet(m.id, true); if (e) removeEnemy(e); };
  },
  tick() {
    if (!MP.on || !MP.ready) return;
    const own = G.enemies.filter(e => e.passive && !e.remote);
    for (const e of own) if (!e.netId) e.netId = MP.id * 1e6 + (seq++);
    if (++sendT < 4) return;
    sendT = 0;
    if (!own.length) return;
    const l = [];
    for (const e of own) l.push(e.netId, TYPES.indexOf(e.type), +e.x.toFixed(2), +e.y.toFixed(2), +e.z.toFixed(2), +e.yaw.toFixed(2), e.curl ? 1 : 0);
    MP.send({ t: 'an', l });
  },
};
