// ============================================================
//  PECKVENTURE 3D – baut die Foto-Texturen (3d/assets/)
//  Aufruf: sh 3d/tools/photos.sh <Ordner Poly Haven> <Ordner ambientCG>
//  Quellen (alle CC0): polyhaven.com und ambientcg.com, Liste in README.md
//  Gespeichert wird mit 512 px je Kachel (Fotos: 2 Blöcke breit). Bei Fotos über 2 Blöcke steckt
//  die Höhe in der Deckung (0,55 … 1), daraus macht der Shader echte Tiefe.
// ============================================================
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn, spawnSync } from 'node:child_process';
import { TEX_NAMES, TSZ, buildAtlasData } from '../src/textures.js';
import { buildHD } from '../src/hdtex.js';

const [PH, ACG, OUT, PART] = process.argv.slice(2), PARTS = Math.max(3, Math.min(5, os.cpus().length - 2));
const W = 512, S = 512, N = W * W;
let seed = 1;
const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const rr = (a, b) => a + rnd() * (b - a);
const cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const sm = (a, b, v) => { const t = cl((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const mul = (a, f) => a.map(v => v * f);
const wr = v => ((v % W) + W) % W;

function ff(args, input) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { input, maxBuffer: 1 << 28 });
  if (r.status !== 0) throw new Error(String(r.stderr));
  return r.stdout;
}
const raw = (f, vf) => ff(['-i', f, '-vf', vf, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']);

// ---------- Leinwand: Farbe, Deckung, Normale, Glanz, Höhe ----------
class Tile {
  constructor() { this.c = new Float32Array(N * 3); this.a = new Float32Array(N); this.nx = new Float32Array(N); this.ny = new Float32Array(N); this.g = new Float32Array(N); this.z = new Float32Array(N).fill(-1e9); this.h = null; }
  copy() { const t = new Tile(); for (const k of ['c', 'a', 'nx', 'ny', 'g', 'z']) t[k].set(this[k]); if (this.h) t.h = this.h.slice(); return t; }
  put(i, c, nx, ny, g, a = 1) { this.c[i * 3] = c[0]; this.c[i * 3 + 1] = c[1]; this.c[i * 3 + 2] = c[2]; this.nx[i] = nx; this.ny[i] = ny; this.g[i] = g; this.a[i] = a; }
  get(i) { return [this.c[i * 3], this.c[i * 3 + 1], this.c[i * 3 + 2]]; }
  each(f) { for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) f(x, y, y * W + x); return this; }
}
// ---------- Fotos ----------
const cache = {};
// crop: Bildausschnitt in Pixeln des 1K-Fotos (Standard: ganzes Bild, bleibt kachelbar)
function photo(id, crop) {
  const key = id + (crop || '');
  if (!cache[key]) {
    const vf = (crop ? 'crop=' + crop + ',' : '') + `scale=${W}:${W}:flags=area`;
    // Großbuchstabe am Anfang = ambientCG, sonst Poly Haven
    const A = /^[A-Z]/.test(id), f = (a, b) => A ? path.join(ACG, id, id + '_1K-JPG_' + b + '.jpg') : path.join(PH, id + '_' + a + '.jpg'), opt = q => fs.existsSync(q) ? raw(q, vf) : null;
    const d = raw(f('diff', 'Color'), vf), n = raw(f('nor', 'NormalGL'), vf), r = raw(f('rough', 'Roughness'), vf), hh = opt(f('disp', 'Displacement'));
    const t = new Tile();
    if (hh) { // Höhe auf 0..1 spreizen, Ausreißer kappen
      const hist = new Uint32Array(256); for (let i = 0; i < N; i++) hist[hh[i * 3]]++;
      let lo = 0, hi = 255, s = 0; while ((s += hist[lo]) < N * 0.01) lo++; s = 0; while ((s += hist[hi]) < N * 0.01) hi--;
      t.h = new Float32Array(N); for (let i = 0; i < N; i++) t.h[i] = cl((hh[i * 3] - lo) / Math.max(24, hi - lo));
    }
    for (let i = 0; i < N; i++) t.put(i, [d[i * 3], d[i * 3 + 1], d[i * 3 + 2]], n[i * 3] / 127.5 - 1, n[i * 3 + 1] / 127.5 - 1, 1 - r[i * 3] / 255);
    cache[key] = t;
  }
  return cache[key].copy();
}
function blurL(L, r) { // kachelbarer Kastenfilter, zweimal
  let a = L;
  for (let p = 0; p < 2; p++) for (const dir of [0, 1]) {
    const b = new Float32Array(N);
    for (let j = 0; j < W; j++) {
      let s = 0; const at = i => dir ? wr(i) * W + j : j * W + wr(i);
      for (let i = -r; i <= r; i++) s += a[at(i)];
      for (let i = 0; i < W; i++) { b[at(i)] = s / (2 * r + 1); s += a[at(i + r + 1)] - a[at(i - r)]; }
    }
    a = b;
  }
  return a;
}
// Farbe angleichen: Mittelwert auf Zielfarbe, Flecken glätten, Kontrast, Relief, Glanz
function grade(t, target, o = {}) {
  const { con = 1, chroma = 0.6, flat = 0.6, rel = 1.3, gloss = 0.4, gmin = 0.02 } = o, T = typeof target === 'string' ? hx(target) : target;
  const m = [0, 0, 0], L = new Float32Array(N);
  for (let i = 0; i < N; i++) { const c = t.get(i); for (let k = 0; k < 3; k++) m[k] += c[k] / N; L[i] = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11; }
  const Lm = m[0] * 0.3 + m[1] * 0.59 + m[2] * 0.11, B = blurL(L, W >> 3);
  for (let i = 0; i < N; i++) {
    const c = t.get(i), l = Math.max(2, L[i] - (B[i] - Lm) * flat), f = Math.pow(l / Lm, con);
    const o3 = [0, 1, 2].map(k => { const ch = (c[k] / m[k]) / (L[i] / Lm || 1); return cl(T[k] * f * (1 + (ch - 1) * chroma), 0, 250); });
    t.put(i, o3, t.nx[i] * rel, t.ny[i] * rel, cl(gmin + t.g[i] * gloss));
  }
  return t;
}
// Echte Fotofarben behalten: nur Helligkeit und Farbstich sanft (Anteil amt) zur Zielfarbe ziehen
function nat(t, target, amt = 0.4, o = {}) {
  const { con = 1, flat = 0.45, rel = 1.3, gloss = 0.45, gmin = 0.02, sat = 1, cav = 0.3 } = o, T = hx(target), m = [0, 0, 0], L = new Float32Array(N);
  for (let i = 0; i < N; i++) { const c = t.get(i); for (let k = 0; k < 3; k++) m[k] += c[k] / N; L[i] = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11; }
  const Lm = m[0] * 0.3 + m[1] * 0.59 + m[2] * 0.11, B = blurL(L, W >> 3), g = [0, 1, 2].map(k => 1 + (T[k] / m[k] - 1) * amt);
  for (let i = 0; i < N; i++) {
    const c = t.get(i), l = Math.max(1, L[i]), f = Math.max(2, l - (B[i] - Lm) * flat) / l * Math.pow(l / Lm, con - 1) * (t.h ? 1 - cav + cav * Math.min(1, t.h[i] * 1.6) : 1);
    t.put(i, [0, 1, 2].map(k => cl((l + (c[k] - l) * sat) * g[k] * f, 0, 250)), t.nx[i] * rel, t.ny[i] * rel, cl(gmin + t.g[i] * gloss));
  }
  return t;
}
// Rauschen, kachelbar
function noise(cells, sd) {
  const g = new Float32Array(cells * cells); const s0 = seed; seed = sd * 7919 + cells; for (let i = 0; i < g.length; i++) g[i] = rnd(); seed = s0;
  return (x, y) => { x = wr(x) * cells / W; y = wr(y) * cells / W; const a = x | 0, b = y | 0; let u = x - a, v = y - b; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const a1 = (a + 1) % cells, b1 = (b + 1) % cells; const p = g[b * cells + a], q = g[b * cells + a1], r = g[b1 * cells + a], s = g[b1 * cells + a1]; return p + (q - p) * u + (r - p) * v + (p - q - r + s) * u * v; };
}
function fbm(cells, sd, oct = 4) { const ns = []; for (let o = 0; o < oct; o++) ns.push(noise(cells << o, sd + o * 13)); return (x, y) => { let v = 0, a = 0.5, t = 0; for (const n of ns) { v += n(x, y) * a; t += a; a *= 0.55; } return v / t; }; }
// Normale aus einer Höhenfunktion zur vorhandenen addieren
function relief(t, h, str) {
  const H = new Float32Array(N); t.each((x, y, i) => { H[i] = h(x, y, i); });
  t.each((x, y, i) => { t.nx[i] -= (H[y * W + wr(x + 1)] - H[y * W + wr(x - 1)]) * str; t.ny[i] += (H[wr(y + 1) * W + x] - H[wr(y - 1) * W + x]) * str; });
  return t;
}
// ---------- Körper mit Tiefenpuffer (Zweige, Beeren, Pilze ...) ----------
function solid(t, x0, y0, x1, y1, f, tile) { for (let y = Math.floor(y0); y <= y1; y++) for (let x = Math.floor(x0); x <= x1; x++) { if (!tile && (x < 0 || y < 0 || x >= W || y >= W)) continue; const i = wr(y) * W + wr(x), r = f(x, y); if (!r || r.z < t.z[i]) continue; t.z[i] = r.z; const lit = 0.62 + 0.38 * cl(0.5 + r.ny * 0.6 - r.nx * 0.2); t.put(i, mul(r.c, lit), r.nx * 0.8, r.ny * 0.8, r.g); } }
// Stab: von p nach q mit Radien, Farbe c (oder Funktion entlang/quer), z = Grundhöhe
function rod(t, p, q, r0, r1, c, z = 0, g = 0.08, tile) {
  const dx = q[0] - p[0], dy = q[1] - p[1], L2 = dx * dx + dy * dy || 1, R = Math.max(r0, r1);
  solid(t, Math.min(p[0], q[0]) - R, Math.min(p[1], q[1]) - R, Math.max(p[0], q[0]) + R, Math.max(p[1], q[1]) + R, (x, y) => {
    const u = cl(((x - p[0]) * dx + (y - p[1]) * dy) / L2), ex = x - p[0] - dx * u, ey = y - p[1] - dy * u, r = r0 + (r1 - r0) * u, d = Math.hypot(ex, ey);
    if (d > r) return null; const h = Math.sqrt(Math.max(0, r * r - d * d));
    return { z: z + h, nx: ex / (r + 1), ny: -ey / (r + 1), c: typeof c === 'function' ? c(u, (ex * dy - ey * dx) / Math.sqrt(L2) / r, x, y) : c, g };
  }, tile);
}
// Ellipsoid (gedreht)
function ball(t, cx, cy, rx, ry, c, z = 0, g = 0.2, ang = 0, tile) {
  const R = Math.max(rx, ry), co = Math.cos(ang), si = Math.sin(ang);
  solid(t, cx - R, cy - R, cx + R, cy + R, (x, y) => { const a = x - cx, b = y - cy, u = (a * co + b * si) / rx, v = (-a * si + b * co) / ry, d = u * u + v * v; if (d > 1) return null; return { z: z + Math.sqrt(1 - d) * Math.min(rx, ry), nx: u * co - v * si, ny: -(u * si + v * co), c: typeof c === 'function' ? c(u, v, x, y) : c, g }; }, tile);
}
function curve(t, pts, r0, r1, c, z, g, tile) { for (let i = 0; i < pts.length - 1; i++) { const n = pts.length - 1; rod(t, pts[i], pts[i + 1], r0 + (r1 - r0) * i / n, r0 + (r1 - r0) * (i + 1) / n, c, z, g, tile); } }
// ---------- Ausgeschnittene Blätter ----------
const sprC = {};
function sprites(id) {
  if (sprC[id]) return sprC[id];
  const f = k => raw(path.join(ACG, id, `${id}_1K-JPG_${k}.jpg`), 'scale=1024:1024:flags=area'), X = 1024;
  const c = f('Color'), o = f('Opacity'), n = f('NormalGL'), lab = new Int32Array(X * X), out = [];
  for (let s = 0; s < X * X; s++) {
    if (lab[s] || o[s * 3] < 100) continue;
    const st = [s]; lab[s] = out.length + 1; let x0 = X, x1 = 0, y0 = X, y1 = 0, cnt = 0;
    while (st.length) { const p = st.pop(), x = p % X, y = (p / X) | 0; cnt++; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = x + a, v = y + b, q = v * X + u; if (u >= 0 && v >= 0 && u < X && v < X && !lab[q] && o[q * 3] >= 100) { lab[q] = lab[s]; st.push(q); } } }
    out.push({ lab: lab[s], x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1, cnt });
  }
  const list = out.filter(s => s.cnt > 1500);
  for (const s of list) { s.at = (u, v) => { const x = Math.round(s.x0 + u * (s.w - 1)), y = Math.round(s.y0 + v * (s.h - 1)), i = y * X + x; if (u < 0 || v < 0 || u > 1 || v > 1 || lab[i] !== s.lab) return null; return [c[i * 3], c[i * 3 + 1], c[i * 3 + 2], n[i * 3] / 127.5 - 1, n[i * 3 + 1] / 127.5 - 1]; }; }
  return (sprC[id] = list);
}
// Blatt zeichnen: Anker (ax, ay im Blatt 0..1) liegt auf (cx, cy); tint(c, u, v) → Farbe
function leaf(t, s, cx, cy, ang, h, tint, z, { ax = 0.5, ay = 0.5, tile = false, g = 0.25, tilt = [0, 0], wide = 1 } = {}) {
  const w = h * s.w / s.h * wide, R = Math.hypot(Math.max(ax, 1 - ax) * w, Math.max(ay, 1 - ay) * h), co = Math.cos(ang), si = Math.sin(ang);
  for (let y = Math.floor(cy - R); y <= cy + R; y++) for (let x = Math.floor(cx - R); x <= cx + R; x++) {
    if (!tile && (x < 0 || y < 0 || x >= W || y >= W)) continue;
    const a = x - cx, b = y - cy, p = s.at((a * co + b * si) / w + ax, (-a * si + b * co) / h + ay); if (!p) continue;
    const i = wr(y) * W + wr(x); if (z < t.z[i]) continue; t.z[i] = z;
    t.put(i, tint([p[0], p[1], p[2]], x, y), (p[3] * co + p[4] * si) * 0.9 + tilt[0], (-p[3] * si + p[4] * co) * 0.9 + tilt[1], g);
  }
}
// ---------- Bausteine ----------
const recolor = (T, k = 1) => c => { const l = (c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11) / 130; return mix(c, mul(T, l), k).map(v => cl(v, 0, 250)); };
// Laubblock: Blätter in Schichten, hinten dunkel, vorne hell, mit Lücken
function foliage(ids, tints, { n = 150, h = [95, 135], holes = 0.0, bg = null, pick = null } = {}) {
  const t = new Tile(), sp = ids.flatMap(sprites);
  if (bg) { const k = fbm(6, 77, 3); t.each((x, y, i) => { if (k(x, y) > holes) t.put(i, mul(hx(bg), 0.7 + k(x, y) * 0.6), 0, 0, 0.02); }); }
  for (let i = 0; i < n; i++) {
    const d = i / n, sh = 0.26 + 0.66 * Math.pow(d, 0.9), T = tints[Math.floor(rnd() * tints.length)], rc = recolor(hx(T), 0.7), v = rr(0.8, 1.16);
    leaf(t, sp[Math.floor(rnd() * sp.length)], rr(0, W), rr(0, W), rr(0, 6.283), rr(h[0], h[1]), c => mul(rc(c), sh * v), i, { tile: true, tilt: [rr(-0.35, 0.35), rr(-0.25, 0.45)], g: 0.22 });
  }
  if (pick) pick(t, n);
  // Schlagschatten der oberen Blätter
  const a = new Float32Array(N); for (let i = 0; i < N; i++) a[i] = t.a[i] ? t.z[i] / n : 0;
  const b = blurL(a, 9); for (let i = 0; i < N; i++) if (t.a[i]) t.a[i] = 0.7 + 0.3 * Math.max(0, a[i]); for (let i = 0; i < N; i++) { const f = cl(1 - (b[i] - a[i]) * 1.5, 0.5, 1.08); t.c[i * 3] *= f; t.c[i * 3 + 1] *= f; t.c[i * 3 + 2] *= f; }
  return t;
}
const crossPlant = f => () => { const t = new Tile(); f(t); return t; };
// Halme aus Fotos, von unten aufgefächert
function blades(t, n, tint, hh, spread = 0.5, ids = ['Foliage001', 'Foliage006', 'Foliage008']) {
  const sp = ids.flatMap(sprites).filter(s => s.h / s.w > 4.2);
  for (let i = 0; i < n; i++) { const x = rr(60, W - 60), a = (x / W - 0.5) * spread * 1.6 + rr(-0.22, 0.22), h = rr(hh[0], hh[1]), sh = 0.6 + 0.5 * i / n, rc = recolor(hx(tint[Math.floor(rnd() * tint.length)]), 0.7); leaf(t, sp[Math.floor(rnd() * sp.length)], x, W + 8, a, h, (c, px, py) => mul(rc(c), sh * (0.55 + 0.5 * cl((W - py) / (h * 0.7)))), i, { ax: 0.5, ay: 1, wide: 1.05, g: 0.2, tilt: [a * 0.5, 0.15] }); }
}
// Büschel aus Blättern mit runder Silhouette
function shrub(t, id, tints, n, rx = 215, ry = 220, cy = 290, h = [80, 115]) {
  const sp = [].concat(id).flatMap(sprites);
  for (let i = 0; i < 7; i++) rod(t, [W / 2 + rr(-14, 14), W], [W / 2 + (i - 3) * 52, rr(200, 330)], 7, 3, mul(hx('#6b4a30'), rr(0.7, 1)), -500);
  for (let i = 0; i < n; i++) { const a = rr(0, 6.283), d = Math.sqrt(rnd()) * (1 - 0.2 * i / n), x = W / 2 + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d, up = cl(1 - (y - 70) / 500, 0.3, 1), sh = (0.4 + 0.55 * i / n) * (0.6 + 0.55 * up), rc = recolor(hx(tints[Math.floor(rnd() * tints.length)]), 0.75); leaf(t, sp[Math.floor(rnd() * sp.length)], x, y, Math.atan2(y - cy - 90, x - W / 2) + 1.57 + rr(-0.7, 0.7), rr(h[0], h[1]), c => mul(rc(c), sh), i, { tilt: [Math.cos(a) * d * 0.5, -Math.sin(a) * d * 0.4 + 0.15] }); }
}
// Seitenfläche: unten Erde, oben Überhang aus Gras, Schnee oder Moos (2 Blöcke breit, 1 hoch)
function side(baseId, baseCol, top, o) {
  const t = nat(photo(baseId, '1024:512:0:200'), baseCol, 0.4, o.base || {}), tp = top.copy(), k = fbm(8, 31, 3), H = new Float32Array(N), len = new Float32Array(W);
  for (let x = 0; x < W; x++) len[x] = o.len * (0.7 + 0.6 * k(x, 40));
  if (o.blades) {
    // einzelne Halme hängen über die Kante
    const z = new Float32Array(N);
    for (let b = 0; b < 1500; b++) {
      const x = rr(0, W), l = len[x | 0] * rr(0.55, 1.5) + 10, bend = rr(-12, 12), w = rr(1.1, 2.6), v = rr(0.62, 1.12), col = tp.get(wr((rnd() * W) | 0) * W + ((rnd() * W) | 0)), base = mix(hx(o.col), col, 0.5);
      for (let y = 0; y < l; y++) { const u = y / l, cx = x + bend * u * u, ww = w * (1 - u * u); for (let q = Math.floor(cx - ww); q <= cx + ww; q++) { const i = y * W + wr(q); if (b < z[i]) continue; z[i] = b; const e = (q - cx) / (ww + 0.5); t.put(i, mul(base, v * (1.05 - 0.4 * u) * (1 - 0.25 * Math.abs(e))), e * 0.5, 0.15, 0.08); H[i] = 1; } }
    }
  } else t.each((x, y, i) => { const e = len[x] - y; if (e > 0) { const f = sm(0, 16, e); const c = tp.get(i); t.put(i, mul(c, 0.8 + 0.2 * f), tp.nx[i], tp.ny[i] - (1 - f) * 0.7, tp.g[i]); H[i] = 1; } });
  // Schatten unter dem Überhang
  const B = blurL(H, 12); t.each((x, y, i) => { if (!H[i] && y < W * 0.75) { const f = 1 - 0.55 * cl(B[i] * 1.6); for (let c = 0; c < 3; c++) t.c[i * 3 + c] *= f; } });
  return t;
}
// Baumscheibe mit Jahresringen, außen Rinde
function rings(woodCol, darkCol, barkId, barkCol) {
  const bark = nat(photo(barkId, '512:512:0:0'), barkCol, 0.5), t = grade(photo('weathered_brown_planks', '256:256:300:60'), woodCol, { con: 0.45, chroma: 0.2, rel: 0.3 }), n = fbm(4, 9, 4), n2 = fbm(16, 5, 3), dk = hx(darkCol), wd = hx(woodCol);
  const H = new Float32Array(N);
  t.each((x, y, i) => {
    const a = x - 250, b = y - 262, an = Math.atan2(b, a), d = Math.hypot(a, b) + (n(x, y) - 0.5) * 46, e = Math.max(Math.abs(x - 255.5), Math.abs(y - 255.5)) + (n2(x, y) - 0.5) * 20;
    if (e > 226) { const f = sm(226, 236, e); H[i] = 0.6 + f * 0.4; const c = bark.get(i); t.put(i, mul(c, 0.55 + 0.45 * f), bark.nx[i], bark.ny[i], 0.03); return; }
    const rg = 0.5 + 0.5 * Math.sin(d * 0.55 + Math.sin(d * 0.05) * 3), cr = Math.pow(Math.abs(Math.sin(an * 1.5 + 0.6 + n(x, y) * 1.1)), 1400) * sm(10, 90, d) * sm(215, 150, d);
    const c = mix(mix(wd, dk, 0.15 + 0.45 * Math.pow(rg, 2.5) + 0.2 * sm(120, 0, d)), [30, 18, 10], cr * 0.75), g = t.get(i), l = (g[0] + g[1] + g[2]) / (wd[0] + wd[1] + wd[2]);
    H[i] = 0.5 - rg * 0.12 - cr * 0.5; t.put(i, mul(c, 0.75 + 0.25 * l), t.nx[i], t.ny[i], 0.06);
  });
  return relief(t, (x, y, i) => H[i], 1.6);
}
// Erz: Stein mit eingewachsenen Körpern, in jedem Viertel mindestens eine Gruppe
function ore(base, draw) { const t = base.copy(); for (let q = 0; q < 4; q++) for (let k = 0; k < 2; k++) { const cx = (q & 1) * 256 + rr(50, 206), cy = (q >> 1) * 256 + (k ? rr(140, 215) : rr(40, 110)); for (let i = 0; i < 26; i++) { const a = rr(0, 6.28), d = rr(26, 44); ball(t, cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.8, rr(8, 15), rr(6, 12), mul(hx('#4a4642'), rr(0.7, 1.1)), -20, 0.05, a, true); } draw(t, cx, cy); } return t; }
// Holz mit Beschlägen: Truhe
function bands(t, rects, col, g = 0.45) { const n = fbm(16, 3, 3); for (const [x0, y0, x1, y1] of rects) for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = y * W + x, e = Math.min(x - x0, x1 - 1 - x, y - y0, y1 - 1 - y), f = sm(0, 7, e); t.put(i, mul(hx(col), (0.7 + 0.35 * f) * (0.75 + 0.5 * n(x, y))), x - x0 < 6 ? -0.5 : x1 - x < 7 ? 0.5 : 0, y - y0 < 6 ? 0.5 : y1 - y < 7 ? -0.5 : 0, g); } return t; }
function rivet(t, x, y) { ball(t, x, y, 9, 9, hx('#a49a88'), 50, 0.6); }
const petals = (t, x, y, r, n, col, core, z) => { const a0 = rr(0, 6); for (let i = 0; i < n; i++) { const a = a0 + i / n * 6.283; ball(t, x + Math.cos(a) * r * 0.58, y + Math.sin(a) * r * 0.58, r * 0.46, r * (n > 7 ? 0.16 : 0.32), (u, v) => mul(hx(col), 0.82 + 0.2 * (u + 1) / 2 - 0.12 * Math.abs(v)), z + rr(0, 3), 0.12, a); } ball(t, x, y, r * 0.26, r * 0.26, (u, v) => mul(hx(core), 0.8 + 0.4 * rnd()), z + r * 0.3, 0.1); };
function twigs(t, n, cols, f, tile) { for (let i = 0; i < n; i++) { const [x, y, a, l] = f(i, n), c = mul(hx(cols[Math.floor(rnd() * cols.length)]), rr(0.65, 1.15) * (0.5 + 0.55 * i / n)), b = rr(-0.25, 0.25), pts = []; for (let k = 0; k <= 5; k++) { const u = k / 5 - 0.5; pts.push([x + Math.cos(a + b * u) * l * u, y + Math.sin(a + b * u) * l * u]); } curve(t, pts, rr(4, 7), rr(2, 4), c, i * 0.6, 0.06, tile); } return t; }

// ---------- Rezepte: Name → [Abbildung, Funktion] ----------
// Abbildung: 0 = eine Kachel je Block, 1 = über 2 Blöcke in Weltkoordinaten, 2 = waagrecht über 2 Blöcke
const stone = () => nat(photo('rock_boulder_dry'), '#8b8984', 0.5, { con: 1.2, rel: 1.4 });
const dirt = () => nat(photo('forest_ground_04'), '#74583f', 0.5, { con: 1.1, rel: 1.3 });
const grass = () => nat(photo('Ground037'), '#5e6c38', 0.65, { con: 1.2, flat: 0.35, rel: 1.4, gloss: 0.3, sat: 0.82 });
const swamp = () => nat(photo('brown_mud_leaves_01'), '#585c36', 0.4, { con: 1.05, flat: 0.3, gloss: 0.6 });
const snow = () => nat(photo('Snow014'), '#bcc4cf', 0.9, { con: 0.9, flat: 0.5, rel: 1.6, gloss: 0.7, cav: 0.1 });
const glowmoss = () => { const t = grade(photo('leafy_grass'), '#1f6a62', { con: 1.3, chroma: 0.3, rel: 1.4 }), n = noise(48, 4); for (let i = 0; i < 170; i++) ball(t, rr(0, W), rr(0, W), rr(2, 4.5), rr(2, 4.5), hx('#8ff8e0'), 0, 0.4, 0, true); void n; return t; };
const plankG = (col, o = {}, id = 'weathered_brown_planks') => nat(photo(id), col, 0.65, Object.assign({ flat: 0.3, rel: 1.6, gloss: 0.5 }, o));
const HD = {}; { const { data } = buildAtlasData(), r = buildHD(data, TEX_NAMES, TSZ, S); TEX_NAMES.forEach((n, i) => { HD[n] = i; }); HD._ = r; }
// alte, berechnete Textur als Ausgangsbild
const old = name => () => { const t = new Tile(), o = HD[name] * S * S * 4; t.each((x, y, i) => { const k = o + ((S - 1 - (y >> 1)) * S + (x >> 1)) * 4; t.put(i, [HD._.albedo[k], HD._.albedo[k + 1], HD._.albedo[k + 2]], HD._.normal[k] / 127.5 - 1, HD._.normal[k + 1] / 127.5 - 1, HD._.normal[k + 3] / 255, HD._.albedo[k + 3] / 255); }); return t; };
const glowTree = () => { const t = grade(photo('bark_willow_02'), '#3a4a5c', { con: 1.2, chroma: 0.2 }), n = fbm(4, 21, 3); t.each((x, y, i) => { const v = Math.abs(n(x, y * 0.35) - 0.5); if (v < 0.018) t.put(i, mix(t.get(i), hx('#6ff0e0'), 1 - v / 0.018), t.nx[i], t.ny[i], 0.4); }); return t; };
const slab = (col, o) => { const t = grade(photo('rock_boulder_dry', '512:512:256:256'), col, Object.assign({ con: 0.5, chroma: 0.3, rel: 0.6, gloss: 0.5 }, o)); t.each((x, y, i) => { const e = Math.min(x, y, W - 1 - x, W - 1 - y), f = 0.6 + 0.4 * sm(0, 14, e); for (let c = 0; c < 3; c++) t.c[i * 3 + c] *= f; if (e < 12) { if (x < 12) t.nx[i] -= 0.5; if (x > W - 13) t.nx[i] += 0.5; if (y < 12) t.ny[i] += 0.5; if (y > W - 13) t.ny[i] -= 0.5; } }); return t; };
const shrineSide = lit => () => { const t = slab('#8d877a'), c = lit ? hx('#ffd98a') : hx('#4b463c'), P = [[256, 90, 256, 420], [256, 170, 170, 110], [256, 170, 342, 110], [256, 260, 150, 190], [256, 260, 362, 190], [180, 420, 332, 420]]; t.each((x, y, i) => { let d = 1e9; for (const [a, b, e, f] of P) { const dx = e - a, dy = f - b, u = cl(((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy)); d = Math.min(d, Math.hypot(x - a - dx * u, y - b - dy * u)); } if (d < 13) t.put(i, mul(c, lit ? 1.05 - d * 0.03 : 0.9), 0, 0, lit ? 0.6 : 0.05); else if (d < 21) for (let k = 0; k < 3; k++) t.c[i * 3 + k] *= 0.55; }); return t; };
const ST = stone();
// Risse beim Abbauen: gezackte Linien von der Mitte aus
const cracks = k => () => { const t = new Tile(); seed = 4711; const go = (x, y, a, l, r, d) => { for (let s = 0; s < l; s++) { const b = a + rr(-0.75, 0.75), q = [x + Math.cos(b) * 26, y + Math.sin(b) * 26]; rod(t, [x, y], q, r, r * 0.85, [18, 15, 13], 0, 0); x = q[0]; y = q[1]; r *= 0.88; if (d < 2 && rnd() < 0.4) go(x, y, a + (rnd() < 0.5 ? 1 : -1) * rr(0.6, 1.1), l - s - 1, r * 0.8, d + 1); } }; for (let i = 0; i < 4 + k * 2; i++) go(256, 256, i * 2.4, 3 + k * 2.6, 5 + k * 1.6, 0); return t; };
const G1 = ['#587634', '#66843c', '#48622c'], T3C = {
  crack0: [0, cracks(0)], crack1: [0, cracks(1)], crack2: [0, cracks(2)], crack3: [0, cracks(3)],
  dirt: [1, dirt], grass_top: [1, grass], stone: [1, stone], sand: [1, () => nat(photo('Ground080'), '#c4ae82', 0.6, { rel: 1.0, flat: 0.95, con: 0.75, cav: 0.06 })],
  grass_side: [2, () => side('forest_ground_04', '#74583f', grass(), { len: 80, blades: true, col: '#62762f' })],
  deeprock: [1, () => nat(photo('Rock050'), '#55555c', 0.6, { con: 1.25, rel: 1.5, gloss: 0.5 })],
  bedrock: [1, () => grade(photo('rock_face_03'), '#2c2a30', { con: 1.6, chroma: 0.2, rel: 2, gloss: 0.3 })],
  gravel: [1, () => nat(photo('ganges_river_pebbles'), '#86807a', 0.5)],
  mud: [1, () => nat(photo('brown_mud_02'), '#4e3d2f', 0.5, { con: 1.1, rel: 1.4, gloss: 1.1, gmin: 0.12 })],
  clay: [1, () => grade(photo('brown_mud_02'), '#a39a94', { con: 0.55, chroma: 0.4, rel: 1, gloss: 0.5 })],
  snow: [1, snow], snow_side: [2, () => side('forest_ground_04', '#74583f', snow(), { len: 130 })],
  ice: [1, () => nat(photo('Ice003'), '#8fb4c8', 0.6, { con: 0.8, flat: 0.5, rel: 0.7, gloss: 0.3, gmin: 0.65, cav: 0 })],
  oak_side: [1, () => nat(photo('Bark014'), '#6b5846', 0.45, { con: 1.15, rel: 1.5 })],
  pine_side: [1, () => nat(photo('pine_bark'), '#75523e', 0.6, { con: 1.1, rel: 1.5 })],
  cherry_side: [1, () => nat(photo('sakura_bark'), '#74564e', 0.6, { con: 1.15, rel: 1.5, gloss: 0.6 })],
  rot_side: [1, () => nat(photo('Bark016'), '#5c5438', 0.3, { con: 1.15, rel: 1.5 })],
  glow_side: [1, glowTree],
  birch_side: [1, () => { const t = nat(photo('Bark009'), '#cbc6b6', 0.6, { con: 0.9, sat: 0.5, rel: 1.3 }); for (let i = 0; i < 34; i++) { const x = rr(0, W), y = rr(0, W), l = rr(12, 48), h = rr(2, 6); for (let q = -l; q <= l; q++) { const e = h * Math.sqrt(1 - (q / l) ** 2) * (0.85 + 0.25 * Math.sin(q * 0.31 + i)); for (let v = -e; v <= e; v++) { const k = wr(Math.round(y + v)) * W + wr(Math.round(x + q)); t.put(k, mul(hx('#2e2a28'), rr(0.8, 1.3)), 0, v / h * 0.6, 0.03); } } } return t; }],
  oak_top: [0, () => rings('#c39a68', '#8a6238', 'Bark014', '#5f4e3e')], pine_top: [0, () => rings('#c9a06a', '#96683a', 'pine_bark', '#5e4030')], birch_top: [0, () => rings('#dcc49a', '#ae8c5c', 'Bark009', '#c4c0b6')],
  cherry_top: [0, () => rings('#c98d72', '#96543e', 'sakura_bark', '#5e3e3a')], rot_top: [0, () => rings('#8a7452', '#4c3c28', 'Bark016', '#4c4630')], glow_top: [0, () => rings('#7f9aa8', '#5af0e0', 'bark_willow_02', '#34424f')],
  plank: [1, () => plankG('#a5825a', {}, 'raw_plank_wall')], darkplank: [1, () => plankG('#5e4230')], lightplank: [1, () => plankG('#cdb48c', { con: 0.8 }, 'raw_plank_wall')], platform: [1, () => plankG('#9a7248')],
  swamp_top: [1, swamp], swamp_side: [2, () => side('brown_mud_02', '#4e3d2f', swamp(), { len: 62, blades: true, col: '#525c30', base: { gloss: 0.9 } })],
  glowmoss_top: [1, glowmoss], glowmoss_side: [2, () => side('brown_mud_dry', '#5e4a3c', glowmoss(), { len: 90, blades: true, col: '#2c8a7e' })],
  brick: [1, () => nat(photo('castle_brick_02_red'), '#96604c', 0.35, { rel: 1.5 })],
  stonebrick: [1, () => nat(photo('stone_brick_wall_001'), '#85827c', 0.7, { con: 1.15, rel: 1.5 })],
  mossbrick: [1, () => nat(photo('mossy_cobblestone'), '#747862', 0.4, { rel: 1.5 })],
  mossstone: [1, () => nat(photo('Rock063'), '#70744e', 0.4, { rel: 1.4 })],
  sandstone: [1, () => nat(photo('sandstone_blocks_05'), '#c9ae7e', 0.6, { rel: 1.5 })],
  sandstone_top: [0, () => slab('#d2b684', { con: 0.7 })], smoothstone: [0, () => slab('#9d9b96')],
  amber: [1, () => ore(nat(photo('rock_boulder_dry'), '#7d7a74', 0.5, { con: 1.2 }), (t, x, y) => { for (let i = 0; i < 7; i++) ball(t, x + rr(-24, 24), y + rr(-18, 18), rr(13, 24), rr(11, 19), (u, v) => mix(hx('#d8700c'), hx('#ffd060'), cl(0.55 - v * 0.5 - u * 0.25)), 10 + i, 0.85, rr(0, 3), true); })],
  iron: [1, () => ore(stone(), (t, x, y) => { for (let i = 0; i < 9; i++) ball(t, x + rr(-28, 28), y + rr(-20, 20), rr(9, 20), rr(8, 16), mix(hx('#c98f66'), hx('#8f8078'), rnd()), 6 + i, 0.6, rr(0, 3), true); })],
  crystal: [1, () => ore(nat(photo('Rock050'), '#50505a', 0.6, { con: 1.2 }), (t, x, y) => { for (let i = 0; i < 9; i++) { const a = -1.57 + rr(-1.2, 1.2), l = rr(34, 62), r = rr(8, 14); rod(t, [x + rr(-12, 12), y + 18], [x + Math.cos(a) * l, y + 18 + Math.sin(a) * l], r, 1.5, (u, s) => mix(s > 0.15 ? hx('#3a9ae0') : hx('#bff4ff'), [255, 255, 255], u * 0.3), 14 + i, 0.95, true); } })],
  leaves: [0, () => foliage(['LeafSet016'], ['#56722f', '#64803a', '#475f29', '#748a42'], { bg: '#1c2c10', holes: 0.4, n: 170 })],
  birchleaf: [0, () => foliage(['LeafSet014'], ['#7f9240', '#92a24c', '#6b8038'], { bg: '#2c3a14', holes: 0.44, n: 190, h: [75, 105] })],
  autumnleaf: [0, () => foliage(['LeafSet027'], ['#b87c34', '#a85a2c', '#c0983e', '#8a4224'], { bg: '#3a1e0c', holes: 0.42, n: 170, h: [95, 130] })],
  pineleaf: [0, () => foliage(['LeafSet019'], ['#40613a', '#335236', '#4f7042'], { bg: '#122014', holes: 0.4, n: 150, h: [85, 130] })],
  cherryleaf: [0, () => foliage(['LeafSet014'], ['#8aa24a', '#7a9440'], { bg: '#4a2a34', holes: 0.36, n: 40, h: [70, 95], pick: (t, n) => { for (let i = 0; i < 190; i++) { const x = rr(0, W), y = rr(0, W), r = rr(24, 36), c = mul(mix(hx('#f4a8c4'), hx('#ffe2ec'), rnd()), 0.55 + 0.48 * i / 190); for (let a = rr(0, 6), k = 0; k < 5; k++, a += 1.2566) ball(t, x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.46, r * 0.36, (u, v) => mix(c, hx('#d8587c'), cl(0.35 - u * 0.5) * 0.6), n + i * 14, 0.12, a, true); ball(t, x, y, r * 0.16, r * 0.16, hx('#e8c050'), n + i * 14 + 12, 0.1, 0, true); } for (let i = 0; i < N; i++) if (t.z[i] > n) t.z[i] = n * (0.5 + 0.5 * (t.z[i] - n) / 2700); } })],
  glowleaf: [0, () => foliage(['LeafSet022'], ['#1f8a8a', '#2aa8a0', '#256a9a', '#7af0e0'], { bg: '#0c2630', holes: 0.4, n: 170, h: [80, 120] })],
  tallgrass: [0, crossPlant(t => blades(t, 170, ['#64803a', '#728c44', '#546e30', '#93965a', '#a39a68'], [190, 490], 0.7))],
  fern: [0, crossPlant(t => { const sp = sprites('LeafSet019').filter(s => s.w > 300); for (let i = 0; i < 13; i++) { const a = (i % 7 - 3) * 0.34 + rr(-0.1, 0.1), rc = recolor(hx(['#5f8240', '#6d9048', '#4f7034'][i % 3]), 0.85), sh = 0.65 + 0.35 * i / 13; leafUp(t, sp[i % sp.length], W / 2 + a * 40, W + 4, a, rr(330, 470), c => mul(rc(c), sh), i); } })],
  glowfern: [0, crossPlant(t => { const sp = sprites('LeafSet019').filter(s => s.w > 300); for (let i = 0; i < 9; i++) { const a = (i % 5 - 2) * 0.42 + rr(-0.1, 0.1), rc = recolor(hx(i % 2 ? '#58f0dc' : '#2fb8c0'), 1); leafUp(t, sp[i % sp.length], W / 2 + a * 40, W + 4, a, rr(300, 440), c => mul(rc(c), 1.1), i); } })],
  bush: [0, crossPlant(t => shrub(t, ['LeafSet022'], G1, 150))],
  berrybush: [0, crossPlant(t => { shrub(t, ['LeafSet014'], ['#4a6a30', '#567636', '#3c5828'], 140, 215, 200, 300); for (let i = 0; i < 17; i++) { const x = rr(90, 420), y = rr(150, 440); ball(t, x, y, 17, 17, (u, v) => (u + 0.35) ** 2 + (v + 0.4) ** 2 < 0.05 ? [255, 210, 215] : mix(hx('#d41e3c'), hx('#7c0c20'), cl(0.3 + v * 0.6)), 400 + i, 0.7); } })],
  flower: [0, crossPlant(t => { blades(t, 16, ['#587634', '#66843c'], [150, 260]); const F = [[130, 170, '#e84a5a', '#f0c040', 5], [270, 95, '#fbfbf4', '#f0b828', 13], [390, 190, '#7a6af0', '#f4e070', 5], [215, 265, '#f6c83c', '#b0701c', 11], [340, 300, '#f48ab8', '#f8e080', 5]]; F.forEach(([x, y, c, k, n], i) => { curve(t, [[250 + (x - 250) * 0.35, W], [x + (250 - x) * 0.25, (y + W) / 2 + 20], [x, y]], 6, 4, hx('#5a8a34'), 60 + i, 0.1); petals(t, x, y, n > 7 ? 58 : 62, n, c, k, 120 + i * 30); }); })],
  deadbush: [0, crossPlant(t => { const br = (x, y, a, l, r, d) => { const q = [x + Math.cos(a) * l, y + Math.sin(a) * l]; rod(t, [x, y], q, r, r * 0.7, mul(hx('#8a6a44'), rr(0.7, 1.15)), d * 3, 0.05); if (d < 5) for (let i = 0; i < (d ? 2 : 6); i++) br(q[0], q[1], a + (d ? rr(-0.75, 0.75) : (i - 2.5) * 0.45), l * rr(0.68, 0.9), r * 0.7, d + 1); }; br(W / 2, W + 6, -1.57, 90, 13, 0); })],
  glowshroom: [0, crossPlant(t => { [[140, 270, 74], [300, 130, 100], [410, 330, 62], [215, 400, 46]].forEach(([x, y, r], i) => { curve(t, [[x + (256 - x) * 0.15, W + 5], [x + 6, (y + W) / 2], [x, y]], r * 0.2, r * 0.14, (u, s) => mul(hx('#c8e8f0'), 0.8 - 0.2 * s), i * 200, 0.2); solid(t, x - r, y - r, x + r, y + r * 0.35, (px, py) => { const u = (px - x) / r, v = (py - y) / (py < y ? r * 0.85 : r * 0.3), d = u * u + v * v; if (d > 1) return null; const sp = Math.sin(px * 0.13 + i) * Math.sin(py * 0.17 + i * 2) > 0.62; return { z: i * 200 + 100, nx: u * 0.9, ny: py < y ? -v * 0.9 : -0.3, c: py < y ? (sp ? hx('#d8ffff') : mix(hx('#2f8fd8'), hx('#58e4f0'), cl(-v))) : hx('#a8f4ff'), g: 0.5 }; }); }); })],
  mushroom: [0, crossPlant(t => { [[215, 230, 118], [380, 360, 66]].forEach(([x, y, r], i) => { rod(t, [x, W + 6], [x, y], r * 0.27, r * 0.2, (u, s, px) => mul(hx('#ece0cc'), 0.92 + 0.08 * Math.sin(px * 0.6)), i * 200, 0.12); solid(t, x - r, y - r, x + r, y + r * 0.3, (px, py) => { const u = (px - x) / r, v = (py - y) / (py < y ? r * 0.8 : r * 0.24), d = u * u + v * v; if (d > 1) return null; let w = false; if (py < y) for (const [a, b, q] of [[-0.5, -0.4, 0.13], [0.05, -0.72, 0.12], [0.45, -0.5, 0.14], [-0.1, -0.28, 0.12], [0.72, -0.2, 0.09], [-0.78, -0.14, 0.09], [0.3, -0.14, 0.08]]) if (Math.hypot(u - a, v - b) < q) w = true; return { z: i * 200 + 100, nx: u * 0.9, ny: py < y ? -v * 0.9 : -0.4, c: py < y ? (w ? hx('#f6efe2') : mix(hx('#8e1812'), hx('#d8382a'), cl(-v + 0.2))) : mul(hx('#d8c8ac'), 0.8 + 0.2 * Math.sin(px * 0.8)), g: w ? 0.1 : 0.6 }; }); }); })],
  heartroot: [0, crossPlant(t => { for (let i = 0; i < 9; i++) { const a = (i - 4) * 0.3, p = []; for (let k = 0; k <= 9; k++) p.push([256 + Math.sin(a) * k * 26 + Math.sin(k * 1.1 + i) * 14, W + 4 - k * (34 - Math.abs(i - 4) * 3)]); curve(t, p, 15, 4, mul(hx('#7c3034'), rr(0.7, 1.1)), i, 0.15); } for (const s of [-1, 1]) ball(t, 256 + s * 48, 190, 66, 66, (u, v) => mix(hx('#ff8a7a'), hx('#d8203c'), cl(0.5 + v * 0.6)), 60, 0.8); for (let k = 0; k < 40; k++) ball(t, 256, 200 + k * 3.4, 104 - k * 2.4, 14, mix(hx('#ff6a62'), hx('#b81434'), k / 40), 50 + k * 0.2, 0.7); })],
  lootnest: [0, crossPlant(t => { twigs(t, 230, ['#8a683e', '#6e5030', '#a88450', '#5a4228'], () => { const u = rr(-1, 1); return [256 + u * 185, 375 + rr(0, 125) - (1 - u * u) * -20 * rnd() - Math.abs(u) * 50, rr(-0.35, 0.35) + u * -0.5, rr(80, 170)]; }); [[190, 315, '#cfe0ea'], [265, 300, '#e8dcc0'], [335, 318, '#c4d8c8']].forEach(([x, y, c]) => ball(t, x, y, 44, 56, () => mul(hx(c), rnd() < 0.05 ? 0.6 : rr(0.96, 1.03)), 60, 0.4)); })],
  torch: [0, crossPlant(t => { rod(t, [256, W], [256, 190], 34, 40, (u, s, x, y) => mul(hx('#7e5836'), 0.8 + 0.3 * Math.sin(x * 0.35 + Math.sin(y * 0.04) * 3)), 0, 0.06); for (let k = 0; k < 5; k++) rod(t, [212, 240 - k * 17], [300, 228 - k * 17], 11, 11, mul(hx('#4e4030'), rr(0.8, 1.1)), 30, 0.05); flame(t, 256, 175, 62, 170, 100); })],
  campfire: [0, crossPlant(t => { for (let i = 0; i < 9; i++) ball(t, 52 + i * 51, 478 + (i % 2) * 8, 36, 28, mul(hx('#7c7a76'), rr(0.75, 1.1)), 80, 0.06); rod(t, [90, 455], [400, 395], 27, 24, (u, s, x, y) => mul(hx('#5a3e28'), 0.8 + 0.35 * Math.sin(y * 0.5 + x * 0.1)), 40, 0.05); rod(t, [425, 455], [115, 395], 27, 24, (u, s, x, y) => mul(hx('#64462c'), 0.8 + 0.35 * Math.sin(y * 0.5 - x * 0.1)), 50, 0.05); flame(t, 256, 420, 118, 330, 30); flame(t, 165, 425, 60, 190, 32); flame(t, 350, 425, 60, 210, 32); })],
  spike: [0, crossPlant(t => { [[150, 90, 58], [320, 200, 50], [430, 330, 34], [55, 310, 34]].forEach(([x, y, r], i) => rod(t, [x, W + 10], [x + 5, y], r, 3, (u, s, px, py) => mul(ST.get(cl(py | 0, 0, W - 1) * W + cl(px | 0, 0, W - 1)), 0.8 + 0.15 * Math.sin(py * 0.11 + s * 1.5)), i * 5, 0.2)); })],
  nest_top: [0, () => { const t = new Tile(); t.each((x, y, i) => t.put(i, hx('#2c2016'), 0, 0, 0.02)); return twigs(t, 620, ['#8a683e', '#6e5030', '#a88450', '#5a4228', '#b89a60'], () => { const a = rr(0, 6.283), d = 60 + Math.sqrt(rnd()) * 270; return [256 + Math.cos(a) * d, 256 + Math.sin(a) * d, a + 1.57 + rr(-0.5, 0.5), rr(70, 150)]; }, true); }],
  nest_side: [0, () => { const t = new Tile(); t.each((x, y, i) => t.put(i, hx('#2c2016'), 0, 0, 0.02)); return twigs(t, 560, ['#8a683e', '#6e5030', '#a88450', '#5a4228', '#b89a60'], () => [rr(0, W), rr(0, W), rr(-0.45, 0.45), rr(100, 210)], true); }],
  cactus_side: [0, () => { const t = grade(photo('sand_01'), '#4f8640', { con: 0.7, chroma: 0.2, rel: 0.4, gloss: 0.3, gmin: 0.15 }); t.each((x, y, i) => { const u = (x % 85.4) / 85.4 * 2 - 1, f = 0.6 + 0.5 * Math.sqrt(1 - u * u); for (let k = 0; k < 3; k++) t.c[i * 3 + k] *= f; t.nx[i] += u * 0.7; }); for (let r = 0; r < 6; r++) for (let y = 30; y < W; y += 64) { const x = 42.7 + r * 85.4, yy = y + (r % 2) * 32; ball(t, x, yy, 7, 7, hx('#d8d0a8'), 5, 0.05, 0, true); for (let a = 0; a < 6; a++) rod(t, [x, yy], [x + Math.cos(a * 1.05) * 24, yy + Math.sin(a * 1.05) * 24], 2, 1, hx('#efe6c4'), 8, 0.1, true); } return t; }],
  cactus_top: [0, () => { const t = grade(photo('sand_01'), '#5c9448', { con: 0.7, chroma: 0.2, rel: 0.4, gmin: 0.15 }); t.each((x, y, i) => { const a = Math.atan2(y - 256, x - 256), d = Math.hypot(x - 256, y - 256), u = Math.sin(a * 12), f = 0.72 + 0.28 * Math.abs(u) - 0.25 * sm(200, 330, d); for (let k = 0; k < 3; k++) t.c[i * 3 + k] *= f; t.nx[i] += -Math.sin(a) * Math.cos(a * 12) * 0.5; t.ny[i] += -Math.cos(a) * Math.cos(a * 12) * 0.5; }); for (let k = 0; k < 40; k++) { const a = k * 2.4, d = 14 + k * 5.5; rod(t, [256 + Math.cos(a) * d, 256 + Math.sin(a) * d], [256 + Math.cos(a) * (d + 24), 256 + Math.sin(a) * (d + 24)], 2, 1, hx('#efe6c4'), 5); } return t; }],
  chest_top: [0, () => { const t = grade(photo('weathered_brown_planks', '512:512:0:0'), '#8a5f38', { con: 1.1, chroma: 0.4, flat: 0.5, rel: 1.6, gloss: 0.6 }); bands(t, [[0, 0, W, 34], [0, W - 34, W, W], [0, 0, 34, W], [W - 34, 0, W, W], [100, 0, 150, W], [362, 0, 412, W]], '#5c5a58'); for (const x of [125, 387]) for (let y = 17; y < W; y += 80) rivet(t, x, y); return t; }],
  chest_side: [0, () => { const t = grade(photo('weathered_brown_planks', '512:512:0:0'), '#8a5f38', { con: 1.1, chroma: 0.4, flat: 0.5, rel: 1.6, gloss: 0.6 }); bands(t, [[0, 0, W, 34], [0, W - 34, W, W], [0, 0, 34, W], [W - 34, 0, W, W], [100, 0, 150, W], [362, 0, 412, W], [0, 180, W, 206]], '#5c5a58'); bands(t, [[210, 150, 302, 268]], '#c89a3c', 0.7); ball(t, 256, 200, 15, 15, hx('#1c1410'), 5, 0.1); rod(t, [256, 200], [256, 240], 7, 9, hx('#1c1410'), 5, 0.1); for (const x of [125, 387]) for (const y of [60, 130, 260, 350, 440]) rivet(t, x, y); return t; }],
  lantern: [0, () => { const t = new Tile(), n = fbm(4, 3, 3); t.each((x, y, i) => { const d = Math.hypot(x - 256, (y - 265) * 0.9); t.put(i, mix(hx('#fff6d0'), hx('#f09a30'), cl(d / 300 + (n(x, y) - 0.5) * 0.3)), 0, 0, 0.7); }); return bands(t, [[0, 0, W, 62], [0, W - 62, W, W], [0, 0, 56, W], [W - 56, 0, W, W], [240, 0, 272, W], [0, 240, W, 270]], '#4c4238', 0.5); }],
  glass: [0, () => { const t = new Tile(); for (let i = 0; i < 3; i++) { const o = 120 + i * 60; for (let k = 0; k < 130 - i * 34; k++) for (let w = 0; w < 9; w++) { const x = o + k, y = 330 - i * 40 - k + w; if (y >= 0 && y < W) t.put(y * W + x, [226, 240, 246], 0, 0, 1); } } return bands(t, [[0, 0, W, 26], [0, W - 26, W, W], [0, 0, 26, W], [W - 26, 0, W, W]], '#c4d6dc', 0.8); }],
  shrine_side: [0, shrineSide(true)], shrineoff_side: [0, shrineSide(false)],
  shrine_top: [0, () => { const t = slab('#8d877a'); t.each((x, y, i) => { const d = Math.hypot(x - 256, y - 256); if (d < 150) t.put(i, mix(hx('#fff4c8'), hx('#f0a040'), d / 150), 0, 0, 0.7); else if (d < 186) t.put(i, mul(hx('#5a554a'), 0.8 + 0.2 * rnd()), (x - 256) / d * 0.5, -(y - 256) / d * 0.5, 0.2); }); return t; }],
};
function leafUp(t, s, x, y, a, len, tint, z) { // Zweig mit Stiel rechts: um 90 Grad gedreht nach oben
  leaf(t, s, x, y, a + 1.5708, len * s.h / s.w, tint, z, { ax: 1, ay: 0.55, wide: 1, g: 0.2, tilt: [a * 0.4, 0.2] });
}
function flame(t, cx, y0, r, h, z) { const n = fbm(6, 50 + (cx | 0), 3); for (let y = Math.max(0, y0 - h); y < Math.min(W, y0 + r * 0.6); y++) for (let x = Math.max(0, Math.floor(cx - r * 1.2)); x < Math.min(W, cx + r * 1.2); x++) { const v = (y0 - y) / h, w = v < 0 ? Math.sqrt(Math.max(0, 1 - (v * h / (r * 0.6)) ** 2)) : Math.pow(1 - v, 0.75), u = Math.abs(x - cx - (n(x, y) - 0.5) * 90 * Math.max(0, v)) / (r * (w + 0.001)); if (u > 1 || w <= 0) continue; const i = y * W + x; if (z < t.z[i]) continue; t.z[i] = z; const k = cl(1 - u * 0.8 - Math.max(0, v) * 0.55); t.put(i, k > 0.5 ? mix(hx('#ffb63a'), hx('#fff8d8'), (k - 0.5) * 2) : mix(hx('#f0621c'), hx('#ffb63a'), k * 2), 0, 0, 0.1); } }

const i0 = (x, y) => y * W + x;
// ---------- Alles bauen ----------
const COLS = 8, ROWS = Math.ceil(TEX_NAMES.length / COLS), SW = COLS * S, SH = ROWS * S;
const col = Buffer.alloc(SW * SH * 3), nrm = Buffer.alloc(SW * SH * 3), msk = Buffer.alloc(SW * SH), modes = [];
const shard = i => path.join(OUT, '.teil' + i);
if (!PART) {
  // Auf mehrere Prozesse verteilen, danach zusammensetzen
  await Promise.all([...Array(PARTS).keys()].map(i => new Promise((ok, bad) => spawn(process.execPath, [process.argv[1], PH, ACG, OUT, String(i)], { stdio: 'inherit' }).on('exit', c => c ? bad(new Error('Teil ' + i)) : ok()))));
  for (let i = 0; i < PARTS; i++) { const b = fs.readFileSync(shard(i)); fs.unlinkSync(shard(i)); let o = 0; for (const d of [col, nrm, msk]) { for (let k = 0; k < d.length; k++) d[k] |= b[o + k]; o += d.length; } }
}
TEX_NAMES.forEach((name, li) => {
  if (!PART) { modes.push((T3C[name] || [0])[0]); return; }
  if (li % PARTS !== +PART) return;
  seed = 1000 + li * 97;
  const r = T3C[name] || [0, old(name)]; if (!T3C[name]) console.log('ohne Foto:', name);
  const t = r[1](); modes.push(r[0]);
  // Farbe unter durchsichtigen Stellen auffüllen, damit Kanten nicht dunkel werden
  const m = [0, 0, 0]; let c = 0; for (let i = 0; i < N; i++) if (t.a[i] > 0.5) { const p = t.get(i); m[0] += p[0]; m[1] += p[1]; m[2] += p[2]; c++; }
  const fill = c ? mul(m, 1 / c) : [0, 0, 0], ox = (li % COLS) * S, oy = ((li / COLS) | 0) * S;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let R = 0, G = 0, B = 0, A = 0, nx = 0, ny = 0, g = 0;
    { const i = y * W + x, a = t.a[i]; A += a; R += t.c[i * 3] * a; G += t.c[i * 3 + 1] * a; B += t.c[i * 3 + 2] * a; nx += t.nx[i] * a; ny += t.ny[i] * a; g += t.g[i] * a; }
    const q = ((oy + y) * SW + ox + x), w = A || 1, l = Math.max(1, Math.hypot(nx / w, ny / w) / 0.92);
    col[q * 3] = cl(A ? R / w : fill[0], 0, 255); col[q * 3 + 1] = cl(A ? G / w : fill[1], 0, 255); col[q * 3 + 2] = cl(A ? B / w : fill[2], 0, 255);
    nrm[q * 3] = cl((nx / w / l) * 127.5 + 127.5, 0, 255); nrm[q * 3 + 1] = cl((ny / w / l) * 127.5 + 127.5, 0, 255); nrm[q * 3 + 2] = cl(g / w * 255, 0, 255);
    msk[q] = cl((r[0] === 1 && t.h ? 0.55 + 0.45 * t.h[i0(x, y)] : A) * 255, 0, 255);
  }
});
if (PART) { fs.writeFileSync(shard(+PART), Buffer.concat([col, nrm, msk])); process.exit(0); }
const enc = (buf, fmt, file, args) => ff(['-f', 'rawvideo', '-pix_fmt', fmt, '-s', `${SW}x${SH}`, '-i', '-', '-frames:v', '1', ...args, path.join(OUT, file)], buf);
enc(col, 'rgb24', 'color.webp', ['-c:v', 'libwebp', '-quality', '84', '-compression_level', '6']);
enc(nrm, 'rgb24', 'normal.jpg', ['-pix_fmt', 'yuvj444p', '-q:v', '6']);
enc(msk, 'gray', 'mask.webp', ['-c:v', 'libwebp', '-quality', '80', '-compression_level', '6']);
fs.writeFileSync(path.join(OUT, 'photos.json'), JSON.stringify({ size: S, cols: COLS, names: TEX_NAMES, modes }));
for (const f of ['color.webp', 'normal.jpg', 'mask.webp']) console.log(f, (fs.statSync(path.join(OUT, f)).size / 1024 | 0) + ' KB');
