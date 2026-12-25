// ============================================================
//  PECKVENTURE 3D – Spielzustand, Inventar, Meldungen, Partikel
// ============================================================
/* global IT */
import * as THREE from 'three';
import { World } from './world.js';

export const G = {
  P: null, enemies: [], drops: [], projs: [], boss: null, npc: null,
  time: 0.3, day: 1, frame: 0, playTime: 0, kills: 0,
  bosses: { queen: 0, owl: 0, worm: 0, hawk: 0 }, stats: {}, quest: 0, questFlash: 0,
  toasts: [], texts: [], title: null, won: false, winShown: false, winAck: false,
  shake: 0, sleepT: 0, flash: 0, scene: null, hitStop: 0, trial: null, camYaw: 0,
};

export function newInv() { return new Array(40).fill(null); }
export function addItem(inv, id, n) {
  for (const s of inv) if (s && s.id === id && s.n < 999) { const k = Math.min(n, 999 - s.n); s.n += k; n -= k; if (!n) return 0; }
  for (let i = 0; i < inv.length; i++) if (!inv[i]) { const k = Math.min(n, 999); inv[i] = { id, n: k }; n -= k; if (!n) return 0; }
  return n;
}
export function canAdd(inv, id) { return inv.some(s => !s || (s.id === id && s.n < 999)); }
export function countItem(inv, id) { let c = 0; for (const s of inv) if (s && s.id === id) c += s.n; return c; }
export function removeItem(inv, id, n) {
  for (let i = inv.length - 1; i >= 0 && n > 0; i--) { const s = inv[i]; if (s && s.id === id) { const k = Math.min(n, s.n); s.n -= k; n -= k; if (!s.n) inv[i] = null; } }
}
export function stat(k, n) { G.stats[k] = (G.stats[k] || 0) + (n == null ? 1 : n); }
export function statMax(k, v) { if (!(G.stats[k] >= v)) G.stats[k] = v; }

export function toast(s, col) { G.toasts.unshift({ s, col: col || '#f3e3c3', t: 240 }); if (G.toasts.length > 5) G.toasts.length = 5; }
export function titleCard(s, sub, col) { G.title = { s, sub, col: col || '#ffe08a', t: 260 }; }
export function floatText(x, y, z, s, col, big) { G.texts.push({ x, y, z, s: String(s), col: col || '#fff', life: 60, big: !!big, vy: 0.9 + Math.random() * 0.3 }); }
export function shake(v) { G.shake = Math.max(G.shake, v); }

// ---------- Partikel (instanzierte Würfelchen) ----------
const MAXP = 1600;
export const Parts = {
  mesh: null, list: [], dummy: new THREE.Object3D(), col: new THREE.Color(),
  init(scene) {
    const mat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, MAXP);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.setColorAt(0, new THREE.Color(1, 1, 1));
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    scene.add(this.mesh);
    this.list = [];
  },
  add(x, y, z, vx, vy, vz, col, size, life, o) {
    if (this.list.length >= MAXP) this.list.shift();
    this.list.push(Object.assign({ x, y, z, vx, vy, vz, col: new THREE.Color(col), size, life, max: life, grav: 9, glow: false, drag: 0.98, spin: Math.random() * 6 }, o));
  },
  burst(x, y, z, col, n, sp, o) {
    for (let i = 0; i < n; i++) this.add(x, y, z, (Math.random() - 0.5) * sp, Math.random() * sp * 0.8 + 0.5, (Math.random() - 0.5) * sp, col, 0.05 + Math.random() * 0.05, 30 + Math.random() * 30, o);
  },
  update(dt) {
    const L = this.list;
    for (const p of L) {
      p.vy -= p.grav * dt; p.vx *= p.drag; p.vz *= p.drag; p.vy *= p.drag;
      const nx = p.x + p.vx * dt, ny = p.y + p.vy * dt, nz = p.z + p.vz * dt;
      if (p.grav > 0 && World.solidAt(Math.floor(nx), Math.floor(ny), Math.floor(nz))) { p.vy *= -0.3; p.vx *= 0.6; p.vz *= 0.6; } else { p.x = nx; p.y = ny; p.z = nz; }
      p.life--; p.spin += dt * 4;
    }
    this.list = L.filter(p => p.life > 0);
    const m = this.mesh, d = this.dummy;
    let i = 0;
    for (const p of this.list) {
      const f = Math.min(1, p.life / 12);
      d.position.set(p.x, p.y, p.z); d.rotation.set(p.spin, p.spin * 0.7, 0); d.scale.setScalar(p.size * f);
      d.updateMatrix(); m.setMatrixAt(i, d.matrix);
      const li = World.light(Math.floor(p.x), Math.floor(p.y), Math.floor(p.z));
      const lf = p.glow ? 2.5 : Math.max(0.15, Math.max((li >> 4) / 15, (li & 15) / 15));
      this.col.copy(p.col).multiplyScalar(lf); m.setColorAt(i, this.col);
      i++;
    }
    m.count = i;
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  },
};

export function itemName(id) { return IT[id] ? IT[id].n : id; }
