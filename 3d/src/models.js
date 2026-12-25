// ============================================================
//  PECKVENTURE 3D – Figuren aus Blöcken (Specht, Gegner, Bosse, Kuno)
// ============================================================
import * as THREE from 'three';
import { World } from './world.js';
import { SOLID, RT } from './blocks.js';

// Sonnenrichtung und Schattenstärke (setzt der Renderer)
export const SunInfo = { x: 0, y: 1, z: 0, on: 0 };

const GEO = new THREE.BoxGeometry(1, 1, 1);

export class Model {
  constructor() { this.root = new THREE.Group(); this.mats = []; this.p = {}; this.light = 1; }
  mat(col, emissive) {
    const m = new THREE.MeshLambertMaterial({ color: col });
    m.userData.base = new THREE.Color(col);
    if (emissive) { m.emissive = new THREE.Color(col); m.userData.glow = true; }
    this.mats.push(m);
    return m;
  }
  // Box mit Mittelpunkt (x,y,z) relativ zum Elternteil
  box(parent, w, h, d, col, x, y, z, name, emissive) {
    const m = new THREE.Mesh(GEO, typeof col === 'object' ? col : this.mat(col, emissive));
    m.scale.set(w, h, d); m.position.set(x, y, z);
    m.castShadow = false;
    (parent || this.root).add(m);
    if (name) this.p[name] = m;
    return m;
  }
  pivot(parent, x, y, z, name) { const g = new THREE.Group(); g.position.set(x, y, z); (parent || this.root).add(g); if (name) this.p[name] = g; return g; }
  // Licht der Umgebung übernehmen (Himmels- + Blocklicht an der Position)
  shade(x, y, z, flash) {
    const li = World.light(Math.floor(x), Math.floor(y), Math.floor(z));
    let sky = Math.pow((li >> 4) / 15, 1.5);
    const blk = Math.pow((li & 15) / 15, 1.4);
    // Schatten: alle paar Bilder ein Strahl Richtung Sonne
    if (SunInfo.on > 0.01 && sky > 0.3) {
      if (!(this._st = (this._st || 0) + 1) || this._st % 6 === 1 || this._sun === undefined) {
        const h = World.raycast(x, y + 0.05, z, SunInfo.x, SunInfo.y, SunInfo.z, 40, id => id !== 0 && id !== 28 && (SOLID[id] || RT[id] === 2));
        this._sunT = h ? 0 : 1;
      }
      this._sun = this._sun === undefined ? this._sunT : this._sun + (this._sunT - this._sun) * 0.15;
      sky *= 1 - SunInfo.on * 0.35 * (1 - this._sun);
    }
    const f = Math.max(0.16, Math.pow(sky, 0.75) * 1.05);
    for (const m of this.mats) {
      if (m.userData.glow) continue;
      m.color.copy(m.userData.base).multiplyScalar(f);
      m.emissive.copy(m.userData.base).multiplyScalar(blk * 0.75 + (flash || 0));
      m.emissive.r *= 1.3; m.emissive.b *= 0.7;
    }
  }
  setFlash(v) { for (const m of this.mats) if (!m.userData.glow) { m.emissive.setRGB(v, v * 0.3, v * 0.3); } }
  dispose() { for (const m of this.mats) m.dispose(); }
}

// ---------- Buntspecht ----------
export function buildWoodpecker(armorCol, beakCol) {
  const M = new Model();
  const K = armorCol || '#1c1a22', W = '#f4f1e8', RD = '#d33a2c';
  const black = M.mat(K), white = M.mat(W), red = M.mat(RD), grey = M.mat('#6b6b70');
  const beakM = M.mat(beakCol || '#5a5560');
  // Körper-Pivot (bei Hüfte), damit Neigen beim Klettern leicht ist
  const body = M.pivot(null, 0, 0.18, 0, 'body');
  M.box(body, 0.26, 0.26, 0.44, black, 0, 0.1, 0);
  M.box(body, 0.22, 0.16, 0.34, M.mat('#e9dcc0'), 0, 0.02, 0.04);           // Bauch
  M.box(body, 0.1, 0.08, 0.1, red, 0, -0.01, -0.2);                         // rote Unterschwanzdecken
  M.box(body, 0.27, 0.07, 0.16, white, 0, 0.2, 0.05);                       // weiße Schulterflecken
  // Kopf
  const head = M.pivot(body, 0, 0.26, 0.2, 'head');
  M.box(head, 0.22, 0.2, 0.22, black, 0, 0.04, 0.02);
  M.box(head, 0.23, 0.1, 0.14, white, 0, 0.0, 0.05);                        // Wangen
  M.box(head, 0.24, 0.035, 0.18, black, 0, -0.04, 0.03);                    // Bartstreif
  M.box(head, 0.14, 0.08, 0.08, red, 0, 0.1, -0.08);                        // roter Nacken
  const eyeM = M.mat('#0b0a10', false);
  M.box(head, 0.235, 0.05, 0.05, eyeM, 0, 0.06, 0.07);
  M.box(head, 0.24, 0.02, 0.02, M.mat('#d8d8d8'), 0, 0.075, 0.085);
  const beak = M.box(head, 0.06, 0.06, 0.2, beakM, 0, 0.03, 0.22, 'beak');
  M.box(head, 0.04, 0.04, 0.06, beakM, 0, 0.02, 0.34);
  // Flügel
  for (const s of [-1, 1]) {
    const pv = M.pivot(body, 0.13 * s, 0.18, 0.08, s < 0 ? 'wingL' : 'wingR');
    const w = M.box(pv, 0.04, 0.16, 0.38, black, 0.02 * s, -0.04, -0.12);
    M.box(pv, 0.045, 0.03, 0.3, white, 0.02 * s, -0.02, -0.12);
    M.box(pv, 0.045, 0.03, 0.26, white, 0.02 * s, -0.08, -0.15);
    w.userData.s = s;
  }
  // Schwanz (Stützschwanz)
  const tail = M.pivot(body, 0, 0.08, -0.2, 'tail');
  M.box(tail, 0.16, 0.04, 0.26, black, 0, 0, -0.12);
  // Beine
  for (const s of [-1, 1]) {
    const lg = M.pivot(null, 0.07 * s, 0.16, 0.02, s < 0 ? 'legL' : 'legR');
    M.box(lg, 0.035, 0.16, 0.035, grey, 0, -0.08, 0);
    M.box(lg, 0.05, 0.02, 0.09, grey, 0, -0.16, 0.03);
  }
  M.beakMat = beakM; M.p.beakMesh = beak;
  return M;
}

// ---------- Kleiber Kuno ----------
export function buildKuno() {
  const M = new Model();
  const blue = M.mat('#5d7ea8'), white = M.mat('#f2efe6'), orange = M.mat('#d98a3a'), black = M.mat('#141018');
  const body = M.pivot(null, 0, 0.16, 0, 'body');
  M.box(body, 0.26, 0.22, 0.38, blue, 0, 0.08, 0);
  M.box(body, 0.22, 0.14, 0.3, orange, 0, 0.0, 0.03);
  const head = M.pivot(body, 0, 0.2, 0.17, 'head');
  M.box(head, 0.22, 0.18, 0.2, blue, 0, 0.03, 0.02);
  M.box(head, 0.23, 0.08, 0.14, white, 0, -0.03, 0.05);
  M.box(head, 0.235, 0.035, 0.2, black, 0, 0.04, 0.04);
  M.box(head, 0.05, 0.05, 0.2, M.mat('#3a3a3a'), 0, 0.02, 0.2);
  M.box(body, 0.06, 0.12, 0.12, M.mat('#8a5a33'), 0.15, 0.04, 0.0); // Tasche
  for (const s of [-1, 1]) { const lg = M.pivot(null, 0.07 * s, 0.13, 0.02, s < 0 ? 'legL' : 'legR'); M.box(lg, 0.035, 0.13, 0.035, M.mat('#6b5a4a'), 0, -0.065, 0); }
  return M;
}

// ---------- Gegner ----------
export function buildEnemy(kind) {
  const M = new Model();
  if (kind === 'beetle' || kind === 'minibeetle' || kind === 'goldbeetle') {
    const sc = kind === 'minibeetle' ? 0.7 : 1;
    const shell = kind === 'goldbeetle' ? M.mat('#ffd040', true) : M.mat(kind === 'minibeetle' ? '#8a6a40' : '#5a3a22');
    const dark = M.mat(kind === 'goldbeetle' ? '#b08a20' : '#2a1a10');
    const b = M.pivot(null, 0, 0.18 * sc, 0, 'body'); b.scale.setScalar(sc);
    M.box(b, 0.42, 0.22, 0.5, shell, 0, 0, -0.02);
    M.box(b, 0.02, 0.23, 0.5, dark, 0, 0.005, -0.02);
    M.box(b, 0.3, 0.16, 0.16, dark, 0, -0.02, 0.3);
    M.box(b, 0.04, 0.04, 0.14, dark, 0.08, 0.02, 0.42); M.box(b, 0.04, 0.04, 0.14, dark, -0.08, 0.02, 0.42);
    for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const lg = M.pivot(b, 0.2 * s, -0.08, -0.15 + i * 0.15, 'leg' + i + s); M.box(lg, 0.16, 0.03, 0.03, dark, 0.08 * s, -0.04, 0); }
  } else if (kind === 'wasp') {
    const y = M.mat('#f2c230'), k = M.mat('#1c1a22');
    const b = M.pivot(null, 0, 0.2, 0, 'body');
    M.box(b, 0.16, 0.16, 0.2, k, 0, 0, 0.12);
    M.box(b, 0.2, 0.2, 0.3, y, 0, -0.02, -0.12); M.box(b, 0.21, 0.05, 0.31, k, 0, -0.02, -0.1); M.box(b, 0.21, 0.05, 0.31, k, 0, 0.06, -0.14);
    M.box(b, 0.04, 0.04, 0.1, k, 0, -0.06, -0.3);
    for (const s of [-1, 1]) { const w = M.pivot(b, 0.08 * s, 0.1, 0.06, s < 0 ? 'wingL' : 'wingR'); const wm = M.mat('#e8f4ff'); wm.transparent = true; wm.opacity = 0.55; M.box(w, 0.3, 0.02, 0.14, wm, 0.15 * s, 0, 0); }
    M.box(b, 0.17, 0.05, 0.05, M.mat('#ff3a2a', true), 0, 0.03, 0.2);
  } else if (kind === 'bat') {
    const f = M.mat('#4a3a52'), m = M.mat('#6b5878');
    const b = M.pivot(null, 0, 0.2, 0, 'body');
    M.box(b, 0.2, 0.24, 0.2, f, 0, 0, 0);
    M.box(b, 0.05, 0.08, 0.04, f, 0.06, 0.15, 0.02); M.box(b, 0.05, 0.08, 0.04, f, -0.06, 0.15, 0.02);
    M.box(b, 0.04, 0.04, 0.02, M.mat('#ff5a4a', true), 0.05, 0.05, 0.1); M.box(b, 0.04, 0.04, 0.02, M.mat('#ff5a4a', true), -0.05, 0.05, 0.1);
    for (const s of [-1, 1]) { const w = M.pivot(b, 0.1 * s, 0.05, 0, s < 0 ? 'wingL' : 'wingR'); M.box(w, 0.4, 0.02, 0.24, m, 0.2 * s, 0, 0); }
  } else if (kind === 'snake') {
    const g = M.mat('#5a9a3a'), d = M.mat('#3a6a2a');
    for (let i = 0; i < 6; i++) { const s = M.pivot(null, 0, 0.07, 0.3 - i * 0.16, 'seg' + i); M.box(s, 0.14 - i * 0.012, 0.12 - i * 0.01, 0.17, i % 2 ? d : g, 0, 0, 0); }
    M.box(M.p.seg0, 0.04, 0.03, 0.02, M.mat('#ffd040', true), 0.05, 0.04, 0.08); M.box(M.p.seg0, 0.04, 0.03, 0.02, M.mat('#ffd040', true), -0.05, 0.04, 0.08);
  } else if (kind === 'marten') {
    const br = M.mat('#6b4428'), cr = M.mat('#e8c890'), k = M.mat('#1c1a22');
    const b = M.pivot(null, 0, 0.25, 0, 'body');
    M.box(b, 0.28, 0.24, 0.7, br, 0, 0, 0);
    M.box(b, 0.22, 0.12, 0.2, cr, 0, -0.04, 0.28);
    const h = M.pivot(b, 0, 0.08, 0.42, 'head'); M.box(h, 0.24, 0.2, 0.26, br, 0, 0, 0); M.box(h, 0.12, 0.1, 0.1, k, 0, -0.02, 0.15);
    M.box(h, 0.04, 0.04, 0.02, M.mat('#ffe060', true), 0.07, 0.04, 0.13); M.box(h, 0.04, 0.04, 0.02, M.mat('#ffe060', true), -0.07, 0.04, 0.13);
    M.box(b, 0.12, 0.12, 0.4, br, 0, 0.05, -0.5);
    for (let i = 0; i < 4; i++) { const lg = M.pivot(b, (i % 2 ? 0.1 : -0.1), -0.12, i < 2 ? 0.22 : -0.22, 'leg' + i); M.box(lg, 0.08, 0.2, 0.08, k, 0, -0.1, 0); }
  } else if (kind === 'spider') {
    const k = M.mat('#2a2030'), r = M.mat('#9a6bd0');
    const b = M.pivot(null, 0, 0.25, 0, 'body');
    M.box(b, 0.42, 0.3, 0.46, k, 0, 0, -0.1); M.box(b, 0.3, 0.24, 0.26, k, 0, -0.02, 0.24);
    M.box(b, 0.2, 0.05, 0.2, r, 0, 0.16, -0.1);
    for (const s of [-1, 1]) M.box(b, 0.05, 0.05, 0.02, M.mat('#ff3a6a', true), 0.06 * s, 0.04, 0.38);
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const lg = M.pivot(b, 0.18 * s, 0, 0.2 - i * 0.14, 'leg' + i + s); M.box(lg, 0.42, 0.04, 0.04, k, 0.2 * s, 0.06, 0); lg.rotation.z = -0.5 * s; }
  } else if (kind === 'quail') {
    const br = M.mat('#8a6a48'), cr = M.mat('#d8c098'), dk = M.mat('#4a3a2a');
    const b = M.pivot(null, 0, 0.14, 0, 'body');
    M.box(b, 0.22, 0.18, 0.28, br, 0, 0, 0); M.box(b, 0.18, 0.1, 0.2, cr, 0, -0.05, 0.04);
    for (let i = 0; i < 3; i++) M.box(b, 0.23, 0.02, 0.03, dk, 0, 0.05, -0.08 + i * 0.07);
    const h = M.pivot(b, 0, 0.1, 0.13, 'head'); M.box(h, 0.13, 0.12, 0.12, br, 0, 0.02, 0.02); M.box(h, 0.04, 0.03, 0.05, M.mat('#3a3028'), 0, 0.0, 0.1);
    M.box(h, 0.02, 0.07, 0.02, dk, 0, 0.1, 0.04);
    M.box(h, 0.135, 0.02, 0.02, M.mat('#1c1a22'), 0, 0.04, 0.06);
    for (const s of [-1, 1]) { const lg = M.pivot(b, 0.06 * s, -0.08, 0, 'leg' + (s < 0 ? 0 : 1)); M.box(lg, 0.03, 0.08, 0.03, M.mat('#c08a5a'), 0, -0.04, 0); }
  } else if (kind === 'squirrel') {
    const r = M.mat('#b8582a'), w = M.mat('#efe0c8'), k = M.mat('#1c1a22');
    const b = M.pivot(null, 0, 0.13, 0, 'body');
    M.box(b, 0.14, 0.16, 0.26, r, 0, 0, 0); M.box(b, 0.1, 0.08, 0.16, w, 0, -0.05, 0.04);
    const h = M.pivot(b, 0, 0.09, 0.15, 'head'); M.box(h, 0.13, 0.12, 0.13, r, 0, 0, 0);
    for (const s of [-1, 1]) { M.box(h, 0.03, 0.06, 0.02, r, 0.04 * s, 0.08, -0.02); M.box(h, 0.025, 0.025, 0.02, k, 0.04 * s, 0.02, 0.065); }
    const tl = M.pivot(b, 0, 0.04, -0.13, 'tail'); const rd = M.mat('#8a3a1a'); M.box(tl, 0.16, 0.2, 0.14, r, 0, 0.1, -0.04); M.box(tl, 0.17, 0.12, 0.17, rd, 0, 0.2, -0.02); M.box(tl, 0.15, 0.08, 0.12, r, 0, 0.26, 0.06);
    for (let i = 0; i < 4; i++) { const lg = M.pivot(b, i % 2 ? 0.05 : -0.05, -0.07, i < 2 ? 0.08 : -0.08, 'leg' + i); M.box(lg, 0.04, 0.07, 0.04, r, 0, -0.03, 0); }
  } else if (kind === 'hedgehog') {
    const sp = M.mat('#5a4636'), sl = M.mat('#8a7460'), f = M.mat('#c8a888'), k = M.mat('#1c1a22');
    const b = M.pivot(null, 0, 0.12, 0, 'body');
    M.box(b, 0.3, 0.18, 0.34, sp, 0, 0.02, -0.02);
    for (let i = 0; i < 10; i++) M.box(b, 0.04, 0.06, 0.04, i % 2 ? sl : sp, ((i * 37) % 7 - 3) * 0.035, 0.12, ((i * 53) % 7 - 3) * 0.04);
    const h = M.pivot(b, 0, -0.02, 0.17, 'head'); M.box(h, 0.14, 0.11, 0.12, f, 0, 0, 0.02); M.box(h, 0.05, 0.04, 0.06, f, 0, -0.02, 0.1); M.box(h, 0.03, 0.03, 0.02, k, 0, -0.01, 0.135);
    for (const s of [-1, 1]) M.box(h, 0.025, 0.025, 0.02, k, 0.04 * s, 0.02, 0.07);
    for (let i = 0; i < 4; i++) { const lg = M.pivot(b, i % 2 ? 0.09 : -0.09, -0.08, i < 2 ? 0.09 : -0.09, 'leg' + i); M.box(lg, 0.05, 0.05, 0.05, f, 0, -0.02, 0); }
  } else if (kind === 'snail') {
    const sh = M.mat('#a8743a'), sd = M.mat('#6b4428'), bd = M.mat('#d8c8a8');
    const b = M.pivot(null, 0, 0.04, 0, 'body');
    M.box(b, 0.1, 0.05, 0.3, bd, 0, -0.01, 0.02);
    M.box(b, 0.11, 0.16, 0.16, sh, 0, 0.09, -0.04); M.box(b, 0.115, 0.08, 0.08, sd, 0, 0.1, -0.04);
    for (const s of [-1, 1]) { M.box(b, 0.015, 0.09, 0.015, bd, 0.025 * s, 0.06, 0.15); M.box(b, 0.025, 0.025, 0.025, M.mat('#2a2020'), 0.025 * s, 0.11, 0.15); }
  } else if (kind === 'scorpion') {
    const a = M.mat('#b07a34'), d = M.mat('#6a4318'), t = M.mat('#ff5a3a', true);
    const b = M.pivot(null, 0, 0.16, 0, 'body');
    M.box(b, 0.34, 0.14, 0.42, a, 0, 0, 0); for (let i = 0; i < 3; i++) M.box(b, 0.35, 0.03, 0.04, d, 0, 0.06, -0.12 + i * 0.12);
    for (const s of [-1, 1]) { M.box(b, 0.08, 0.08, 0.2, a, 0.2 * s, 0, 0.28); M.box(b, 0.14, 0.1, 0.16, d, 0.2 * s, 0.01, 0.42); M.box(b, 0.04, 0.04, 0.03, M.mat('#1c1a22'), 0.07 * s, 0.07, 0.21); }
    const st = M.pivot(b, 0, 0.02, -0.2, 'sting'); [[0.05, -0.08], [0.17, -0.16], [0.3, -0.16], [0.4, -0.07]].forEach(([y, z], i) => M.box(st, 0.12 - i * 0.015, 0.13, 0.12, i % 2 ? d : a, 0, y, z)); M.box(st, 0.05, 0.06, 0.12, t, 0, 0.42, 0.04);
    for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const lg = M.pivot(b, 0.17 * s, 0, 0.12 - i * 0.12, 'leg' + i + s); M.box(lg, 0.22, 0.03, 0.03, d, 0.1 * s, -0.06, 0); }
  } else if (kind === 'moth') {
    const f = M.mat('#d8f0e8'), w = M.mat('#4fd8c8', true), k = M.mat('#1f4a50');
    const b = M.pivot(null, 0, 0.2, 0, 'body');
    M.box(b, 0.12, 0.12, 0.3, f, 0, 0, 0); M.box(b, 0.14, 0.14, 0.12, k, 0, 0.01, 0.17);
    for (const s of [-1, 1]) { M.box(b, 0.02, 0.1, 0.02, f, 0.05 * s, 0.11, 0.2); const p = M.pivot(b, 0.06 * s, 0.05, 0, s < 0 ? 'wingL' : 'wingR'); M.box(p, 0.36, 0.02, 0.26, w, 0.18 * s, 0, 0.04); M.box(p, 0.24, 0.02, 0.2, f, 0.13 * s, 0, -0.16); M.box(p, 0.09, 0.025, 0.09, k, 0.22 * s, 0, 0.05); }
  } else if (kind === 'toad') {
    const g = M.mat('#6a7a3a'), l = M.mat('#b8b878'), d = M.mat('#4a5628');
    const b = M.pivot(null, 0, 0.17, 0, 'body');
    M.box(b, 0.42, 0.24, 0.42, g, 0, 0, 0); M.box(b, 0.38, 0.12, 0.36, l, 0, -0.08, 0.05); M.box(b, 0.36, 0.14, 0.16, g, 0, 0.03, 0.27);
    for (let i = 0; i < 6; i++) M.box(b, 0.06, 0.04, 0.06, d, ((i * 37) % 7 - 3) * 0.05, 0.13, ((i * 23) % 7 - 3) * 0.05);
    for (const s of [-1, 1]) { M.box(b, 0.1, 0.1, 0.1, g, 0.13 * s, 0.15, 0.2); M.box(b, 0.05, 0.06, 0.03, M.mat('#ffc040', true), 0.13 * s, 0.16, 0.255); M.box(b, 0.12, 0.12, 0.24, d, 0.23 * s, -0.08, -0.08); M.box(b, 0.08, 0.1, 0.1, d, 0.18 * s, -0.1, 0.2); }
  } else if (kind === 'hawklet') {
    const g = M.mat('#7d8794'), w = M.mat('#e0dcd4'), o = M.mat('#ffb000', true);
    const b = M.pivot(null, 0, 0.25, 0, 'body');
    M.box(b, 0.26, 0.24, 0.5, g, 0, 0, 0); M.box(b, 0.22, 0.14, 0.36, w, 0, -0.06, 0.02);
    const h = M.pivot(b, 0, 0.12, 0.26, 'head'); M.box(h, 0.2, 0.18, 0.2, g, 0, 0, 0); M.box(h, 0.06, 0.06, 0.1, M.mat('#3a3a3a'), 0, -0.02, 0.13); M.box(h, 0.21, 0.04, 0.04, o, 0, 0.03, 0.08);
    for (const s of [-1, 1]) { const wp = M.pivot(b, 0.13 * s, 0.06, 0, s < 0 ? 'wingL' : 'wingR'); M.box(wp, 0.55, 0.03, 0.3, g, 0.27 * s, 0, 0); }
    M.box(b, 0.16, 0.03, 0.3, g, 0, 0.03, -0.38);
  }
  return M;
}

// ---------- Bosse ----------
export function buildBoss(kind) {
  const M = new Model();
  if (kind === 'queen') {
    const sh = M.mat('#4a2a14'), d = M.mat('#1e120c'), gold = M.mat('#ffd040', true);
    const b = M.pivot(null, 0, 0.9, 0, 'body');
    M.box(b, 1.8, 1.1, 2.4, sh, 0, 0, -0.2); M.box(b, 0.06, 1.12, 2.4, d, 0, 0.01, -0.2);
    M.box(b, 1.3, 0.8, 0.9, d, 0, -0.1, 1.3);
    M.box(b, 0.12, 0.12, 0.8, d, 0.35, 0.1, 1.9); M.box(b, 0.12, 0.12, 0.8, d, -0.35, 0.1, 1.9);
    for (let i = 0; i < 5; i++) M.box(b, 0.16, 0.3, 0.16, gold, -0.4 + i * 0.2, 0.45, 1.3); // Krone
    for (const s of [-1, 1]) M.box(b, 0.18, 0.14, 0.04, M.mat('#ff3a2a', true), 0.35 * s, 0.05, 1.76);
    for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const lg = M.pivot(b, 0.9 * s, -0.35, -0.7 + i * 0.7, 'leg' + i + s); M.box(lg, 0.9, 0.12, 0.12, d, 0.4 * s, -0.25, 0); lg.rotation.z = -0.5 * s; }
  } else if (kind === 'owl') {
    const br = M.mat('#8a6a48'), lt = M.mat('#c9b08a'), k = M.mat('#2a1e16'), o = M.mat('#ff9a20', true);
    const b = M.pivot(null, 0, 1.0, 0, 'body');
    M.box(b, 1.3, 1.6, 1.1, br, 0, 0, 0); M.box(b, 1.0, 1.1, 0.2, lt, 0, -0.15, 0.5);
    const h = M.pivot(b, 0, 1.05, 0.05, 'head'); M.box(h, 1.2, 0.9, 1.0, br, 0, 0, 0);
    for (const s of [-1, 1]) { M.box(h, 0.36, 0.36, 0.06, lt, 0.28 * s, 0, 0.5); M.box(h, 0.2, 0.2, 0.06, o, 0.28 * s, 0, 0.53); M.box(h, 0.08, 0.1, 0.06, k, 0.28 * s, 0, 0.56); M.box(h, 0.14, 0.3, 0.14, br, 0.45 * s, 0.55, 0); }
    M.box(h, 0.12, 0.2, 0.14, M.mat('#3a3a3a'), 0, -0.2, 0.56);
    for (const s of [-1, 1]) { const w = M.pivot(b, 0.65 * s, 0.4, 0, s < 0 ? 'wingL' : 'wingR'); M.box(w, 1.4, 0.12, 0.9, br, 0.7 * s, 0, 0); M.box(w, 1.2, 0.13, 0.3, lt, 0.7 * s, 0, -0.3); }
  } else if (kind === 'worm') {
    const p = M.mat('#c87a6a'), d = M.mat('#a05a4a');
    for (let i = 0; i < 14; i++) {
      const s = new THREE.Group(); M.root.add(s); M.p['seg' + i] = s;
      const r = i === 0 ? 1.4 : 1.25 - i * 0.04;
      M.box(s, r, r, r, i % 2 ? d : p, 0, 0, 0);
      if (i === 0) { for (const k of [-1, 1]) M.box(s, 0.18, 0.18, 0.05, M.mat('#ffe060', true), 0.35 * k, 0.25, 0.71); M.box(s, 0.9, 0.3, 0.06, M.mat('#2a0a0a'), 0, -0.25, 0.71); for (let t = 0; t < 4; t++) M.box(s, 0.08, 0.14, 0.06, M.mat('#f4f1e8'), -0.3 + t * 0.2, -0.12, 0.73); }
    }
  } else if (kind === 'hawk') {
    const g = M.mat('#5a6370'), w = M.mat('#e0dcd4'), o = M.mat('#ffb000', true), gold = M.mat('#ffd040', true);
    const b = M.pivot(null, 0, 1.0, 0, 'body');
    M.box(b, 1.0, 0.9, 1.9, g, 0, 0, 0); M.box(b, 0.85, 0.55, 1.3, w, 0, -0.25, 0.1);
    for (let i = 0; i < 4; i++) M.box(b, 0.86, 0.06, 0.1, M.mat('#8a7a6a'), 0, -0.25, -0.3 + i * 0.25);
    const h = M.pivot(b, 0, 0.45, 1.0, 'head'); M.box(h, 0.8, 0.7, 0.8, g, 0, 0, 0);
    M.box(h, 0.25, 0.25, 0.4, M.mat('#3a3a3a'), 0, -0.1, 0.5); M.box(h, 0.82, 0.12, 0.12, o, 0, 0.12, 0.35);
    for (let i = 0; i < 3; i++) M.box(h, 0.14, 0.22, 0.14, gold, -0.22 + i * 0.22, 0.45, 0); // Krone
    for (const s of [-1, 1]) { const wp = M.pivot(b, 0.5 * s, 0.25, 0, s < 0 ? 'wingL' : 'wingR'); M.box(wp, 2.4, 0.1, 1.1, g, 1.2 * s, 0, 0); for (let f = 0; f < 4; f++) M.box(wp, 0.5, 0.11, 0.18, w, (1.8 + f * 0.05) * s, 0, -0.35 + f * 0.25); }
    M.box(b, 0.6, 0.08, 1.0, g, 0, 0.1, -1.3);
  }
  return M;
}
