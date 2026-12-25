// ============================================================
//  PECKVENTURE 3D – Voxel-Welt: Speicher, Generator, Licht
//  Die Welt ist unendlich: Sie wird in Chunks (16x16 Säulen) erzeugt,
//  sobald man sich nähert. Im Speicher liegt ein Fenster von 512x512
//  Säulen rund um den Spieler (Ringpuffer). Gespeichert werden nur die
//  Änderungen der Spieler - der Rest entsteht immer gleich aus dem Samen.
//  Alte Spielstände (feste 384er-Insel) bleiben als Grundlage erhalten.
// ============================================================
/* global AIR, DIRT, GRASS, STONE, TRUNK, LEAVES, PLANK, ROTWOOD, AMBER, IRON, CRYSTAL, TORCH, SNOW, MUD, DEEPROCK,
   HEARTROOT, BUSH, TALLGRASS, LOOTNEST, GLOWSHROOM, BEDROCK, BIRCH, PINELEAF, BIRCHLEAF, AUTUMNLEAF, SWAMPGRASS,
   mulberry32, hash2 */
import { WATER, SAND, PINE, FLOWER, GRAVEL, CLAY, FERN, MUSHROOM, ICE, SANDSTONE, STONEBRICK, MOSSBRICK, LANTERN, DARKPLANK, LIGHTPLANK, CHERRYLEAF, CHERRYLOG, GLOWLEAF, GLOWLOG, GLOWGRASS, CACTUS, DEADBUSH, GLOWFERN, SPIKE, SHRINE, MOSSSTONE, BERRYBUSH, OPAQ, LDIM, EMIT, RT, SOLID } from './blocks.js';

export const WIN = 512, WM = WIN - 1;           // Fenstergröße (Zweierpotenz)
export const WX = WIN, WZ = WIN, WY = 96, SEA = 30;
export const CS = 16;                           // Chunk-Kantenlänge
export const NCW = WIN / CS, NCY = WY / CS;     // Chunks je Fensterseite / übereinander
export const NCX = NCW, NCZ = NCW;
const LEG = 384;                                 // Größe alter Welten
const EMPTY = 0x7fffffff;

export const BIOMES = [
  { n: 'Eichenwald', grass: GRASS, trees: 0.034, tree: 'oak' },
  { n: 'Birkenhain', grass: GRASS, trees: 0.03, tree: 'birch' },
  { n: 'Kiefernhöhen', grass: SNOW, trees: 0.028, tree: 'pine' },
  { n: 'Moorsenke', grass: SWAMPGRASS, trees: 0.012, tree: 'dead' },
  { n: 'Herbstwald', grass: GRASS, trees: 0.03, tree: 'autumn' },
  { n: 'Lichtung', grass: GRASS, trees: 0.004, tree: 'oak' },
  // ab Weltfassung 2
  { n: 'Dünenland', grass: SAND, trees: 0.0, tree: 'dead' },
  { n: 'Kirschhain', grass: GRASS, trees: 0.02, tree: 'cherry' },
  { n: 'Leuchtwald', grass: GLOWGRASS, trees: 0.026, tree: 'glow' },
];
export const GENV = 2;                           // aktuelle Weltfassung (neue Welten)
export const STRUCT = { riese: 'Der Nestriese', ruine: 'Alte Ruine', turm: 'Verlassener Wachturm', pyramide: 'Versunkene Pyramide', dorf: 'Verlassenes Vogeldorf' };
const REG = 112;                                 // je Gebiet dieser Größe höchstens ein Bauwerk

// ---------- Rauschen ----------
function h3(x, y, z, s) {
  let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1440662683) + Math.imul(s, 982451653)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
function n3(x, y, z, s) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const L = (a, b, t) => a + (b - a) * t;
  return L(L(L(h3(xi, yi, zi, s), h3(xi + 1, yi, zi, s), u), L(h3(xi, yi + 1, zi, s), h3(xi + 1, yi + 1, zi, s), u), v),
    L(L(h3(xi, yi, zi + 1, s), h3(xi + 1, yi, zi + 1, s), u), L(h3(xi, yi + 1, zi + 1, s), h3(xi + 1, yi + 1, zi + 1, s), u), v), w);
}
function n2(x, y, s) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, s), b = hash2(xi + 1, yi, s), c = hash2(xi, yi + 1, s), d = hash2(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function f2(x, y, s, o) { let t = 0, a = 1, f = 1, n = 0; for (let i = 0; i < o; i++) { t += n2(x * f, y * f, s + i * 31) * a; n += a; a *= 0.5; f *= 2; } return t / n; }
const chunkSeed = (cx, cz, s) => (h3(cx, 7, cz, s) * 4294967296) >>> 0;

// Biom und Geländehöhe einer Säule (ohne Höhlen) - gleiche Formeln wie früher, nur ohne Inselrand
function biomeOf(x, z, S) {
  const bn = f2(x / 140, z / 140, S + 7, 2), bt = f2(x / 90 + 50, z / 90, S + 9, 2);
  if (bn > 0.62) return 2; if (bn < 0.36) return 3; if (bt > 0.6) return 1; if (bt < 0.38) return 4;
  return f2(x / 60, z / 60, S + 13, 2) > 0.66 ? 5 : 0;
}
function heightOf(x, z, b, S) {
  let h = 38 + (f2(x / 70, z / 70, S, 4) - 0.5) * 26 + (f2(x / 22, z / 22, S + 3, 3) - 0.5) * 7;
  // große Seen und Buchten, damit es auch weite Wasserflächen gibt
  const lake = f2(x / 260, z / 260, S + 41, 2);
  if (lake < 0.34) h -= (0.34 - lake) * 70;
  if (b === 2) h += 8 + Math.max(0, f2(x / 40, z / 40, S + 5, 3) - 0.45) * 50;
  if (b === 3) h = 31 + (h - 38) * 0.25;
  return Math.max(4, Math.min(WY - 12, Math.round(h)));
}

// Weltfassung 2: Biome und Höhe in einem Durchgang, mit weichen Übergängen, Flüssen und Hochgebirge
const ss = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const mixn = (a, b, t) => a + (b - a) * t;
function column2(x, z, S) {
  const bn = f2(x / 150, z / 150, S + 7, 2), bt = f2(x / 90 + 50, z / 90, S + 9, 2);
  const dry = f2(x / 210 + 9, z / 210, S + 61, 2), mag = f2(x / 170, z / 170 + 30, S + 67, 2);
  let b;
  if (bn > 0.645) b = 2; else if (bn < 0.335) b = 3;
  else if (dry > 0.63) b = 6; else if (mag > 0.63) b = 7; else if (mag < 0.36) b = 8;
  else if (bt > 0.6) b = 1; else if (bt < 0.38) b = 4;
  else b = f2(x / 60, z / 60, S + 13, 2) > 0.66 ? 5 : 0;
  let h = 38 + (f2(x / 70, z / 70, S, 4) - 0.5) * 26 + (f2(x / 22, z / 22, S + 3, 3) - 0.5) * 7;
  const lake = f2(x / 260, z / 260, S + 41, 2);
  if (lake < 0.34) h -= (0.34 - lake) * 70;
  // Moor: flach am Wasser
  const wm = 1 - ss(0.31, 0.39, bn); if (wm > 0) h = mixn(h, 31 + (h - 38) * 0.25, wm);
  // Dünen: lange, weiche Wellen
  const wd = b === 2 || b === 3 ? 0 : ss(0.58, 0.67, dry) * (1 - wm);
  if (wd > 0) { const r = 1 - Math.abs(f2(x / 34, z / 58, S + 71, 2) * 2 - 1); h = mixn(h, 34 + r * r * 11 + (h - 38) * 0.2, wd); }
  // Gebirge: scharfe Grate
  const wg = ss(0.595, 0.745, bn);
  if (wg > 0) { const r = 1 - Math.abs(f2(x / 62, z / 62, S + 5, 4) * 2 - 1); h += wg * (6 + r * r * 34); }
  // Flüsse schlängeln sich bis ans Meer
  const rv = Math.abs(f2(x / 190, z / 190, S + 83, 3) - 0.5);
  if (rv < 0.05) { const t = 1 - ss(0.008, 0.05, rv); h = Math.min(h, mixn(h, SEA - 3.4, t)); }
  return ((Math.max(4, Math.min(WY - 14, Math.round(h)))) << 4) | b;
}
const chunkKey = (cx, cz) => (cx + 32768) * 65536 + (cz + 32768);

export const World = {
  gv: 1, _cols: new Map(),
  b: null,        // Blöcke (Ringpuffer)
  l: null,        // Licht: hohe 4 Bit Himmel, niedrige 4 Bit Block
  height: null,   // höchster lichtblockender Block je Säule
  biome: null, surf: null,
  colCX: null, colCZ: null,   // welcher Welt-Chunk liegt in welchem Fensterplatz
  dmg: new Map(), seed: 0, spawn: [0, 0, 0],
  dirty: new Set(), // Abschnitt-Schlüssel zum Neubauen
  rooms: [], chests: {},
  edits: new Map(), // "cx,cz" -> Map(lokaler Index -> Block)
  legacy: null, legacyStr: null,
  onChange: null, onChunk: null,

  // Biom + Höhe einer Säule, je Chunk einmal berechnet und gemerkt (Höhe << 4 | Biom)
  colsOf(cx, cz) {
    const k = chunkKey(cx, cz); let a = this._cols.get(k);
    if (a) return a;
    if (this._cols.size > 3000) { let n = 0; for (const o of this._cols.keys()) { this._cols.delete(o); if (++n > 1000) break; } }
    a = new Uint16Array(256); const S = this.seed % 10000;
    for (let z = 0; z < 16; z++) for (let x = 0; x < 16; x++) a[z * 16 + x] = this.rawColumn(cx * 16 + x, cz * 16 + z, S);
    this._cols.set(k, a);
    return a;
  },
  rawColumn(x, z, S) {
    let b, h;
    if (this.gv >= 2) { const c = column2(x, z, S); b = c & 15; h = c >> 4; } else { b = biomeOf(x, z, S); h = heightOf(x, z, b, S); }
    // alte Insel-Welten: ringsum erst Meer, dann steigt neues Land langsam an
    if (this.legacy) {
      const d = Math.max(-x, x - (LEG - 1), -z, z - (LEG - 1));
      if (d > 0 && d < 72) { const t = d / 72, k = t * t * (3 - 2 * t); h = Math.round(16 + (h - 16) * k); }
    }
    return (h << 4) | b;
  },
  column(x, z) { return this.colsOf(x >> 4, z >> 4)[((z & 15) << 4) | (x & 15)]; },

  // ---------- Bauwerke: höchstens eines je Gebiet, Ort und Art stehen durch den Samen fest ----------
  structIn(rx, rz) {
    if (this.gv < 2) return null;
    const k = rx + ',' + rz; let st = this._structs.get(k);
    if (st !== undefined) return st;
    const S = this.seed % 10000, R = mulberry32(chunkSeed(rx + 9001, rz, S + 17));
    st = null;
    const go = R() < 0.72, x = rx * REG + 14 + Math.floor(R() * (REG - 28)), z = rz * REG + 14 + Math.floor(R() * (REG - 28)), kk = R();
    if (go && Math.hypot(x, z) > 40) {
      const c = this.column(x, z), b = c & 15, h = c >> 4;
      let lo = h, hi = h;
      for (const [ax, az] of [[7, 0], [-7, 0], [0, 7], [0, -7]]) { const q = this.column(x + ax, z + az) >> 4; lo = Math.min(lo, q); hi = Math.max(hi, q); }
      if (lo > SEA && h < 58 && hi - lo < 9) {
        const type = b === 6 ? 'pyramide' : b === 2 ? 'turm' : b === 3 ? (kk < 0.5 ? 'ruine' : 'turm') : kk < 0.36 ? 'riese' : kk < 0.58 ? 'ruine' : kk < 0.78 ? 'turm' : 'dorf';
        st = { type, x, z, y: h, lo, b, r: type === 'pyramide' ? 11 : type === 'riese' ? 9 : type === 'dorf' ? 9 : 7, s: (R() * 1e6) | 0 };
      }
    }
    this._structs.set(k, st);
    return st;
  },
  structsNear(x, z, r) {
    const out = [];
    if (this.gv < 2) return out;
    for (let rz = Math.floor((z - r) / REG); rz <= Math.floor((z + r) / REG); rz++) for (let rx = Math.floor((x - r) / REG); rx <= Math.floor((x + r) / REG); rx++) {
      const st = this.structIn(rx, rz);
      if (st && Math.abs(st.x - x) <= r && Math.abs(st.z - z) <= r) out.push(st);
    }
    return out;
  },
  buildStruct(st, put) {
    const { x, z, y, s } = st, rn = (a, b, c) => h3(a, b, c, s);
    const box = (x0, y0, z0, x1, y1, z1, id) => { for (let yy = y0; yy <= y1; yy++) for (let zz = z0; zz <= z1; zz++) for (let xx = x0; xx <= x1; xx++) put(x + xx, yy, z + zz, typeof id === 'function' ? id(xx, yy, zz) : id); };
    // Fundament: Lücken unter dem Bauwerk bis zum Boden füllen, darüber freiräumen
    const base = (r, top, id, round) => {
      for (let zz = -r; zz <= r; zz++) for (let xx = -r; xx <= r; xx++) {
        if (round && xx * xx + zz * zz > (r + 0.4) * (r + 0.4)) continue;
        for (let yy = st.lo - 1; yy < y; yy++) put(x + xx, yy, z + zz, id);
        for (let yy = y + 1; yy <= y + top; yy++) put(x + xx, yy, z + zz, AIR);
      }
    };
    const old = (a, b, c) => rn(a, b, c) < 0.45 ? MOSSBRICK : STONEBRICK;
    if (st.type === 'riese') {
      // Riesenbaum mit hohlem Stamm, Ästen und Nestern in der Krone
      const top = Math.min(y + 30, WY - 13);
      const blob = (bx, by, bz, rx, ry) => { for (let dy = -ry; dy <= ry; dy++) for (let dz = -rx; dz <= rx; dz++) for (let dx = -rx; dx <= rx; dx++) { const d = (dx * dx + dz * dz) / (rx * rx + 0.5) + (dy * dy) / (ry * ry + 0.5); if (d < 1 && rn(bx + dx, by + dy, bz + dz) > 0.05 + d * 0.16) put(x + bx + dx, by + dy, z + bz + dz, LEAVES); } };
      const ends = [];
      for (let a = 0; a < 6; a++) { const an = a / 6 * 6.283 + rn(a, 1, 1), l = 5 + Math.floor(rn(a, 2, 2) * 2), by = top - 2 - (a % 3) * 4; ends.push([Math.round(Math.cos(an) * l), by + 2, Math.round(Math.sin(an) * l), an, l, by]); }
      blob(0, top + 3, 0, 7, 4);
      for (const e of ends) blob(e[0], e[1] + 1, e[2], 4, 3);
      for (const e of ends) for (let k = 2; k <= e[4]; k++) { const bx = Math.round(Math.cos(e[3]) * k), bz = Math.round(Math.sin(e[3]) * k), by = e[5] + Math.round(k / e[4] * 2); put(x + bx, by, z + bz, TRUNK); put(x + bx, by - 1, z + bz, TRUNK); }
      for (let yy = st.lo - 1; yy <= top + 1; yy++) {
        const flare = yy < y + 3 ? (y + 3 - yy) * 0.45 : 0, ro = 3.3 + flare;
        for (let zz = -6; zz <= 6; zz++) for (let xx = -6; xx <= 6; xx++) {
          const d = Math.hypot(xx, zz);
          if (d <= ro) put(x + xx, yy, z + zz, yy > y && yy < top - 1 && d < 2.1 ? AIR : rn(xx, yy, zz) < 0.08 ? ROTWOOD : TRUNK);
        }
      }
      box(-1, y + 1, 2, 1, y + 3, 5, AIR);                                    // Eingang
      for (const f of [y + 10, y + 19]) if (f < top - 4) { box(-2, f, -2, 2, f, 2, (a, b, c) => Math.hypot(a, c) < 2.1 && !(a === 0 && c === -1) ? PLANK : -1); put(x + 1, f + 1, z + 1, LOOTNEST); put(x - 1, f + 1, z + 1, TORCH); }
      put(x, y + 1, z - 1, TORCH);
      box(-1, top - 1, -1, 1, top - 1, 1, PLANK); box(-1, top, -1, 1, top + 1, 1, AIR); put(x, top, z, LOOTNEST); put(x + 1, top, z, LANTERN);
      box(2, top, 0, 4, top + 1, 0, AIR);
      for (const e of ends) if (rn(e[0], 3, e[2]) < 0.7) { put(x + e[0], e[1], z + e[2], TRUNK); put(x + e[0], e[1] + 1, z + e[2], LOOTNEST); }
    } else if (st.type === 'ruine') {
      base(6, 7, MOSSSTONE);
      box(-6, y, -6, 6, y, 6, (a, b, c) => rn(a, b, c) < 0.75 ? old(a, b, c) : -1);
      for (let i = -6; i <= 6; i++) for (const [a, c] of [[i, -6], [i, 6], [-6, i], [6, i]]) {
        const hh = Math.floor(rn(a >> 1, 5, c >> 1) * 5.5);
        if (Math.abs(i) <= 1 && c === 6) continue;
        for (let k = 1; k <= hh; k++) put(x + a, y + k, z + c, old(a, k, c));
      }
      for (const [a, c] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) { const hh = 3 + Math.floor(rn(a, 6, c) * 3); for (let k = 1; k <= hh; k++) put(x + a, y + k, z + c, STONEBRICK); if (hh === 5) put(x + a, y + 6, z + c, LANTERN); }
      box(-1, y + 1, -1, 1, y + 1, 1, MOSSBRICK); put(x, y + 2, z, SHRINE);
      put(x - 5, y + 1, z - 5, LOOTNEST); put(x + 5, y + 1, z - 4, LOOTNEST);
    } else if (st.type === 'turm') {
      base(5, 20, STONEBRICK, true);
      const H = 15;
      for (let k = 0; k <= H; k++) for (let zz = -5; zz <= 5; zz++) for (let xx = -5; xx <= 5; xx++) {
        const d = Math.hypot(xx, zz); if (d > 4.6) continue;
        const wall = d > 3.5, fl = k % 5 === 0;
        if (wall) { const win = k % 5 === 3 && (xx === 0 || zz === 0); if (!win && !(k > H - 4 && rn(xx, k, zz) < 0.22)) put(x + xx, y + k, z + zz, old(xx, k, zz)); }
        else if (fl && !(k && xx === -2 && zz === 0) && !(k && xx === -1 && zz === 0)) put(x + xx, y + k, z + zz, k ? DARKPLANK : STONEBRICK);
      }
      for (let k = 1; k <= H; k++) put(x - 3, y + k, z, PINE);                 // Kletterstamm
      box(-1, y + 1, 3, 1, y + 3, 5, AIR);
      for (let i = 0; i < 16; i += 2) { const a = i / 16 * 6.283; put(x + Math.round(Math.cos(a) * 4), y + H + 1, z + Math.round(Math.sin(a) * 4), STONEBRICK); }
      put(x + 2, y + 6, z + 1, LOOTNEST); put(x + 1, y + 11, z - 2, LOOTNEST); put(x + 2, y + H + 1, z, LOOTNEST); put(x, y + H + 1, z, LANTERN);
      put(x + 2, y + 1, z - 1, TORCH); put(x + 1, y + 6, z - 2, TORCH);
    } else if (st.type === 'pyramide') {
      const n = 10;
      for (let k = -4; k <= n; k++) { const r = Math.min(n, n - k); for (let zz = -r; zz <= r; zz++) for (let xx = -r; xx <= r; xx++) if (k > 0 || st.lo - 1 <= y + k) put(x + xx, y + k, z + zz, SANDSTONE); }
      box(-3, y + 1, -3, 3, y + 4, 3, AIR); box(-1, y + 1, 3, 1, y + 3, 11, AIR);
      box(-1, y + 1, -1, 1, y + 1, 1, STONEBRICK); put(x, y + 2, z, SHRINE);
      for (const [a, c] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) put(x + a, y + 1, z + c, TORCH);
      put(x, y + 1, z - 3, LOOTNEST); put(x - 3, y + 1, z, LOOTNEST); put(x + 3, y + 1, z, LOOTNEST);
      put(x, y + n + 1, z, LANTERN);
    } else if (st.type === 'dorf') {
      // Nistkästen auf Pfählen, mit Stegen verbunden
      const P4 = [[-6, -5, 7], [6, -6, 10], [5, 6, 8], [-5, 6, 11]];
      P4.forEach(([a, c, hh], i) => {
        const g = this.column(x + a, z + c) >> 4, fy = y + hh, w = i % 2 ? DARKPLANK : LIGHTPLANK;
        for (let k = g; k < fy; k++) put(x + a, k, z + c, TRUNK);
        for (let yy = 0; yy <= 4; yy++) for (let zz = -2; zz <= 2; zz++) for (let xx = -2; xx <= 2; xx++) put(x + a + xx, fy + yy, z + c + zz, yy === 0 || yy === 4 || Math.abs(xx) === 2 || Math.abs(zz) === 2 ? w : AIR);
        for (let zz = -3; zz <= 3; zz++) for (let xx = -1; xx <= 1; xx++) put(x + a + xx, fy + 5, z + c + zz, i % 2 ? LIGHTPLANK : DARKPLANK);
        const dz = c > 0 ? -2 : 2;
        put(x + a, fy + 1, z + c + dz, AIR); put(x + a, fy + 2, z + c + dz, AIR); put(x + a, fy, z + c + dz * 1.5, w);
        put(x + a + 1, fy + 1, z + c, LOOTNEST); put(x + a - 1, fy + 1, z + c, TORCH);
      });
      const g = this.column(x, z) >> 4; for (let k = 1; k < 3; k++) put(x, g + k, z, PLANK); put(x, g + 3, z, LANTERN);
    }
  },

  // ---------- Adressen ----------
  idx(x, y, z) { return (((z & WM) << 9) | (x & WM)) * WY + y; },
  col(x, z) { return ((z & WM) << 9) | (x & WM); },
  slot(cx, cz) { return ((cz & (NCW - 1)) * NCW) + (cx & (NCW - 1)); },
  loaded(cx, cz) { const s = ((cz & (NCW - 1)) * NCW) + (cx & (NCW - 1)); return this.colCX[s] === cx && this.colCZ[s] === cz; },
  loadedAt(x, z) { return this.loaded(Math.floor(x) >> 4, Math.floor(z) >> 4); },
  // Abschnitt-Schlüssel (für Renderer) und zurück
  secKey(cx, cy, cz) { return ((cx + 32768) * 65536 + (cz + 32768)) * 8 + cy; },
  secOf(k) { const cy = k % 8, r = (k - cy) / 8, czp = r % 65536; return [(r - czp) / 65536 - 32768, cy, czp - 32768]; },
  inside(x, y, z) { return y >= 0 && y < WY && this.loaded(x >> 4, z >> 4); },
  get(x, y, z) {
    if (y < 0) return BEDROCK;
    if (y >= WY) return AIR;
    const cx = x >> 4, cz = z >> 4, s = ((cz & (NCW - 1)) * NCW) + (cx & (NCW - 1));
    if (this.colCX[s] !== cx || this.colCZ[s] !== cz) return y < SEA - 4 ? STONE : AIR;
    return this.b[(((z & WM) << 9) | (x & WM)) * WY + y];
  },
  light(x, y, z) {
    if (y >= WY) return 0xF0;
    if (y < 0) return 0;
    const cx = x >> 4, cz = z >> 4, s = ((cz & (NCW - 1)) * NCW) + (cx & (NCW - 1));
    if (this.colCX[s] !== cx || this.colCZ[s] !== cz) return y >= SEA ? 0xF0 : 0;
    return this.l[(((z & WM) << 9) | (x & WM)) * WY + y];
  },
  solidAt(x, y, z) { return SOLID[this.get(x, y, z)] === 1; },
  surfaceY(x, z) { x = Math.floor(x); z = Math.floor(z); if (!this.loaded(x >> 4, z >> 4)) return this.column(x, z) >> 4; return this.surf[this.col(x, z)]; },
  heightAt(x, z) { x = Math.floor(x); z = Math.floor(z); return this.loaded(x >> 4, z >> 4) ? this.height[this.col(x, z)] : 0; },
  topSolid(x, z) { x = Math.floor(x); z = Math.floor(z); if (!this.loaded(x >> 4, z >> 4)) return SEA; for (let y = WY - 1; y > 0; y--) if (SOLID[this.get(x, y, z)]) return y; return 0; },
  biomeAt(x, z) { x = Math.floor(x); z = Math.floor(z); if (!this.loaded(x >> 4, z >> 4)) return this.column(x, z) & 15; return this.biome[this.col(x, z)]; },

  markDirty(x, y, z) {
    for (let dz = -1; dz <= 1; dz++) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const ny = (y + dy) >> 4;
      if (ny < 0 || ny >= NCY) continue;
      this.dirty.add(this.secKey((x + dx) >> 4, ny, (z + dz) >> 4));
    }
  },
  // Änderung merken (für Speichern und Mehrspieler) - auch in nicht geladenen Chunks
  recordEdit(x, y, z, id) {
    const cx = x >> 4, cz = z >> 4, k = cx + ',' + cz;
    let m = this.edits.get(k); if (!m) { m = new Map(); this.edits.set(k, m); }
    m.set(((z & 15) * 16 + (x & 15)) * WY + y, id);
  },
  set(x, y, z, id) {
    if (y < 0 || y >= WY) return;
    if (!this.loaded(x >> 4, z >> 4)) { this.recordEdit(x, y, z, id); return; }
    const i = this.idx(x, y, z);
    if (this.b[i] === id) return;
    this.b[i] = id;
    this.recordEdit(x, y, z, id);
    this.dmg.delete(i);
    this.relight(x, y, z);
    if (this.onChange) this.onChange(x, y, z, id);
  },
  // direkt schreiben ohne Licht (für Massenänderungen; danach selbst relight/markDirty)
  raw(x, y, z, id) {
    if (y < 0 || y >= WY) return;
    this.recordEdit(x, y, z, id);
    if (this.loaded(x >> 4, z >> 4)) this.b[this.idx(x, y, z)] = id;
  },

  // ---------------------------------------------------------
  //  Start einer Welt
  // ---------------------------------------------------------
  reset(seed) {
    this.seed = seed;
    const N = WIN * WIN * WY;
    if (!this.b || this.b.length !== N) { this.b = new Uint8Array(N); this.l = new Uint8Array(N); }
    this.biome = new Uint8Array(WIN * WIN); this.surf = new Uint8Array(WIN * WIN); this.height = new Uint8Array(WIN * WIN);
    this.colCX = new Int32Array(NCW * NCW).fill(EMPTY); this.colCZ = new Int32Array(NCW * NCW).fill(EMPTY);
    this.dmg = new Map(); this.dirty = new Set(); this.rooms = []; this.chests = {}; this.edits = new Map();
    this.legacy = null; this.legacyStr = null; this._roomSet = new Set();
    this.gv = 1; this._cols = new Map(); this._structs = new Map();
  },
  *generate(seed) {
    this.reset(seed); this.gv = GENV;
    yield ['Hügel werden geformt', 0.05];
    // Startpunkt: Gras nahe der Mitte, nicht in den Bergen
    let best = null;
    for (let r = 0; r < 400 && !best; r += 4) for (let a = 0; a < 24 && !best; a++) {
      const x = Math.round(Math.cos(a / 24 * Math.PI * 2) * r), z = Math.round(Math.sin(a / 24 * Math.PI * 2) * r);
      const cc = this.column(x, z), b = cc & 15, h = cc >> 4;
      if (h > SEA + 1 && b !== 2 && b !== 3 && b !== 6 && b !== 8) best = [x, h + 1, z];
    }
    this.spawn = best || [0, (this.column(0, 0) >> 4) + 1, 0];
    yield* this.loadAround(this.spawn[0], this.spawn[2], 9);
    // ein Baum direkt neben dem Start, damit man sofort klettern kann
    const tx = this.spawn[0] + 3, tz = this.spawn[2] + 2;
    this.tree(tx, this.topSolid(tx, tz) + 1, tz, 'oak', mulberry32(seed), (x, y, z, id) => this.raw(x, y, z, id));
    this.spawn[1] = this.topSolid(this.spawn[0], this.spawn[2]) + 1;
    this.relightBox(tx - 20, tz - 20, tx + 20, tz + 20, 0);
    yield ['Fertig', 1];
  },
  // Chunks rund um einen Punkt laden, mit Fortschritt (für den Ladebildschirm)
  *loadAround(x, z, r) {
    const pcx = Math.floor(x) >> 4, pcz = Math.floor(z) >> 4, list = [];
    for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) if (dx * dx + dz * dz <= r * r + 1 && !this.loaded(pcx + dx, pcz + dz)) list.push([pcx + dx, pcz + dz, dx * dx + dz * dz]);
    list.sort((a, b) => a[2] - b[2]);
    let i = 0;
    for (const [cx, cz] of list) {
      this.genChunk(cx, cz);
      if (++i % 6 === 0) yield ['Wald wächst heran', 0.05 + i / list.length * 0.75];
    }
    yield ['Licht fällt in den Wald', 0.82];
    if (list.length) this.relightBox((pcx - r) * 16, (pcz - r) * 16, (pcx + r + 1) * 16 - 1, (pcz + r + 1) * 16 - 1, 0);
  },
  // im Spiel: fehlende Chunks nach und nach nachladen (Zeitbudget in ms)
  ensure(x, z, r, budget) {
    if (!this.colCX) return 0;
    const pcx = Math.floor(x) >> 4, pcz = Math.floor(z) >> 4;
    const rings = this._rings || (this._rings = {});
    let ring = rings[r];
    if (!ring) {
      ring = rings[r] = [];
      for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) if (dx * dx + dz * dz <= r * r + 2) ring.push([dx, dz, dx * dx + dz * dz]);
      ring.sort((a, b) => a[2] - b[2]);
    }
    const t0 = performance.now(), done = [];
    for (const [dx, dz] of ring) {
      const cx = pcx + dx, cz = pcz + dz;
      if (this.loaded(cx, cz)) continue;
      this.genChunk(cx, cz); done.push([cx, cz]);
      if (performance.now() - t0 > budget) break;
    }
    if (done.length) {
      let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
      for (const [cx, cz] of done) { x0 = Math.min(x0, cx); z0 = Math.min(z0, cz); x1 = Math.max(x1, cx); z1 = Math.max(z1, cz); }
      // Licht im neuen Bereich und 15 Blöcke drumherum (Licht fließt über die Chunkgrenzen)
      this.relightBox(x0 * 16 - 15, z0 * 16 - 15, x1 * 16 + 30, z1 * 16 + 30, 0);
    }
    return done.length;
  },
  // fertig zum Zeichnen: Chunk und alle Nachbarn geladen
  ready(cx, cz) {
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) if (!this.loaded(cx + dx, cz + dz)) return false;
    return true;
  },

  // ---------------------------------------------------------
  //  Einen Chunk erzeugen (immer gleich aus Samen + Position)
  // ---------------------------------------------------------
  genChunk(cx, cz) {
    const s = this.slot(cx, cz), x0 = cx * 16, z0 = cz * 16, S = this.seed % 10000, b = this.b;
    this.colCX[s] = cx; this.colCZ[s] = cz;
    // Licht dieses Platzes leeren
    for (let lz = 0; lz < 16; lz++) for (let lx = 0; lx < 16; lx++) {
      const base = this.col(x0 + lx, z0 + lz) * WY;
      b.fill(0, base, base + WY); this.l.fill(0, base, base + WY);
    }
    if (this.legacy && cx >= 0 && cz >= 0 && cx < LEG / 16 && cz < LEG / 16) this.loadLegacy(cx, cz);
    else this.genTerrain(cx, cz, S);
    // Änderungen der Spieler darüberlegen
    const ed = this.edits.get(cx + ',' + cz);
    if (ed) for (const [li, id] of ed) { const y = li % WY, c = (li - y) / WY, lx = c % 16, lz = (c - lx) / 16; b[this.col(x0 + lx, z0 + lz) * WY + y] = id; }
    // Biome, Oberfläche
    const ci = this.colsOf(cx, cz);
    for (let lz = 0; lz < 16; lz++) for (let lx = 0; lx < 16; lx++) {
      const x = x0 + lx, z = z0 + lz, c = this.col(x, z), base = c * WY;
      this.biome[c] = ci[lz * 16 + lx] & 15;
      let h = WY - 1; while (h > 0 && !SOLID[b[base + h]]) h--;
      this.surf[c] = h;
    }
    // alte Sekundär-Daten dieses Platzes verwerfen
    for (const k of this.dmg.keys()) { const c = (k / WY) | 0; if (((c >> 9) >> 4) === (z0 & WM) >> 4 && ((c & WM) >> 4) === (x0 & WM) >> 4) this.dmg.delete(k); }
    if (this.onChunk) this.onChunk(cx, cz);
  },
  loadLegacy(cx, cz) {
    const L = this.legacy, b = this.b, x0 = cx * 16, z0 = cz * 16;
    for (let lz = 0; lz < 16; lz++) for (let lx = 0; lx < 16; lx++) {
      const x = x0 + lx, z = z0 + lz, src = (z * LEG + x) * WY, dst = this.col(x, z) * WY;
      b.set(L.subarray(src, src + WY), dst);
    }
  },
  genTerrain(cx, cz, S) {
    const b = this.b, x0 = cx * 16, z0 = cz * 16, R = mulberry32(chunkSeed(cx, cz, S));
    const hgt = new Uint8Array(256), bio = new Uint8Array(256);
    const g2 = this.gv >= 2;
    const structs = this.structsNear(x0 + 8, z0 + 8, 24);
    // Säulen füllen
    for (let lz = 0; lz < 16; lz++) for (let lx = 0; lx < 16; lx++) {
      const x = x0 + lx, z = z0 + lz, ci = this.column(x, z), bb = ci & 15, h = ci >> 4;
      hgt[lz * 16 + lx] = h; bio[lz * 16 + lx] = bb;
      const base = this.col(x, z) * WY;
      const dirtD = 3 + ((hash2(x, z, S) * 3) | 0);
      const beach = (h <= SEA + 1 && bb !== 3) || bb === 6;
      for (let y = 0; y <= h; y++) {
        let id;
        if (y === 0) id = BEDROCK;
        else if (y < 3 && hash2(x, z, y) < 0.5) id = BEDROCK;
        else if (y < 16) id = DEEPROCK;
        else if (y < h - dirtD) id = bb === 6 && y > h - 9 ? SANDSTONE : STONE;
        else if (y < h) id = beach ? SAND : (bb === 3 ? MUD : DIRT);
        else id = beach ? SAND : (h > 66 && bb === 2 ? SNOW : BIOMES[bb].grass);
        if (bb === 2 && y === h && h < 50) id = GRASS;
        // Weltfassung 2: Fels an den steilen Flanken des Gebirges
        if (g2 && bb === 2 && y >= h - dirtD && h >= 52 && f2(x / 9, z / 9, S + 55, 2) > (h > 70 ? 0.62 : 0.5)) id = STONE;
        b[base + y] = id;
      }
      if (h < SEA) for (let y = h + 1; y <= SEA; y++) b[base + y] = (bb === 2 && y === SEA) ? ICE : WATER;
      if (h < SEA && bb !== 3) b[base + h] = hash2(x, z, 5) < 0.5 ? SAND : (hash2(x, z, 6) < 0.5 ? GRAVEL : CLAY);
    }
    // Höhlen: grobes 3D-Rauschen auf einem 4er-Gitter, dazwischen interpoliert
    const G = 4, gx = 16 / G + 1, gy = WY / G + 1;
    const grid = new Float32Array(gx * gy * gx), grid2 = new Float32Array(gx * gy * gx);
    for (let k = 0; k < gx; k++) for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) {
      const X = x0 + i * G, Y = j * G, Z = z0 + k * G;
      grid[(k * gy + j) * gx + i] = n3(X / 28, Y / 18, Z / 28, S + 21) * 0.65 + n3(X / 11, Y / 9, Z / 11, S + 22) * 0.35;
      grid2[(k * gy + j) * gx + i] = n3(X / 40, Y / 26, Z / 40, S + 23);
    }
    const tri = (gr, lx, y, lz) => {
      const fx = lx / G, fy = y / G, fz = lz / G, xi = fx | 0, yi = fy | 0, zi = fz | 0, u = fx - xi, v = fy - yi, w = fz - zi;
      const at = (a, bb, c) => gr[((zi + c) * gy + yi + bb) * gx + xi + a];
      const L = (a, bb, t) => a + (bb - a) * t;
      return L(L(L(at(0, 0, 0), at(1, 0, 0), u), L(at(0, 1, 0), at(1, 1, 0), u), v), L(L(at(0, 0, 1), at(1, 0, 1), u), L(at(0, 1, 1), at(1, 1, 1), u), v), w);
    };
    for (let lz = 0; lz < 16; lz++) for (let lx = 0; lx < 16; lx++) {
      const h = hgt[lz * 16 + lx], base = this.col(x0 + lx, z0 + lz) * WY;
      for (let y = 3; y < h - 3; y++) {
        const band = Math.abs(tri(grid, lx, y, lz) - 0.5);
        if (band < (y < 24 ? 0.055 : 0.04) || (y < 40 && tri(grid2, lx, y, lz) > 0.72)) b[base + y] = g2 && y <= 9 ? WATER : AIR;
      }
    }
    // Erze (Adern bleiben im Chunk)
    const at = (lx, y, lz) => this.col(x0 + lx, z0 + lz) * WY + y;
    const vein = (id, avg, ymin, ymax, size, inId) => {
      const n = Math.floor(avg + R());
      for (let i = 0; i < n; i++) {
        let lx = Math.floor(R() * 16), y = ymin + Math.floor(R() * (ymax - ymin)), lz = Math.floor(R() * 16);
        for (let k = 0; k < size; k++) {
          if (lx >= 0 && lx < 16 && lz >= 0 && lz < 16 && y > 0 && y < WY && inId.includes(b[at(lx, y, lz)])) b[at(lx, y, lz)] = id;
          lx += Math.floor(R() * 3) - 1; y += Math.floor(R() * 3) - 1; lz += Math.floor(R() * 3) - 1;
        }
      }
    };
    vein(AMBER, 1.56, 18, 58, 6, [STONE, DIRT]);
    vein(IRON, 1.9, 8, 44, 7, [STONE, DEEPROCK]);
    vein(CRYSTAL, 0.66, 3, 20, 5, [DEEPROCK]);
    vein(GRAVEL, 0.87, 10, 50, 10, [STONE]);
    vein(CLAY, 0.38, 24, 44, 8, [DIRT, STONE]);
    // Höhlendeko: Leuchtpilze, Herzwurzeln, Pilze
    for (let i = 0; i < 45; i++) {
      const lx = Math.floor(R() * 16), lz = Math.floor(R() * 16), y = 4 + Math.floor(R() * 50);
      const i0 = at(lx, y, lz);
      if (b[i0] !== AIR || !SOLID[b[i0 - 1]] || y > hgt[lz * 16 + lx] - 4) continue;
      const r = R();
      if (g2) { b[i0] = r < 0.4 ? GLOWSHROOM : r < 0.47 ? HEARTROOT : r < 0.6 ? MUSHROOM : r < 0.92 ? SPIKE : GLOWFERN; continue; }
      b[i0] = r < 0.55 ? GLOWSHROOM : r < 0.62 ? HEARTROOT : r < 0.85 ? MUSHROOM : AIR;
    }
    // Pflanzen auf den eigenen Säulen
    const treeHere = (x, z) => {
      const ci = this.column(x, z), bb = ci & 15, h = ci >> 4;
      if (!BIOMES[bb].trees) return null;
      if (h < SEA || (h <= SEA + 1 && bb !== 3)) return null;
      const top = h > 66 && bb === 2 ? SNOW : (bb === 2 && h < 50) ? GRASS : BIOMES[bb].grass;
      const dens = BIOMES[bb].trees * (0.6 + f2(x / 30, z / 30, S + 99, 2) * 0.9);
      if (hash2(x, z, S + 77) >= dens) return null;
      for (const st of structs) if (Math.hypot(x - st.x, z - st.z) < st.r + 1) return null;
      if (g2 && bb === 2 && h > 72) return null;
      return { bb, h, top, tree: true };
    };
    for (let lz = 0; lz < 16; lz++) for (let lx = 0; lx < 16; lx++) {
      const x = x0 + lx, z = z0 + lz, c = this.col(x, z) * WY, h = hgt[lz * 16 + lx], bb = bio[lz * 16 + lx], top = b[c + h];
      if (g2 && bb === 6 && top === SAND && h > SEA + 1 && b[c + h + 1] === AIR) {
        const r3 = hash2(x, z, S + 78);
        if (r3 < 0.006) { const n = 2 + Math.floor(hash2(x, z, 9) * 3); for (let k = 1; k <= n; k++) b[c + h + k] = CACTUS; } else if (r3 < 0.02) b[c + h + 1] = DEADBUSH;
        continue;
      }
      if (top !== GRASS && top !== SNOW && top !== SWAMPGRASS && top !== GLOWGRASS) continue;
      if (b[c + h + 1] !== AIR) continue;
      if (h < SEA || (h <= SEA + 1 && bb !== 3) || treeHere(x, z)) continue;
      const r2 = hash2(x, z, S + 78);
      if (g2 && top === GLOWGRASS) { if (r2 < 0.14) b[c + h + 1] = GLOWFERN; else if (r2 < 0.155) b[c + h + 1] = GLOWSHROOM; else if (r2 < 0.2) b[c + h + 1] = FERN; continue; }
      if (g2 && r2 > 0.9955 && bb !== 3) { b[c + h + 1] = BERRYBUSH; continue; }
      if (g2 && bb === 7 && r2 > 0.86) { b[c + h + 1] = FLOWER; continue; }
      if (g2 && bb === 3 && r2 > 0.97) { b[c + h + 1] = DEADBUSH; continue; }
      if (top === GRASS || top === SWAMPGRASS) {
        if (r2 < 0.09) b[c + h + 1] = TALLGRASS;
        else if (r2 < 0.12) b[c + h + 1] = bb === 5 ? FLOWER : FERN;
        else if (r2 < 0.135) b[c + h + 1] = FLOWER;
        else if (r2 < 0.142) b[c + h + 1] = BUSH;
        else if (r2 < 0.146) b[c + h + 1] = MUSHROOM;
        else if (bb === 5 && r2 < 0.32) b[c + h + 1] = FLOWER;
      } else if (top === SNOW && r2 < 0.04) b[c + h + 1] = FERN;
    }
    // Bäume: auch die aus Nachbar-Chunks, deren Kronen hereinragen (nur eigene Blöcke schreiben)
    const put = (x, y, z, id) => {
      const lx = x - x0, lz = z - z0;
      if (lx < 0 || lz < 0 || lx > 15 || lz > 15 || y < 0 || y >= WY) return;
      b[at(lx, y, lz)] = id;
    };
    const get = (x, y, z) => { const lx = x - x0, lz = z - z0; if (lx < 0 || lz < 0 || lx > 15 || lz > 15 || y < 0 || y >= WY) return AIR; return b[at(lx, y, lz)]; };
    for (let z = z0 - 6; z < z0 + 22; z++) for (let x = x0 - 6; x < x0 + 22; x++) {
      const t = treeHere(x, z);
      if (!t || (t.top !== GRASS && t.top !== SNOW && t.top !== SWAMPGRASS && t.top !== GLOWGRASS)) continue;
      // Stamm in einer Höhle? Dann nicht (nur für eigene Säulen prüfbar - Höhlen liegen tief genug)
      this.tree(x, t.h + 1, z, BIOMES[t.bb].tree, mulberry32(chunkSeed(x, z, S + 5)), put, get);
    }
    // Findlinge und umgestürzte Stämme, dann Bauwerke
    if (g2) {
      if (R() < 0.16) { const lx = 3 + Math.floor(R() * 10), lz = 3 + Math.floor(R() * 10), h = hgt[lz * 16 + lx], bb = bio[lz * 16 + lx], r = 1 + R() * 1.4; if (h > SEA + 1) for (let dy = -1; dy <= 2; dy++) for (let dz = -2; dz <= 2; dz++) for (let dx = -2; dx <= 2; dx++) if (Math.hypot(dx, dy * 1.2, dz) < r) put(x0 + lx + dx, h + dy, z0 + lz + dz, bb === 6 ? SANDSTONE : bb === 2 ? STONE : MOSSSTONE); }
      if (R() < 0.1) { const lx = 2 + Math.floor(R() * 6), lz = 2 + Math.floor(R() * 6), n = 4 + Math.floor(R() * 4), ax = R() < 0.5, h = hgt[lz * 16 + lx], bb = bio[lz * 16 + lx]; if (h > SEA + 1 && bb !== 6 && bb !== 2) for (let k = 0; k < n; k++) { const xx = lx + (ax ? k : 0), zz = lz + (ax ? 0 : k), hh = hgt[zz * 16 + xx]; if (Math.abs(hh - h) > 1) break; put(x0 + xx, hh + 1, z0 + zz, ROTWOOD); if (R() < 0.3) put(x0 + xx, hh + 2, z0 + zz, MUSHROOM); } }
      for (const st of structs) this.buildStruct(st, (x, y, z, id) => { if (id >= 0) put(x, y, z, id); });
    }
    // Alte Spechthöhlen unter der Erde
    if (R() < 0.04) {
      const w = 5 + Math.floor(R() * 4), d = 5 + Math.floor(R() * 4), hh = 4;
      const lx0 = Math.floor(R() * (16 - w)), lz0 = Math.floor(R() * (16 - d)), y = 12 + Math.floor(R() * 20);
      if (y <= hgt[lz0 * 16 + lx0] - 8) {
        for (let dz = 0; dz < d; dz++) for (let dx = 0; dx < w; dx++) for (let dy = 0; dy < hh; dy++) {
          const wall = dx === 0 || dz === 0 || dx === w - 1 || dz === d - 1 || dy === 0 || dy === hh - 1;
          b[at(lx0 + dx, y + dy, lz0 + dz)] = wall ? PLANK : AIR;
        }
        b[at(lx0 + 1, y + 1, lz0 + 1)] = TORCH; b[at(lx0 + w - 2, y + 1, lz0 + d - 2)] = TORCH;
        b[at(lx0 + (w >> 1), y + 1, lz0 + (d >> 1))] = LOOTNEST;
        b[at(lx0 + (w >> 1), y + 1, lz0)] = AIR; b[at(lx0 + (w >> 1), y + 2, lz0)] = AIR;
        const key = (x0 + lx0) + ',' + (z0 + lz0);
        if (!this._roomSet.has(key)) { this._roomSet.add(key); this.rooms.push([x0 + lx0, y, z0 + lz0, w, d]); }
      }
    }
  },

  // Baum pflanzen; put/get erlauben das Schreiben nur in einen Chunk
  tree(x, y, z, kind, R, putFn, getFn) {
    const get = getFn || ((px, py, pz) => this.get(px, py, pz));
    const write = putFn || ((px, py, pz, id) => this.raw(px, py, pz, id));
    const put = (px, py, pz, id, over) => { const cur = get(px, py, pz); if (over || cur === AIR || cur === TALLGRASS || RT[cur] === 2) write(px, py, pz, id); };
    const blob = (cx, cy, cz, rx, ry, leaf) => {
      for (let dy = -ry; dy <= ry; dy++) for (let dz = -rx; dz <= rx; dz++) for (let dx = -rx; dx <= rx; dx++) {
        const d = (dx * dx) / (rx * rx + 0.5) + (dy * dy) / (ry * ry + 0.5) + (dz * dz) / (rx * rx + 0.5);
        if (d < 1 && R() > 0.06 + d * 0.15) put(cx + dx, cy + dy, cz + dz, leaf);
      }
    };
    if (kind === 'oak' || kind === 'autumn') {
      const big = R() < 0.18, h = big ? 9 + Math.floor(R() * 4) : 5 + Math.floor(R() * 3);
      const leaf = kind === 'autumn' ? (R() < 0.3 ? LEAVES : AUTUMNLEAF) : LEAVES;
      for (let i = 0; i < h; i++) {
        const id = R() < 0.12 ? ROTWOOD : TRUNK;
        put(x, y + i, z, id, true);
        if (big) { put(x + 1, y + i, z, id, true); put(x, y + i, z + 1, id, true); put(x + 1, y + i, z + 1, R() < 0.12 ? ROTWOOD : TRUNK, true); }
      }
      if (big) {
        for (let a = 0; a < 4; a++) { // Äste
          const dx = [1, -1, 0, 0][a], dz = [0, 0, 1, -1][a], by = y + h - 3 - Math.floor(R() * 3);
          for (let k = 1; k < 4; k++) put(x + dx * (k + (dx > 0 ? 1 : 0)), by + (k >> 1), z + dz * (k + (dz > 0 ? 1 : 0)), TRUNK, true);
          blob(x + dx * 5, by + 2, z + dz * 5, 3, 2, leaf);
        }
        blob(x, y + h + 1, z, 5, 3, leaf);
      } else blob(x, y + h, z, 3, 3, leaf);
      if (R() < 0.35) put(x + (R() < 0.5 ? 1 : -1), y + h - 1, z, LOOTNEST);
    } else if (kind === 'birch') {
      const h = 6 + Math.floor(R() * 3);
      for (let i = 0; i < h; i++) put(x, y + i, z, BIRCH, true);
      blob(x, y + h - 1, z, 2, 3, BIRCHLEAF);
      if (R() < 0.25) put(x, y + h + 2, z, LOOTNEST);
    } else if (kind === 'pine') {
      const h = 8 + Math.floor(R() * 6);
      for (let i = 0; i < h; i++) put(x, y + i, z, PINE, true);
      for (let i = 2; i < h + 2; i++) {
        const r = Math.max(0, Math.round((h + 2 - i) / 3.2 + (i % 2 ? 0.6 : 0)));
        for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) if (Math.abs(dx) + Math.abs(dz) <= r + (r > 1 ? 1 : 0)) put(x + dx, y + i, z + dz, PINELEAF);
      }
      put(x, y + h + 1, z, PINELEAF);
    } else if (kind === 'cherry') {
      // Kirschbaum: geneigter Stamm, breite flache Kronen, einzelne herabhängende Zweige
      const h = 5 + Math.floor(R() * 3), a = R() * 6.283; let px = x, pz = z;
      for (let i = 0; i < h; i++) { if (i === 3 || i === 5) { px = x + Math.round(Math.cos(a) * (i - 2) * 0.6); pz = z + Math.round(Math.sin(a) * (i - 2) * 0.6); put(px, y + i - 1, pz, CHERRYLOG, true); } put(px, y + i, pz, CHERRYLOG, true); }
      for (let k = 0; k < 3; k++) { const b = a + 2.1 * k + R(), l = 2 + Math.floor(R() * 2), ex = px + Math.round(Math.cos(b) * l), ez = pz + Math.round(Math.sin(b) * l); put(px + Math.round(Math.cos(b)), y + h - 2, pz + Math.round(Math.sin(b)), CHERRYLOG, true); blob(ex, y + h, ez, 3, 1 + Math.floor(R() * 2), CHERRYLEAF); }
      blob(px, y + h + 1, pz, 3, 2, CHERRYLEAF);
      for (let k = 0; k < 7; k++) { const ex = px + Math.round((R() - 0.5) * 7), ez = pz + Math.round((R() - 0.5) * 7), n = 1 + Math.floor(R() * 3); for (let i = 0; i < n; i++) put(ex, y + h - 1 - i, ez, CHERRYLEAF); }
      if (R() < 0.3) put(px, y + h + 4, pz, LOOTNEST);
    } else if (kind === 'glow') {
      // Leuchtbaum: hoher schlanker Stamm mit schirmförmigen Kronen
      const h = 9 + Math.floor(R() * 7), r = 3 + Math.floor(R() * 2);
      for (let i = 0; i < h; i++) put(x, y + i, z, GLOWLOG, true);
      for (const [yy, rr] of [[y + h, r], [y + Math.floor(h * 0.6), r - 1]]) {
        for (let dz = -rr; dz <= rr; dz++) for (let dx = -rr; dx <= rr; dx++) { const d = Math.hypot(dx, dz), c = R(); if (d <= rr + 0.3) { put(x + dx, yy + (d < rr - 1 ? 1 : 0), z + dz, GLOWLEAF); if (d > rr - 1 && c < 0.4) put(x + dx, yy - 1, z + dz, GLOWLEAF); } }
      }
      if (R() < 0.2) put(x, y + h + 2, z, LOOTNEST);
    } else if (kind === 'dead') {
      const h = 6 + Math.floor(R() * 6);
      for (let i = 0; i < h; i++) put(x, y + i, z, R() < 0.55 ? ROTWOOD : TRUNK, true);
      for (let a = 0; a < 2; a++) { const dx = R() < 0.5 ? 1 : -1, by = y + h - 2 - a * 2; put(x + dx, by, z, ROTWOOD, true); put(x + dx * 2, by + 1, z, ROTWOOD, true); }
      if (R() < 0.4) put(x, y + h, z, LOOTNEST);
    }
  },

  // ---------------------------------------------------------
  //  Licht: Himmelslicht + Blocklicht, Flood-Fill (BFS) im Ringpuffer
  // ---------------------------------------------------------
  // BFS-Ausbreitung ab den Zellen in q, nur innerhalb des Kastens (Weltkoordinaten)
  flood(q, n, sky, box) {
    const b = this.b, l = this.l, shift = sky ? 4 : 0, mask = sky ? 0xF0 : 0x0F;
    const cap = q.length, bx0 = box[0], by0 = box[1], bz0 = box[2], bx1 = box[3], by1 = box[4], bz1 = box[5];
    const bxm = bx0 & WM, bzm = bz0 & WM, cx = this.colCX, cz = this.colCZ;
    let head = 0, tail = n;
    while (head !== tail) {
      const i = q[head]; head = (head + 1) % cap;
      const v = (l[i] & mask) >> shift;
      if (v <= 1) continue;
      const y = i % WY, c = (i - y) / WY, sx = c & WM, sz = c >> 9;
      const wx = bx0 + ((sx - bxm) & WM), wz = bz0 + ((sz - bzm) & WM);
      for (let d = 0; d < 6; d++) {
        let nx = wx, ny = y, nz = wz;
        if (d === 0) nx--; else if (d === 1) nx++; else if (d === 2) nz--; else if (d === 3) nz++; else if (d === 4) ny--; else ny++;
        if (nx < bx0 || nx > bx1 || ny < by0 || ny > by1 || nz < bz0 || nz > bz1 || ny < 0 || ny >= WY) continue;
        if (d < 4) { const ccx = nx >> 4, ccz = nz >> 4, s = ((ccz & (NCW - 1)) * NCW) + (ccx & (NCW - 1)); if (cx[s] !== ccx || cz[s] !== ccz) continue; }
        const j = (((nz & WM) << 9) | (nx & WM)) * WY + ny;
        const id = b[j];
        if (OPAQ[id]) continue;
        let nv = v - 1 - LDIM[id];
        if (sky && d === 4 && v === 15 && !LDIM[id]) nv = 15; // Sonnenlicht fällt ungeschwächt nach unten
        if (nv <= ((l[j] & mask) >> shift)) continue;
        l[j] = (l[j] & ~mask) | (nv << shift);
        q[tail] = j; tail = (tail + 1) % cap;
      }
    }
  },
  // Licht in einem Kasten neu berechnen (ab Höhe y0 aufwärts)
  relightBox(x0, z0, x1, z1, y0) {
    const b = this.b, l = this.l, y1 = WY - 1;
    const big = (x1 - x0 + 1) * (z1 - z0 + 1) > 4000;
    const q = big ? (this._bq || (this._bq = new Int32Array(1 << 22))) : (this._rq || (this._rq = new Int32Array(1 << 18)));
    const box = [x0, y0, z0, x1, y1, z1];
    const isL = (x, z) => this.loaded(x >> 4, z >> 4);
    // Himmelslicht der Säulen neu
    for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
      if (!isL(x, z)) continue;
      const c = this.col(x, z), base = c * WY;
      let s = 15, hset = false;
      for (let y = WY - 1; y >= y0; y--) {
        const id = b[base + y];
        if (OPAQ[id]) { if (!hset) { this.height[c] = y; hset = true; } s = 0; l[base + y] = 0; continue; }
        if (s > 0) { s -= LDIM[id]; if (s < 0) s = 0; if (s < 15 && !hset) { this.height[c] = y; hset = true; } }
        l[base + y] = (s << 4) | (EMIT[id] || 0);
      }
      if (!hset && y0 === 0) this.height[c] = 0;
    }
    const ylo = Math.max(0, y0 - 1);
    for (const sky of [true, false]) {
      let n = 0;
      const push = i => { q[n++] = i; if (n >= q.length - 8) { this.flood(q, n, sky, box); n = 0; } };
      for (let z = z0 - 1; z <= z1 + 1; z++) for (let x = x0 - 1; x <= x1 + 1; x++) {
        if (!isL(x, z)) continue;
        const c = this.col(x, z), base = c * WY;
        const edge = x < x0 || x > x1 || z < z0 || z > z1 || x === x0 || x === x1 || z === z0 || z === z1;
        if (sky && !edge && y0 === 0) {
          // innen: nur dort, wo eine Nachbarsäule tiefer abgeschattet ist, muss Licht seitlich fließen
          const h = this.height[c];
          let mh = h;
          for (const [ax, az] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) if (isL(x + ax, z + az)) mh = Math.max(mh, this.height[this.col(x + ax, z + az)]);
          for (let y = h; y <= mh && y < WY; y++) if ((l[base + y] >> 4) > 1) push(base + y);
        } else if (!sky && !edge && y0 === 0) {
          for (let y = 1; y < WY; y++) if (l[base + y] & 15) push(base + y);
        } else {
          for (let y = ylo; y <= y1; y++) { const v = sky ? (l[base + y] >> 4) : (l[base + y] & 15); if (v > 1) push(base + y); }
        }
      }
      this.flood(q, n, sky, box);
    }
    for (let cz = (z0 - 1) >> 4; cz <= (z1 + 1) >> 4; cz++) for (let cx = (x0 - 1) >> 4; cx <= (x1 + 1) >> 4; cx++) for (let cy = Math.max(0, (y0 - 1) >> 4); cy < NCY; cy++) this.dirty.add(this.secKey(cx, cy, cz));
  },
  // Licht lokal neu berechnen (nach Abbauen/Setzen)
  relight(x, y, z) { this.relightBox(x - 15, z - 15, x + 15, z + 15, Math.max(0, y - 15)); },

  // ---------------------------------------------------------
  //  Strahl durch die Voxel (DDA)
  // ---------------------------------------------------------
  raycast(ox, oy, oz, dx, dy, dz, maxD, pred) {
    let x = Math.floor(ox), y = Math.floor(oy), z = Math.floor(oz);
    const sx = Math.sign(dx), sy = Math.sign(dy), sz = Math.sign(dz);
    const tdx = dx ? Math.abs(1 / dx) : 1e9, tdy = dy ? Math.abs(1 / dy) : 1e9, tdz = dz ? Math.abs(1 / dz) : 1e9;
    let tmx = dx ? ((sx > 0 ? x + 1 - ox : ox - x) * tdx) : 1e9;
    let tmy = dy ? ((sy > 0 ? y + 1 - oy : oy - y) * tdy) : 1e9;
    let tmz = dz ? ((sz > 0 ? z + 1 - oz : oz - z) * tdz) : 1e9;
    let face = [0, 0, 0], t = 0;
    for (let i = 0; i < 256 && t <= maxD; i++) {
      const id = this.get(x, y, z);
      if (pred(id, x, y, z)) return { x, y, z, id, face, t };
      if (tmx < tmy && tmx < tmz) { x += sx; t = tmx; tmx += tdx; face = [-sx, 0, 0]; }
      else if (tmy < tmz) { y += sy; t = tmy; tmy += tdy; face = [0, -sy, 0]; }
      else { z += sz; t = tmz; tmz += tdz; face = [0, 0, -sz]; }
    }
    return null;
  },

  // ---------------------------------------------------------
  //  Speichern: Samen + Änderungen (+ alte Insel als Grundlage)
  // ---------------------------------------------------------
  editsOut() {
    const o = {};
    for (const [k, m] of this.edits) { if (!m.size) continue; const a = []; for (const [i, id] of m) a.push(i, id); o[k] = a; }
    return o;
  },
  metaOut() { return { inf: 2, gv: this.gv, seed: this.seed, spawn: this.spawn, rooms: this.rooms, chests: this.chests || {}, edits: this.editsOut() }; },
  chestKey(x, y, z) { return x + ',' + y + ',' + z; },
  serialize() { return this.legacyStr || ''; },
  deserialize(str, meta) {
    this.reset(meta.seed || 1);
    this.gv = meta.gv || 1;
    this.spawn = meta.spawn; this.chests = meta.chests || {};
    for (const r of meta.rooms || []) { const k = r[0] + ',' + r[2]; if (!this._roomSet.has(k)) { this._roomSet.add(k); this.rooms.push(r); } }
    if (str) {
      // alte Insel-Welt (vor 2.8) oder deren Grundlage: als feste Chunks behalten
      const s = atob(str), N = LEG * WY * LEG, L = new Uint8Array(N);
      let p = 0;
      for (let k = 0; k + 2 < s.length; k += 3) { const v = s.charCodeAt(k), n = s.charCodeAt(k + 1) | (s.charCodeAt(k + 2) << 8); L.fill(v, p, Math.min(N, p + n)); p += n; }
      this.legacy = L; this.legacyStr = str;
    }
    if (meta.edits) for (const k in meta.edits) {
      const a = meta.edits[k], m = new Map();
      for (let i = 0; i + 1 < a.length; i += 2) m.set(a[i], a[i + 1]);
      this.edits.set(k, m);
    }
  },
};
