// ============================================================
//  PECKVENTURE 3D – Voxel-Welt: Speicher, Generator, Licht
// ============================================================
/* global AIR, DIRT, GRASS, STONE, TRUNK, LEAVES, PLANK, ROTWOOD, AMBER, IRON, CRYSTAL, TORCH, SNOW, MUD, DEEPROCK,
   HEARTROOT, BUSH, TALLGRASS, LOOTNEST, GLOWSHROOM, BEDROCK, BIRCH, PINELEAF, BIRCHLEAF, AUTUMNLEAF, SWAMPGRASS,
   mulberry32, hash2 */
import { WATER, SAND, PINE, FLOWER, GRAVEL, CLAY, FERN, MUSHROOM, ICE, OPAQ, LDIM, EMIT, RT, SOLID } from './blocks.js';

export const WX = 384, WZ = 384, WY = 96, SEA = 30;
export const CS = 16; // Chunk-Kantenlänge
export const NCX = WX / CS, NCZ = WZ / CS, NCY = WY / CS;

export const BIOMES = [
  { n: 'Eichenwald', grass: GRASS, trees: 0.034, tree: 'oak' },
  { n: 'Birkenhain', grass: GRASS, trees: 0.03, tree: 'birch' },
  { n: 'Kiefernhöhen', grass: SNOW, trees: 0.028, tree: 'pine' },
  { n: 'Moorsenke', grass: SWAMPGRASS, trees: 0.012, tree: 'dead' },
  { n: 'Herbstwald', grass: GRASS, trees: 0.03, tree: 'autumn' },
  { n: 'Lichtung', grass: GRASS, trees: 0.004, tree: 'oak' },
];

// ---------- 3D-Rauschen ----------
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

export const World = {
  b: null,        // Blöcke
  l: null,        // Licht: hohe 4 Bit Himmel, niedrige 4 Bit Block
  height: null,   // höchster lichtblockender Block je Säule
  biome: null, surf: null,
  dmg: new Map(), seed: 0, spawn: [0, 0, 0],
  dirty: new Set(), // Chunk-Schlüssel zum Neubauen
  rooms: [],
  onChange: null,

  idx(x, y, z) { return (z * WX + x) * WY + y; },
  inside(x, y, z) { return x >= 0 && x < WX && z >= 0 && z < WZ && y >= 0 && y < WY; },
  get(x, y, z) {
    if (y < 0) return BEDROCK;
    if (x < 0 || x >= WX || z < 0 || z >= WZ) return y < SEA - 4 ? STONE : AIR;
    if (y >= WY) return AIR;
    return this.b[(z * WX + x) * WY + y];
  },
  light(x, y, z) {
    if (y >= WY) return 0xF0;
    if (x < 0 || x >= WX || z < 0 || z >= WZ || y < 0) return 0;
    return this.l[(z * WX + x) * WY + y];
  },
  solidAt(x, y, z) { return SOLID[this.get(x, y, z)] === 1; },
  surfaceY(x, z) { x = Math.max(0, Math.min(WX - 1, x | 0)); z = Math.max(0, Math.min(WZ - 1, z | 0)); return this.surf[z * WX + x]; },
  topSolid(x, z) { x = x | 0; z = z | 0; if (x < 0 || z < 0 || x >= WX || z >= WZ) return SEA; for (let y = WY - 1; y > 0; y--) if (SOLID[this.get(x, y, z)]) return y; return 0; },
  biomeAt(x, z) { x = Math.max(0, Math.min(WX - 1, x | 0)); z = Math.max(0, Math.min(WZ - 1, z | 0)); return this.biome[z * WX + x]; },

  markDirty(x, y, z) {
    const cx = x >> 4, cy = y >> 4, cz = z >> 4;
    for (let dz = -1; dz <= 1; dz++) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const nx = (x + dx) >> 4, ny = (y + dy) >> 4, nz = (z + dz) >> 4;
      if (nx < 0 || ny < 0 || nz < 0 || nx >= NCX || ny >= NCY || nz >= NCZ) continue;
      this.dirty.add((nz * NCX + nx) * NCY + ny);
    }
    void cx; void cy; void cz;
  },
  set(x, y, z, id) {
    if (!this.inside(x, y, z)) return;
    const i = this.idx(x, y, z);
    if (this.b[i] === id) return;
    this.b[i] = id;
    this.dmg.delete(i);
    this.relight(x, y, z);
    if (this.onChange) this.onChange(x, y, z, id);
  },

  // ---------------------------------------------------------
  //  Generator (als Generator-Funktion mit Fortschritt)
  // ---------------------------------------------------------
  *generate(seed) {
    this.seed = seed;
    const N = WX * WY * WZ;
    this.b = new Uint8Array(N); this.l = new Uint8Array(N);
    this.biome = new Uint8Array(WX * WZ); this.surf = new Uint8Array(WX * WZ);
    this.dmg = new Map(); this.dirty = new Set(); this.rooms = []; this.chests = {};
    const R = mulberry32(seed);
    const S = seed % 10000;
    yield ['Hügel werden geformt', 0.02];
    // Höhenkarte + Biome
    const hmap = new Float32Array(WX * WZ);
    for (let z = 0; z < WZ; z++) {
      for (let x = 0; x < WX; x++) {
        const bn = f2(x / 140, z / 140, S + 7, 2), bt = f2(x / 90 + 50, z / 90, S + 9, 2);
        let b = 0;
        if (bn > 0.62) b = 2; else if (bn < 0.36) b = 3; else if (bt > 0.6) b = 1; else if (bt < 0.38) b = 4; else b = f2(x / 60, z / 60, S + 13, 2) > 0.66 ? 5 : 0;
        // Rand: Wasser rundherum (Insel-Gefühl)
        const ex = Math.min(x, WX - 1 - x, z, WZ - 1 - z);
        const edge = ex < 24 ? (24 - ex) / 24 : 0;
        let h = 38 + (f2(x / 70, z / 70, S, 4) - 0.5) * 26 + (f2(x / 22, z / 22, S + 3, 3) - 0.5) * 7;
        if (b === 2) h += 8 + Math.max(0, f2(x / 40, z / 40, S + 5, 3) - 0.45) * 50;
        if (b === 3) h = 31 + (h - 38) * 0.25;
        h -= edge * edge * 22;
        hmap[z * WX + x] = h;
        this.biome[z * WX + x] = b;
      }
      if (z % 48 === 0) yield ['Hügel werden geformt', 0.02 + z / WZ * 0.12];
    }
    // Säulen füllen
    for (let z = 0; z < WZ; z++) {
      for (let x = 0; x < WX; x++) {
        const k = z * WX + x, h = Math.max(4, Math.min(WY - 12, Math.round(hmap[k]))), b = this.biome[k];
        this.surf[k] = h;
        const base = (z * WX + x) * WY;
        const dirtD = 3 + ((hash2(x, z, S) * 3) | 0);
        const beach = h <= SEA + 1 && b !== 3;
        for (let y = 0; y <= h; y++) {
          let id;
          if (y === 0) id = BEDROCK;
          else if (y < 3 && hash2(x, z, y) < 0.5) id = BEDROCK;
          else if (y < 16) id = DEEPROCK;
          else if (y < h - dirtD) id = STONE;
          else if (y < h) id = beach ? SAND : (b === 3 ? MUD : DIRT);
          else id = beach ? SAND : (h > 66 && b === 2 ? SNOW : BIOMES[b].grass);
          if (b === 2 && y === h && h < 50) id = GRASS;
          this.b[base + y] = id;
        }
        if (h < SEA) for (let y = h + 1; y <= SEA; y++) this.b[base + y] = (b === 2 && y === SEA) ? ICE : WATER;
        if (h < SEA && b !== 3) { this.b[base + h] = hash2(x, z, 5) < 0.5 ? SAND : (hash2(x, z, 6) < 0.5 ? GRAVEL : CLAY); }
      }
      if (z % 48 === 0) yield ['Erde wird geschichtet', 0.14 + z / WZ * 0.12];
    }
    // Höhlen: grobes 3D-Rauschen, interpoliert
    yield ['Höhlen werden gegraben', 0.27];
    const G = 4, gx = WX / G + 1, gy = WY / G + 1, gz = WZ / G + 1;
    const grid = new Float32Array(gx * gy * gz), grid2 = new Float32Array(gx * gy * gz);
    for (let z = 0; z < gz; z++) for (let y = 0; y < gy; y++) for (let x = 0; x < gx; x++) {
      const X = x * G, Y = y * G, Z = z * G;
      grid[(z * gy + y) * gx + x] = n3(X / 28, Y / 18, Z / 28, S + 21) * 0.65 + n3(X / 11, Y / 9, Z / 11, S + 22) * 0.35;
      grid2[(z * gy + y) * gx + x] = n3(X / 40, Y / 26, Z / 40, S + 23);
    }
    const tri = (gr, x, y, z) => {
      const fx = x / G, fy = y / G, fz = z / G, xi = fx | 0, yi = fy | 0, zi = fz | 0, u = fx - xi, v = fy - yi, w = fz - zi;
      const at = (a, b, c) => gr[((zi + c) * gy + yi + b) * gx + xi + a];
      const L = (a, b, t) => a + (b - a) * t;
      return L(L(L(at(0, 0, 0), at(1, 0, 0), u), L(at(0, 1, 0), at(1, 1, 0), u), v), L(L(at(0, 0, 1), at(1, 0, 1), u), L(at(0, 1, 1), at(1, 1, 1), u), v), w);
    };
    for (let z = 0; z < WZ; z++) {
      for (let x = 0; x < WX; x++) {
        const k = z * WX + x, h = this.surf[k], base = k * WY;
        for (let y = 3; y < h - 3; y++) {
          const v = tri(grid, x, y, z);
          // "Spaghetti"-Gänge: Band um 0.5
          const band = Math.abs(v - 0.5);
          const big = tri(grid2, x, y, z);
          const depthF = y < 24 ? 0.055 : 0.04;
          if (band < depthF || (big > 0.72 && y < 40)) this.b[base + y] = y < 8 ? AIR : AIR;
        }
      }
      if (z % 32 === 0) yield ['Höhlen werden gegraben', 0.27 + z / WZ * 0.2];
    }
    // Erze
    yield ['Bernstein und Erze', 0.48];
    const vein = (id, count, ymin, ymax, size, inId) => {
      for (let i = 0; i < count; i++) {
        let x = Math.floor(R() * WX), y = ymin + Math.floor(R() * (ymax - ymin)), z = Math.floor(R() * WZ);
        for (let k = 0; k < size; k++) {
          if (this.inside(x, y, z) && inId.includes(this.b[this.idx(x, y, z)])) this.b[this.idx(x, y, z)] = id;
          x += Math.floor(R() * 3) - 1; y += Math.floor(R() * 3) - 1; z += Math.floor(R() * 3) - 1;
        }
      }
    };
    vein(AMBER, 900, 18, 58, 6, [STONE, DIRT]);
    vein(IRON, 1100, 8, 44, 7, [STONE, DEEPROCK]);
    vein(CRYSTAL, 380, 3, 20, 5, [DEEPROCK]);
    vein(GRAVEL, 500, 10, 50, 10, [STONE]);
    vein(CLAY, 220, 24, 44, 8, [DIRT, STONE]);
    // Höhlendeko: Leuchtpilze, Herzwurzeln, Pilze
    yield ['Pilze sprießen im Dunkeln', 0.55];
    for (let i = 0; i < 26000; i++) {
      const x = Math.floor(R() * WX), z = Math.floor(R() * WZ), y = 4 + Math.floor(R() * 50);
      const i0 = this.idx(x, y, z);
      if (this.b[i0] !== AIR || !SOLID[this.b[i0 - 1]] || y > this.surf[z * WX + x] - 4) continue;
      const r = R();
      this.b[i0] = r < 0.55 ? GLOWSHROOM : r < 0.62 ? HEARTROOT : r < 0.85 ? MUSHROOM : AIR;
    }
    // Bäume & Pflanzen
    yield ['Bäume werden gepflanzt', 0.6];
    for (let z = 3; z < WZ - 3; z++) {
      for (let x = 3; x < WX - 3; x++) {
        const k = z * WX + x, h = this.surf[k], b = this.biome[k], top = this.b[k * WY + h];
        if (top !== GRASS && top !== SNOW && top !== SWAMPGRASS) continue;
        if (this.b[k * WY + h + 1] !== AIR) continue;
        const r = hash2(x, z, S + 77);
        const dens = BIOMES[b].trees * (0.6 + f2(x / 30, z / 30, S + 99, 2) * 0.9);
        if (r < dens) { this.tree(x, h + 1, z, BIOMES[b].tree, R); continue; }
        const r2 = hash2(x, z, S + 78);
        if (top === GRASS || top === SWAMPGRASS) {
          if (r2 < 0.09) this.b[k * WY + h + 1] = TALLGRASS;
          else if (r2 < 0.12) this.b[k * WY + h + 1] = b === 5 ? FLOWER : FERN;
          else if (r2 < 0.135) this.b[k * WY + h + 1] = FLOWER;
          else if (r2 < 0.142) this.b[k * WY + h + 1] = BUSH;
          else if (r2 < 0.146) this.b[k * WY + h + 1] = MUSHROOM;
          else if (b === 5 && r2 < 0.32) this.b[k * WY + h + 1] = FLOWER;
        } else if (top === SNOW && r2 < 0.04) this.b[k * WY + h + 1] = FERN;
      }
      if (z % 48 === 0) yield ['Bäume werden gepflanzt', 0.6 + z / WZ * 0.15];
    }
    // Alte Spechthöhlen unter der Erde
    yield ['Alte Spechthöhlen', 0.76];
    for (let i = 0; i < 22; i++) {
      const x = 20 + Math.floor(R() * (WX - 40)), z = 20 + Math.floor(R() * (WZ - 40)), y = 12 + Math.floor(R() * 20);
      if (y > this.surf[z * WX + x] - 8) continue;
      const w = 5 + Math.floor(R() * 4), d = 5 + Math.floor(R() * 4), hh = 4;
      for (let dz = 0; dz < d; dz++) for (let dx = 0; dx < w; dx++) for (let dy = 0; dy < hh; dy++) {
        const wall = dx === 0 || dz === 0 || dx === w - 1 || dz === d - 1 || dy === 0 || dy === hh - 1;
        this.b[this.idx(x + dx, y + dy, z + dz)] = wall ? PLANK : AIR;
      }
      this.b[this.idx(x + 1, y + 1, z + 1)] = TORCH; this.b[this.idx(x + w - 2, y + 1, z + d - 2)] = TORCH;
      this.b[this.idx(x + (w >> 1), y + 1, z + (d >> 1))] = LOOTNEST;
      // Eingang
      this.b[this.idx(x + (w >> 1), y + 1, z)] = AIR; this.b[this.idx(x + (w >> 1), y + 2, z)] = AIR;
      this.rooms.push([x, y, z, w, d]);
    }
    // Spawn
    const cx = WX >> 1, cz = WZ >> 1;
    let best = null;
    for (let r = 0; r < 60 && !best; r += 2) for (let a = 0; a < 16 && !best; a++) {
      const x = Math.round(cx + Math.cos(a / 16 * Math.PI * 2) * r), z = Math.round(cz + Math.sin(a / 16 * Math.PI * 2) * r);
      const h = this.surf[z * WX + x];
      if (h > SEA + 1 && this.b[this.idx(x, h, z)] === GRASS && this.biome[z * WX + x] !== 2) best = [x, h + 1, z];
    }
    this.spawn = best || [cx, this.surf[cz * WX + cx] + 1, cz];
    // ein Baum direkt neben dem Start, damit man sofort klettern kann
    this.tree(this.spawn[0] + 3, this.topSolid(this.spawn[0] + 3, this.spawn[2] + 2) + 1, this.spawn[2] + 2, 'oak', R);
    yield ['Licht fällt in den Wald', 0.8];
    this.computeAllLight();
    yield ['Fertig', 1];
  },

  tree(x, y, z, kind, R) {
    const put = (px, py, pz, id, over) => { if (!this.inside(px, py, pz)) return; const i = this.idx(px, py, pz); if (over || this.b[i] === AIR || this.b[i] === TALLGRASS || RT[this.b[i]] === 2) this.b[i] = id; };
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
    } else if (kind === 'dead') {
      const h = 6 + Math.floor(R() * 6);
      for (let i = 0; i < h; i++) put(x, y + i, z, R() < 0.55 ? ROTWOOD : TRUNK, true);
      for (let a = 0; a < 2; a++) { const dx = R() < 0.5 ? 1 : -1, by = y + h - 2 - a * 2; put(x + dx, by, z, ROTWOOD, true); put(x + dx * 2, by + 1, z, ROTWOOD, true); }
      if (R() < 0.4) put(x, y + h, z, LOOTNEST);
    }
  },

  // ---------------------------------------------------------
  //  Licht: Himmelslicht + Blocklicht, Flood-Fill (BFS)
  // ---------------------------------------------------------
  computeAllLight() {
    const b = this.b, l = this.l;
    l.fill(0);
    this.height = new Uint8Array(WX * WZ);
    for (let z = 0; z < WZ; z++) for (let x = 0; x < WX; x++) {
      const base = (z * WX + x) * WY;
      let s = 15, hs = false;
      for (let y = WY - 1; y >= 0; y--) {
        const id = b[base + y];
        if (OPAQ[id]) { if (!hs) { this.height[z * WX + x] = y; hs = true; } break; }
        s -= LDIM[id]; if (s < 0) s = 0;
        l[base + y] = s << 4;
        if (s < 15 && !hs) { this.height[z * WX + x] = y; hs = true; }
      }
    }
    const qs = new Int32Array(1 << 21);
    // Himmelslicht seitlich ausbreiten: nur Zellen, deren Nachbarsäule tiefer abgeschattet ist
    let n = 0;
    for (let z = 0; z < WZ; z++) for (let x = 0; x < WX; x++) {
      const h = this.height[z * WX + x];
      let mh = h;
      if (x > 0) mh = Math.max(mh, this.height[z * WX + x - 1]);
      if (x < WX - 1) mh = Math.max(mh, this.height[z * WX + x + 1]);
      if (z > 0) mh = Math.max(mh, this.height[(z - 1) * WX + x]);
      if (z < WZ - 1) mh = Math.max(mh, this.height[(z + 1) * WX + x]);
      const base = (z * WX + x) * WY;
      for (let y = h; y <= mh && y < WY; y++) if ((l[base + y] >> 4) > 1) { qs[n++] = base + y; if (n >= qs.length - 8) { this.flood(qs, n, true); n = 0; } }
    }
    this.flood(qs, n, true);
    n = 0;
    for (let i = 0; i < b.length; i++) { const e = EMIT[b[i]]; if (e) { l[i] = (l[i] & 0xF0) | e; qs[n++] = i; } }
    this.flood(qs, n, false);
  },
  // BFS-Ausbreitung ab den Zellen in q
  flood(q, n, sky, box) {
    const b = this.b, l = this.l, shift = sky ? 4 : 0, mask = sky ? 0xF0 : 0x0F;
    let head = 0, tail = n;
    const cap = q.length;
    const SX = WY, SZ = WX * WY;
    while (head !== tail) {
      const i = q[head]; head = (head + 1) % cap;
      const v = (l[i] & mask) >> shift;
      if (v <= 1) continue;
      const y = i % WY, xz = (i - y) / WY, x = xz % WX, z = (xz - x) / WX;
      for (let d = 0; d < 6; d++) {
        let j, nx = x, ny = y, nz = z;
        if (d === 0) { if (x === 0) continue; j = i - SX; nx--; }
        else if (d === 1) { if (x === WX - 1) continue; j = i + SX; nx++; }
        else if (d === 2) { if (z === 0) continue; j = i - SZ; nz--; }
        else if (d === 3) { if (z === WZ - 1) continue; j = i + SZ; nz++; }
        else if (d === 4) { if (y === 0) continue; j = i - 1; ny--; }
        else { if (y === WY - 1) continue; j = i + 1; ny++; }
        if (box && (nx < box[0] || nx > box[3] || ny < box[1] || ny > box[4] || nz < box[2] || nz > box[5])) continue;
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
  // Licht lokal neu berechnen (nach Abbauen/Setzen)
  relight(x, y, z) {
    const R0 = 15;
    const x0 = Math.max(0, x - R0), x1 = Math.min(WX - 1, x + R0), z0 = Math.max(0, z - R0), z1 = Math.min(WZ - 1, z + R0);
    const y0 = Math.max(0, y - R0), y1 = WY - 1;
    const b = this.b, l = this.l;
    const q = this._rq || (this._rq = new Int32Array(1 << 18));
    // Himmelslicht der Säulen neu
    for (let zz = z0; zz <= z1; zz++) for (let xx = x0; xx <= x1; xx++) {
      const base = (zz * WX + xx) * WY;
      let s = 15, hset = false;
      for (let yy = WY - 1; yy >= y0; yy--) {
        const id = b[base + yy];
        if (OPAQ[id]) { if (!hset) { this.height[zz * WX + xx] = yy; hset = true; } s = 0; l[base + yy] = 0; continue; }
        if (s > 0) { s -= LDIM[id]; if (s < 0) s = 0; }
        l[base + yy] = (s << 4) | (EMIT[id] || 0);
      }
    }
    // Quellen: alle beleuchteten Zellen in der Box und ihr Rand; Ausbreitung nur innerhalb der Box
    const ylo = Math.max(0, y0 - 1);
    for (const sky of [true, false]) {
      let n = 0;
      for (let zz = z0 - 1; zz <= z1 + 1; zz++) for (let xx = x0 - 1; xx <= x1 + 1; xx++) {
        if (xx < 0 || zz < 0 || xx >= WX || zz >= WZ) continue;
        const base = (zz * WX + xx) * WY;
        for (let yy = ylo; yy <= y1; yy++) {
          const v = sky ? (l[base + yy] >> 4) : (l[base + yy] & 15);
          if (v > 1 && n < q.length - 8) q[n++] = base + yy;
        }
      }
      this.flood(q, n, sky, [x0, y0, z0, x1, y1, z1]);
    }
    for (let cz = z0 >> 4; cz <= z1 >> 4; cz++) for (let cx = x0 >> 4; cx <= x1 >> 4; cx++) for (let cy = Math.max(0, (y0 - 1) >> 4); cy < NCY; cy++) this.dirty.add((cz * NCX + cx) * NCY + cy);
  },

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
  //  Speichern: RLE über das Blockfeld
  // ---------------------------------------------------------
  // Zusatzdaten der Welt (für Speichern und Mehrspieler)
  metaOut() { return { seed: this.seed, spawn: this.spawn, rooms: this.rooms, chests: this.chests || {} }; },
  chestKey(x, y, z) { return x + ',' + y + ',' + z; },
  serialize() {
    const b = this.b, out = [];
    let i = 0;
    while (i < b.length) {
      const v = b[i]; let n = 1;
      while (i + n < b.length && b[i + n] === v && n < 65535) n++;
      out.push(v, n & 255, n >> 8);
      i += n;
    }
    const u = new Uint8Array(out);
    let s = '';
    for (let k = 0; k < u.length; k += 0x8000) s += String.fromCharCode.apply(null, u.subarray(k, k + 0x8000));
    return btoa(s);
  },
  deserialize(str, meta) {
    const s = atob(str);
    const N = WX * WY * WZ;
    this.b = new Uint8Array(N); this.l = new Uint8Array(N);
    let p = 0;
    for (let k = 0; k < s.length; k += 3) {
      const v = s.charCodeAt(k), n = s.charCodeAt(k + 1) | (s.charCodeAt(k + 2) << 8);
      this.b.fill(v, p, p + n); p += n;
    }
    this.seed = meta.seed; this.spawn = meta.spawn; this.rooms = meta.rooms || []; this.chests = meta.chests || {};
    this.biome = new Uint8Array(WX * WZ); this.surf = new Uint8Array(WX * WZ);
    const S = this.seed % 10000;
    for (let z = 0; z < WZ; z++) for (let x = 0; x < WX; x++) {
      const bn = f2(x / 140, z / 140, S + 7, 2), bt = f2(x / 90 + 50, z / 90, S + 9, 2);
      let bb = 0;
      if (bn > 0.62) bb = 2; else if (bn < 0.36) bb = 3; else if (bt > 0.6) bb = 1; else if (bt < 0.38) bb = 4; else bb = f2(x / 60, z / 60, S + 13, 2) > 0.66 ? 5 : 0;
      this.biome[z * WX + x] = bb;
      let h = WY - 1; const base = (z * WX + x) * WY;
      while (h > 0 && !SOLID[this.b[base + h]]) h--;
      this.surf[z * WX + x] = h;
    }
    this.dmg = new Map(); this.dirty = new Set();
    this.computeAllLight();
  },
};
