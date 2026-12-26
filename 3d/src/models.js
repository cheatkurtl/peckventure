// ============================================================
//  PECKVENTURE 3D – Figuren aus Blöcken (Specht, Gegner, Bosse, Kuno)
// ============================================================
import * as THREE from 'three';
import { World } from './world.js';
import { SOLID, RT } from './blocks.js';

// Sonnenrichtung und Schattenstärke (setzt der Renderer)
export const SunInfo = { x: 0, y: 1, z: 0, on: 0 };

// Weich gerundeter Grundkörper (Superellipsoid) statt eines harten Würfels
const GEO = (() => {
  const g = new THREE.BoxGeometry(1, 1, 1, 5, 5, 5), p = g.attributes.position, n = g.attributes.normal, E = 3, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) * 2, y = p.getY(i) * 2, z = p.getZ(i) * 2, k = 0.53 / Math.pow(Math.abs(x) ** E + Math.abs(y) ** E + Math.abs(z) ** E, 1 / E);
    p.setXYZ(i, x * k, y * k, z * k);
    v.set(Math.sign(x) * (x * x), Math.sign(y) * (y * y), Math.sign(z) * (z * z)).normalize(); n.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
})();
// Oberflächen: Federn, Fell, Panzer, Haut (Graustufen, mit der Farbe des Körperteils multipliziert)
const surfC = {};
function surface(kind) {
  if (surfC[kind]) return surfC[kind];
  const N = 128, c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d'); let sd = 7; const r = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
  const wrap = f => { for (const ox of [-N, 0, N]) for (const oy of [-N, 0, N]) { g.save(); g.translate(ox, oy); f(); g.restore(); } };
  g.fillStyle = kind === 'feather' ? '#b8b8b8' : '#d2d2d2'; g.fillRect(0, 0, N, N);
  if (kind === 'feather') {
    // Reihen überlappender Federn, jede mit Schaft und feinen Ästen
    for (let row = 0; row < 8; row++) for (let i = 0; i < 6; i++) {
      const x = (i + (row % 2) * 0.5) * N / 6 + (r() - 0.5) * 5, y = row * 16 + (r() - 0.5) * 4, l = 222 + r() * 33 | 0;
      wrap(() => {
        const gr = g.createLinearGradient(0, y - 4, 0, y + 22); gr.addColorStop(0, `rgb(${l * 0.8 | 0},${l * 0.8 | 0},${l * 0.8 | 0})`); gr.addColorStop(1, `rgb(${l},${l},${l})`);
        g.fillStyle = gr; g.beginPath(); g.ellipse(x, y + 9, 12, 14, 0, 0, 7); g.fill();
        g.strokeStyle = 'rgba(60,60,60,.35)'; g.lineWidth = 1; g.beginPath(); g.ellipse(x, y + 9, 12, 14, 0, 0.2, 2.94); g.stroke();
        g.strokeStyle = 'rgba(70,70,70,.22)'; g.lineWidth = 0.6; for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(x, y + 2 + k); g.lineTo(x + k * 3.4, y + 21); g.stroke(); }
      });
    }
  } else if (kind === 'fur') {
    for (let i = 0; i < 1500; i++) { const x = r() * N, y = r() * N, l = 6 + r() * 12, b = (r() - 0.5) * 5, v = 150 + r() * 105 | 0; g.strokeStyle = `rgba(${v},${v},${v},.55)`; g.lineWidth = 0.7 + r() * 0.8; wrap(() => { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + b, y + l / 2, x + b * 1.6, y + l); g.stroke(); }); }
  } else {
    const dot = kind === 'skin' ? 260 : 420;
    for (let i = 0; i < dot; i++) { const x = r() * N, y = r() * N, a = kind === 'skin' ? 2 + r() * 5 : 0.6 + r() * 1.4, v = r() < 0.5 ? 150 : 250; g.fillStyle = `rgba(${v},${v},${v},.35)`; wrap(() => { g.beginPath(); g.arc(x, y, a, 0, 7); g.fill(); }); }
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return (surfC[kind] = t);
}
const SURF_OF = { quail: 'feather', hawklet: 'feather', owl: 'feather', hawk: 'feather', bat: 'fur', marten: 'fur', squirrel: 'fur', hedgehog: 'fur', spider: 'fur', moth: 'fur', snake: 'skin', toad: 'skin', worm: 'skin', snail: 'skin' };

export class Model {
  constructor(surf = 'shell') { this.surf = surf; this.root = new THREE.Group(); this.mats = []; this.p = {}; this.light = 1; }
  mat(col, emissive) {
    const sf = this.surf, tx = emissive ? null : surface(sf);
    // Panzer glänzen, Federn und Fell sind matt
    const m = new THREE.MeshStandardMaterial({ color: col, roughness: sf === 'shell' ? 0.38 : sf === 'skin' ? 0.5 : sf === 'feather' ? 0.68 : 0.9, metalness: 0, map: tx, bumpMap: tx, bumpScale: sf === 'shell' ? 0.6 : 2.2 });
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
  // Geformter Körper: Querschnitte [z, Mitte y, halbe Breite, halbe Höhe] werden weich verbunden.
  // colF(nx, ny, z) liefert die Farbe je Punkt
  sculpt(parent, rings, colF, { mat, rep = [3, 3], name, seg = 24, sub = 4 } = {}) {
    const P = [], C = [], U = [], I = [], R = (rings.length - 1) * sub, cc = new THREE.Color();
    const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
    for (let i = 0; i <= R; i++) {
      const k = Math.min(rings.length - 2, (i / sub) | 0), t = i / sub - k, at = j => rings[Math.max(0, Math.min(rings.length - 1, j))];
      const [z, y, rx, ry] = [0, 1, 2, 3].map(c => cr(at(k - 1)[c], at(k)[c], at(k + 1)[c], at(k + 2)[c], t));
      for (let j = 0; j <= seg; j++) { const a = j / seg * Math.PI * 2, nx = Math.sin(a), ny = -Math.cos(a); P.push(nx * Math.max(rx, 0.001), y + ny * Math.max(ry, 0.001), z); U.push(j / seg * rep[0], i / R * rep[1]); cc.set(colF ? colF(nx, ny, z) : '#ffffff'); C.push(cc.r, cc.g, cc.b); if (i < R && j < seg) { const q = i * (seg + 1) + j; I.push(q, q + 1, q + seg + 1, q + 1, q + seg + 2, q + seg + 1); } }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals();
    // Naht glätten
    const n = g.attributes.normal; for (let i = 0; i <= R; i++) { const a = i * (seg + 1), b = a + seg, x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1; n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l); }
    if (!mat) { mat = this._vc || (this._vc = this.mat('#ffffff')); mat.vertexColors = true; mat.side = THREE.DoubleSide;
      // Fackellicht und Aufblitzen mit der Punktfarbe malnehmen, sonst wird Schwarz grau
      mat.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n  totalEmissiveRadiance *= max(vColor.rgb, vec3(0.06));'); };
    }
    const m = new THREE.Mesh(g, mat); (parent || this.root).add(m); if (name) this.p[name] = m; (this.geos = this.geos || []).push(g);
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
  dispose() { for (const m of this.mats) m.dispose(); for (const g of this.geos || []) g.dispose(); }
}

// ---------- Buntspecht ----------
export function buildWoodpecker(armorCol, beakCol) {
  const M = new Model('feather');
  const K = armorCol || '#17161c', W = '#f1ede2', BUFF = '#dccdb0', RD = '#c4231a';
  const wob = (z, nx) => Math.sin(z * 90 + nx * 7) * 0.05; // ausgefranste Farbgrenzen
  const body = M.pivot(null, 0, 0.18, 0, 'body');
  M.sculpt(body, [[-0.25, 0.05, 0.004, 0.004], [-0.21, 0.055, 0.06, 0.055], [-0.11, 0.065, 0.11, 0.11], [0.0, 0.085, 0.138, 0.14], [0.1, 0.115, 0.14, 0.15], [0.19, 0.17, 0.12, 0.135], [0.26, 0.225, 0.085, 0.095], [0.3, 0.26, 0.004, 0.004]], (nx, ny, z) => {
    const w = wob(z, nx);
    if (z < -0.08 && ny < -0.2 + w) return RD;                 // rote Unterschwanzdecken
    if (ny < 0.02 + w) return z > 0.12 ? W : BUFF;             // helle Unterseite
    if (Math.abs(ny - 0.55) < 0.24 + w && Math.abs(nx) > 0.35 && z > -0.02 && z < 0.13) return W; // Schulterfleck
    return K;
  }, { rep: [6, 6], seg: 28 });
  const head = M.pivot(body, 0, 0.26, 0.2, 'head');
  M.sculpt(head, [[-0.12, 0.0, 0.004, 0.004], [-0.1, 0.005, 0.066, 0.07], [-0.03, 0.03, 0.104, 0.106], [0.04, 0.038, 0.106, 0.1], [0.1, 0.034, 0.078, 0.072], [0.14, 0.028, 0.04, 0.036], [0.155, 0.028, 0.004, 0.004]], (nx, ny, z) => {
    const w = wob(z, nx) * 0.8;
    if (z > 0.115) return ny > 0 ? BUFF : K;
    if (z < -0.035 && ny > 0.15 + w) return RD;                // roter Nacken
    if (ny > 0.42 + w) return K;                               // Scheitel
    if (ny > -0.38 + w) return z < -0.07 ? K : W;              // Wange
    if (ny > -0.68 + w) return K;                              // Bartstreif
    return W;
  }, { rep: [6, 4], seg: 28 });
  // Augen: dunkle, glänzende Kugeln mit rötlicher Iris
  const eyeM = M.mat('#0b0a10'); eyeM.map = eyeM.bumpMap = null; eyeM.roughness = 0.08;
  const iris = M.mat('#5a1c14'); iris.map = iris.bumpMap = null; iris.roughness = 0.2;
  const spark = M.mat('#ffffff', true);
  const ball = new THREE.SphereGeometry(1, 14, 10); (M.geos = M.geos || []).push(ball);
  for (const s of [-1, 1]) for (const [m, r, x, y, z] of [[iris, 0.021, 0.089, 0.062, 0.062], [eyeM, 0.0165, 0.0965, 0.062, 0.064], [spark, 0.004, 0.111, 0.069, 0.07]]) { const e = new THREE.Mesh(ball, m); e.scale.setScalar(r); e.position.set(x * s, y, z); head.add(e); }
  // Schnabel: Meißel, zwei Hälften
  const beakM = M.mat(beakCol || '#4c4a50'); beakM.map = beakM.bumpMap = null; beakM.roughness = 0.35;
  const bk = [[0.12, 0.032, 0.034, 0.026], [0.2, 0.031, 0.024, 0.019], [0.3, 0.028, 0.014, 0.012], [0.365, 0.026, 0.008, 0.004], [0.37, 0.026, 0.002, 0.002]];
  const beak = M.sculpt(head, bk, null, { mat: beakM, name: 'beak', seg: 12 });
  M.sculpt(head, bk.map(([z, y, a, b]) => [z * 0.97, y - 0.014, a * 0.82, b * 0.7]), null, { mat: beakM, seg: 12 });
  // Flügel: schwarze Schwingen mit weißen Bändern
  for (const s of [-1, 1]) {
    const pv = M.pivot(body, 0.13 * s, 0.18, 0.08, s < 0 ? 'wingL' : 'wingR');
    const w = M.sculpt(pv, [[0.08, -0.02, 0.004, 0.006], [0.05, -0.025, 0.02, 0.06], [-0.05, -0.045, 0.026, 0.092], [-0.16, -0.055, 0.021, 0.078], [-0.27, -0.06, 0.013, 0.045], [-0.34, -0.065, 0.004, 0.01]], (nx, ny, z) => (z < 0.0 && z > -0.31 && Math.abs(((z * 21 + ny * 0.5) % 1 + 1) % 1 - 0.5) < 0.17 && Math.abs(ny) < 0.85 ? W : K), { rep: [2, 5], sub: 6 });
    w.position.x = 0.012 * s; w.userData.s = s;
  }
  // Stützschwanz: steife Federn, außen weiß
  const tail = M.pivot(body, 0, 0.08, -0.2, 'tail');
  for (const [x, a, l] of [[0, 0, 0.27], [-0.022, 0.09, 0.25], [0.022, -0.09, 0.25], [-0.04, 0.2, 0.21], [0.04, -0.2, 0.21]]) {
    const out = Math.abs(a) > 0.15, f = M.sculpt(tail, [[0.04, 0, 0.01, 0.006], [-l * 0.3, -0.002, 0.026, 0.009], [-l * 0.75, -0.006, 0.024, 0.007], [-l, -0.01, 0.003, 0.002]], (nx, ny, z) => (out && z < -0.05 && Math.abs((z * 24 % 1 + 1) % 1 - 0.5) < 0.3 ? W : K), { rep: [1, 4], seg: 10 });
    f.position.x = x; f.rotation.y = -a; f.position.y = -Math.abs(x) * 0.15;
  }
  // Beine mit Kletterfüßen: zwei Zehen vorn, zwei hinten
  const grey = M.mat('#5f5c58');
  for (const s of [-1, 1]) {
    const lg = M.pivot(null, 0.06 * s, 0.16, 0.02, s < 0 ? 'legL' : 'legR');
    M.box(lg, 0.06, 0.09, 0.075, M.mat(BUFF), 0, -0.015, 0);
    M.box(lg, 0.022, 0.13, 0.024, grey, 0, -0.095, 0);
    for (const [a, l] of [[0.3, 0.085], [-0.3, 0.085], [2.7, 0.06], [-2.7, 0.06]]) { const t = M.box(lg, 0.016, 0.016, l, grey, Math.sin(a) * l * 0.45, -0.155, Math.cos(a) * l * 0.45 + 0.01); t.rotation.y = a; }
  }
  M.beakMat = beakM; M.p.beakMesh = beak;
  return M;
}

// ---------- Kleiber Kuno ----------
export function buildKuno() {
  const M = new Model('feather');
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

// ---------- Bausteine für Säugetiere und Vögel ----------
const BALL = new THREE.SphereGeometry(1, 14, 10);
function eyes(M, head, x, y, z, r, col) {
  const k = M.mat(col ? '#0c0a0a' : '#120c0a'); k.map = k.bumpMap = null; k.roughness = 0.08; const w = M.mat('#ffffff', true), c = col ? M.mat(col) : null; if (c) { c.map = c.bumpMap = null; c.roughness = 0.2; }
  for (const q of [-1, 1]) for (const [m, R, dx, dy, dz] of [[c, r * 1.35, -r * 0.45, 0, -r * 0.1], [k, r, 0, 0, 0], [w, r * 0.25, r * 0.75, r * 0.45, r * 0.45]]) { if (!m) continue; const e = new THREE.Mesh(BALL, m); e.scale.setScalar(R); e.position.set((x + dx) * q, y + dy, z + dz); head.add(e); }
}
// Bein nach unten: Länge h, oben dick (r0), unten dünn (r1), mit Pfote
function limb(M, lg, h, r0, r1, colF, foot = r1 * 2.6) {
  const m = M.sculpt(lg, [[-r0 * 0.9, 0, 0.003, 0.003], [-r0 * 0.4, 0, r0 * 0.9, r0 * 1.1], [h * 0.3, 0, r0 * 0.8, r0], [h * 0.65, 0, r1, r1 * 1.1], [h, 0, r1 * 0.9, r1], [h + 0.004, 0, 0.002, 0.002]], colF, { seg: 10, rep: [2, 2] }); m.rotation.x = Math.PI / 2;
  M.sculpt(lg, [[-r1, -h + r1 * 0.3, 0.002, 0.002], [-r1 * 0.5, -h + r1 * 0.4, r1, r1 * 0.7], [foot * 0.6, -h + r1 * 0.3, r1 * 1.25, r1 * 0.6], [foot, -h + r1 * 0.2, 0.002, 0.002]], colF, { seg: 10, rep: [1, 1] });
}
// Ohr: flacher Kegel nach oben
function ear(M, h, x, y, z, w, l, c, rz = 0) { for (const q of [-1, 1]) { const m = M.sculpt(h, [[-0.01, 0, w * 0.6, w * 0.3], [l * 0.35, 0, w, w * 0.35], [l * 0.8, 0, w * 0.5, w * 0.2], [l, 0, 0.001, 0.001]], () => c, { seg: 10, rep: [1, 1] }); m.rotation.set(-Math.PI / 2, 0, 0); const g = new THREE.Group(); g.position.set(x * q, y, z); g.rotation.z = -rz * q; g.add(m); h.add(g); } }

// ---------- Gegner ----------
export function buildEnemy(kind) {
  const M = new Model(SURF_OF[kind]);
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
    const br = '#6a4327', dk = '#3a2417', cr = '#e6c68c';
    const b = M.pivot(null, 0, 0.25, 0, 'body');
    M.sculpt(b, [[-0.37, 0.02, 0.004, 0.004], [-0.33, 0.015, 0.075, 0.08], [-0.2, 0.01, 0.12, 0.125], [0, 0, 0.105, 0.11], [0.2, 0.01, 0.115, 0.125], [0.33, 0.045, 0.085, 0.1], [0.42, 0.08, 0.06, 0.07], [0.45, 0.09, 0.004, 0.004]], (nx, ny, z) => z > 0.16 && ny < -0.25 + Math.sin(z * 60 + nx * 9) * 0.06 ? cr : ny < -0.75 ? dk : br, { rep: [5, 7] });
    const h = M.pivot(b, 0, 0.08, 0.42, 'head');
    M.sculpt(h, [[-0.1, 0, 0.004, 0.004], [-0.07, 0.005, 0.075, 0.07], [0, 0.012, 0.092, 0.08], [0.07, 0.0, 0.066, 0.058], [0.14, -0.018, 0.034, 0.032], [0.175, -0.02, 0.018, 0.016], [0.182, -0.02, 0.002, 0.002]], (nx, ny, z) => z > 0.166 ? '#141010' : ny < -0.45 ? cr : z > 0.1 ? dk : br, { rep: [4, 4] });
    ear(M, h, 0.065, 0.065, -0.02, 0.034, 0.055, cr, 0.35); eyes(M, h, 0.058, 0.026, 0.075, 0.013, '#d8a020');
    const t = M.sculpt(b, [[-0.86, -0.05, 0.004, 0.004], [-0.78, -0.035, 0.05, 0.05], [-0.6, 0.0, 0.075, 0.072], [-0.42, 0.02, 0.055, 0.055], [-0.32, 0.02, 0.03, 0.03]], (nx, ny, z) => z < -0.62 ? dk : br, { rep: [4, 6] }); void t;
    for (let i = 0; i < 4; i++) { const lg = M.pivot(b, (i % 2 ? 0.075 : -0.075), -0.05, i < 2 ? 0.22 : -0.24, 'leg' + i); limb(M, lg, 0.195, 0.05, 0.024, () => dk, 0.055); }
  } else if (kind === 'spider') {
    const k = M.mat('#2a2030'), r = M.mat('#9a6bd0');
    const b = M.pivot(null, 0, 0.25, 0, 'body');
    M.box(b, 0.42, 0.3, 0.46, k, 0, 0, -0.1); M.box(b, 0.3, 0.24, 0.26, k, 0, -0.02, 0.24);
    M.box(b, 0.2, 0.05, 0.2, r, 0, 0.16, -0.1);
    for (const s of [-1, 1]) M.box(b, 0.05, 0.05, 0.02, M.mat('#ff3a6a', true), 0.06 * s, 0.04, 0.38);
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const lg = M.pivot(b, 0.18 * s, 0, 0.2 - i * 0.14, 'leg' + i + s); M.box(lg, 0.42, 0.04, 0.04, k, 0.2 * s, 0.06, 0); lg.rotation.z = -0.5 * s; }
  } else if (kind === 'quail') {
    const br = '#8a6a48', cr = '#d8c098', dk = '#3e3022';
    const b = M.pivot(null, 0, 0.14, 0, 'body');
    M.sculpt(b, [[-0.2, 0.0, 0.003, 0.003], [-0.17, 0.0, 0.035, 0.03], [-0.1, 0, 0.09, 0.085], [0, 0, 0.115, 0.108], [0.08, 0.025, 0.1, 0.1], [0.14, 0.07, 0.06, 0.068], [0.18, 0.1, 0.003, 0.003]], (nx, ny, z) => {
      if (ny < -0.15) return Math.abs(nx) > 0.55 && Math.sin(z * 150) > 0.35 ? '#a0603a' : cr;
      const st = Math.abs(Math.abs(nx) - 0.35) < 0.07; return st ? '#ecdcb4' : Math.sin(z * 130 + nx * 5) > 0.45 ? dk : br; // helle Längsstreifen, dunkle Bänder
    }, { rep: [6, 6], sub: 7, seg: 30 });
    const h = M.pivot(b, 0, 0.1, 0.13, 'head');
    M.sculpt(h, [[-0.06, 0.005, 0.003, 0.003], [-0.045, 0.01, 0.045, 0.045], [0, 0.02, 0.062, 0.06], [0.045, 0.016, 0.042, 0.04], [0.065, 0.01, 0.016, 0.014], [0.092, 0.002, 0.003, 0.003]], (nx, ny, z) => z > 0.06 ? '#4a4038' : ny > 0.55 ? (Math.abs(nx) < 0.18 ? cr : dk) : Math.abs(ny - 0.32) < 0.12 ? cr : ny < -0.3 ? cr : br, { rep: [4, 3] });
    eyes(M, h, 0.05, 0.026, 0.027, 0.0095);
    for (const q of [-1, 1]) { const w = M.sculpt(b, [[0.09, 0.02, 0.003, 0.003], [0.05, 0.02, 0.018, 0.05], [-0.05, 0.02, 0.02, 0.062], [-0.14, 0.012, 0.006, 0.025], [-0.17, 0.01, 0.002, 0.002]], (nx, ny, z) => Math.sin(z * 140) > 0.3 ? dk : br, { rep: [2, 4], sub: 6 }); w.position.x = 0.102 * q; const lg = M.pivot(b, 0.045 * q, -0.08, 0, 'leg' + (q < 0 ? 0 : 1)); limb(M, lg, 0.06, 0.018, 0.007, () => '#c08a5a', 0.035); }
  } else if (kind === 'squirrel') {
    const r = '#a8512a', w = '#f0e4d0', rd = '#7a3216';
    const b = M.pivot(null, 0, 0.13, 0, 'body');
    M.sculpt(b, [[-0.16, 0.0, 0.003, 0.003], [-0.13, 0.0, 0.06, 0.065], [-0.05, 0.005, 0.082, 0.09], [0.04, 0.01, 0.068, 0.076], [0.11, 0.04, 0.052, 0.06], [0.16, 0.075, 0.035, 0.04], [0.18, 0.09, 0.003, 0.003]], (nx, ny, z) => ny < -0.4 + Math.sin(z * 90) * 0.05 ? w : r, { rep: [4, 5] });
    const h = M.pivot(b, 0, 0.09, 0.15, 'head');
    M.sculpt(h, [[-0.06, 0, 0.003, 0.003], [-0.045, 0.004, 0.046, 0.046], [0, 0.008, 0.06, 0.056], [0.045, 0.0, 0.043, 0.04], [0.08, -0.012, 0.021, 0.02], [0.098, -0.014, 0.01, 0.009], [0.102, -0.014, 0.001, 0.001]], (nx, ny, z) => z > 0.094 ? '#2a1812' : ny < -0.4 ? w : r, { rep: [3, 3] });
    ear(M, h, 0.036, 0.046, -0.015, 0.018, 0.075, rd, 0.2); eyes(M, h, 0.045, 0.014, 0.036, 0.0125);
    // buschiger Schwanz: steigt hinter dem Rücken auf und rollt nach außen
    const tl = M.pivot(b, 0, 0.04, -0.13, 'tail');
    const t = M.sculpt(tl, [[-0.04, -0.03, 0.02, 0.02], [0.02, 0.04, 0.05, 0.045], [0.1, 0.07, 0.078, 0.062], [0.2, 0.06, 0.085, 0.066], [0.29, 0.075, 0.07, 0.066], [0.34, 0.12, 0.045, 0.05], [0.355, 0.155, 0.004, 0.004]], (nx, ny, z) => Math.abs(nx) > 0.75 ? '#c06a38' : ny < -0.5 ? rd : r, { rep: [4, 5] }); t.rotation.x = -Math.PI / 2;
    for (let i = 0; i < 4; i++) { const f = i < 2, lg = M.pivot(b, i % 2 ? 0.05 : -0.05, f ? -0.02 : -0.03, f ? 0.08 : -0.08, 'leg' + i); limb(M, lg, f ? 0.105 : 0.095, f ? 0.024 : 0.046, 0.013, () => r, f ? 0.03 : 0.055); }
  } else if (kind === 'hedgehog') {
    const sp = '#5a4636', sl = '#cdb99a', f = '#c0a080';
    const b = M.pivot(null, 0, 0.12, 0, 'body');
    M.sculpt(b, [[-0.19, -0.01, 0.003, 0.003], [-0.16, 0.0, 0.09, 0.075], [-0.06, 0.012, 0.145, 0.108], [0.05, 0.012, 0.138, 0.102], [0.13, 0.0, 0.09, 0.07], [0.17, -0.01, 0.05, 0.045], [0.185, -0.015, 0.003, 0.003]], (nx, ny) => ny < -0.35 ? f : '#3a2c22', { rep: [5, 5] });
    // Stachelkleid: ein Netz aus feinen, nach hinten geneigten Stacheln mit heller Spitze
    { const P = [], C = [], N = [], a = new THREE.Color('#33261c'), c2 = new THREE.Color(sl), v = new THREE.Vector3(), d = new THREE.Vector3(), sd = new THREE.Vector3(); let q = 11; const rn = () => { q = (q * 16807) % 2147483647; return q / 2147483647; };
      for (let i = 0; i < 620; i++) { const z = -0.17 + rn() * 0.29, A = (rn() * 2 - 1) * 1.95, k = Math.sqrt(Math.max(0, 1 - ((z + 0.02) / 0.175) ** 2)); v.set(Math.sin(A) * 0.143 * k, 0.012 + Math.cos(A) * 0.106 * k, z); d.set(Math.sin(A) + (rn() - 0.5) * 0.5, Math.cos(A) + (rn() - 0.5) * 0.5, z * 4 - 0.75).normalize(); sd.set(-d.z, 0, d.x).normalize().multiplyScalar(0.0042); const l = 0.045 + rn() * 0.025;
        for (const e of [-1, 1]) { P.push(v.x + sd.x * e, v.y, v.z + sd.z * e); C.push(a.r, a.g, a.b); N.push(d.x, d.y + 0.4, d.z); } P.push(v.x + d.x * l, v.y + d.y * l, v.z + d.z * l); C.push(c2.r, c2.g, c2.b); N.push(d.x, d.y + 0.4, d.z); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); (M.geos = M.geos || []).push(g); b.add(new THREE.Mesh(g, M._vc)); }
    const h = M.pivot(b, 0, -0.02, 0.17, 'head');
    M.sculpt(h, [[-0.05, 0.005, 0.003, 0.003], [-0.03, 0.005, 0.06, 0.055], [0.02, 0.0, 0.058, 0.05], [0.07, -0.014, 0.03, 0.027], [0.115, -0.014, 0.014, 0.013], [0.135, -0.012, 0.012, 0.011], [0.142, -0.012, 0.001, 0.001]], (nx, ny, z) => z > 0.122 ? '#141010' : f, { rep: [4, 4] });
    ear(M, h, 0.045, 0.036, 0.0, 0.02, 0.03, '#9a7a5e', 0.4); eyes(M, h, 0.041, 0.012, 0.05, 0.009); void sp;
    for (let i = 0; i < 4; i++) { const lg = M.pivot(b, i % 2 ? 0.08 : -0.08, -0.06, i < 2 ? 0.09 : -0.09, 'leg' + i); limb(M, lg, 0.055, 0.03, 0.014, () => '#8a6a50', 0.035); }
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
    const g = '#66707c', w = '#e6e0d4', br = '#a0683e';
    const b = M.pivot(null, 0, 0.25, 0, 'body');
    M.sculpt(b, [[-0.3, 0.02, 0.003, 0.003], [-0.24, 0.02, 0.06, 0.05], [-0.1, 0.0, 0.115, 0.11], [0.06, 0.0, 0.132, 0.13], [0.18, 0.04, 0.11, 0.115], [0.27, 0.1, 0.07, 0.078], [0.31, 0.13, 0.003, 0.003]], (nx, ny, z) => ny > -0.05 ? g : Math.sin(z * 170 + Math.abs(nx) * 2) > 0.25 ? br : w, { rep: [6, 7], sub: 8 });
    const h = M.pivot(b, 0, 0.12, 0.26, 'head');
    M.sculpt(h, [[-0.1, 0, 0.003, 0.003], [-0.07, 0.0, 0.075, 0.075], [0, 0.01, 0.096, 0.09], [0.06, 0.004, 0.072, 0.066], [0.095, -0.004, 0.036, 0.034], [0.105, -0.004, 0.003, 0.003]], (nx, ny, z) => ny > 0.1 ? '#4c5661' : ny > -0.35 ? '#b08058' : w, { rep: [5, 4] });
    // Hakenschnabel mit gelber Wachshaut
    M.sculpt(h, [[0.08, 0.0, 0.028, 0.026], [0.115, -0.003, 0.021, 0.022], [0.145, -0.018, 0.012, 0.015], [0.158, -0.038, 0.004, 0.008], [0.159, -0.046, 0.001, 0.001]], (nx, ny, z) => z < 0.108 ? '#e8b828' : '#2a2a30', { seg: 12, rep: [1, 1] });
    eyes(M, h, 0.078, 0.026, 0.05, 0.0145, '#f0a81c');
    for (const q of [-1, 1]) {
      const wp = M.pivot(b, 0.1 * q, 0.06, 0, q < 0 ? 'wingL' : 'wingR');
      const arm = M.sculpt(wp, [[0, 0, 0.1, 0.022], [0.12, 0.01, 0.13, 0.022], [0.3, 0.006, 0.12, 0.014], [0.42, 0, 0.07, 0.007], [0.45, 0, 0.01, 0.003]], (nx, ny, z) => ny < 0 && Math.sin(z * 90) > 0 ? '#c8bca8' : g, { rep: [4, 6] }); arm.rotation.y = q * Math.PI / 2;
      // Schwungfedern
      for (let i = 0; i < 9; i++) { const k = i / 8, l = 0.2 + 0.1 * Math.sin(k * 2.6), f = M.sculpt(wp, [[0.02, 0, 0.012, 0.003], [-l * 0.4, 0, 0.026, 0.004], [-l * 0.85, -0.003, 0.021, 0.003], [-l, -0.005, 0.002, 0.001]], (nx, ny, z) => Math.sin(z * 75) > 0.3 ? '#3e464f' : '#7a8490', { seg: 8, rep: [1, 3] }); f.position.set(q * (0.1 + k * 0.36), 0.004 - i * 0.0008, -0.03 + k * 0.04); f.rotation.y = -q * k * 1.0; }
    }
    for (const [x, a] of [[0, 0], [-0.025, 0.1], [0.025, -0.1], [-0.045, 0.2], [0.045, -0.2]]) { const f = M.sculpt(b, [[0, 0, 0.014, 0.005], [-0.12, 0, 0.03, 0.005], [-0.27, 0, 0.028, 0.004], [-0.3, 0, 0.004, 0.002]], (nx, ny, z) => Math.sin(z * 60) > 0.35 ? '#3e464f' : '#7a8490', { seg: 8, rep: [1, 4] }); f.position.set(x, 0.03 - Math.abs(x) * 0.1, -0.24); f.rotation.y = -a; }
  }
  return M;
}

// ---------- Bosse ----------
export function buildBoss(kind) {
  const M = new Model(SURF_OF[kind]);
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
