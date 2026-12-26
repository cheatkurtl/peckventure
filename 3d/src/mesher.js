// ============================================================
//  PECKVENTURE 3D – Chunk-Mesher mit weichem Licht und Eck-AO
// ============================================================
/* global GRASS, SWAMPGRASS, TALLGRASS, BUSH, GLOWSHROOM, HEARTROOT, TORCH, FLOWER_, LOOTNEST */
import { World, WY, CS } from './world.js';
import { RT, OPAQ, TEX, GLOW, WATER, FERN, FLOWER, MUSHROOM, GLOWFERN, BERRYBUSH, GLOWGRASS } from './blocks.js';
import { TEX_INDEX } from './textures.js';

const AO = [0.42, 0.62, 0.8, 1.0];
// Natürliche Texturen werden je Block zufällig gedreht (oben) oder gespiegelt (Seiten),
// damit sich auf großen Flächen kein Kachelmuster zeigt
const ROT_NAMES = ['leaves', 'birchleaf', 'autumnleaf', 'pineleaf', 'cherryleaf', 'glowleaf', 'dirt', 'grass_top', 'stone', 'deeprock', 'gravel', 'sand', 'clay', 'snow', 'mud', 'swamp_top', 'bedrock', 'sandstone_top', 'amber', 'iron', 'oak_top', 'pine_top', 'birch_top', 'rot_top', 'ice', 'glowmoss_top', 'mossstone', 'cherry_top', 'glow_top'];
const FLIP_NAMES = ['leaves', 'birchleaf', 'autumnleaf', 'pineleaf', 'cherryleaf', 'glowleaf', 'dirt', 'stone', 'deeprock', 'gravel', 'sand', 'clay', 'mud', 'bedrock', 'grass_side', 'snow_side', 'swamp_side', 'amber', 'iron', 'oak_side', 'pine_side', 'birch_side', 'rot_side', 'sandstone', 'glowmoss_side', 'mossstone', 'cherry_side', 'glow_side'];
let ROT = null, FLIP = null;
const SHADE = [0.82, 0.82, 1.0, 0.55, 0.7, 0.7]; // +X -X +Y -Y +Z -Z
const DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];

class Buf {
  constructor() { this.p = []; this.uv = []; this.l = []; this.s = []; this.i = []; this.n = 0; }
  quad(v, uv, L, S, flip) {
    const n = this.n;
    for (let k = 0; k < 4; k++) {
      this.p.push(v[k][0], v[k][1], v[k][2]);
      this.uv.push(uv[k][0], uv[k][1]);
      this.l.push(L[k][0], L[k][1], L[k][2], L[k][3]);
      this.s.push(S[0], S[1]);
    }
    if (flip) this.i.push(n + 1, n + 2, n + 3, n + 1, n + 3, n);
    else this.i.push(n, n + 1, n + 2, n, n + 2, n + 3);
    this.n += 4;
  }
  out(ox, oy, oz) {
    if (!this.n) return null;
    return {
      // kompaktes Format (16 statt 44 Byte je Ecke): Position in 1/64 Block relativ zum Abschnitt, Rest als Bytes
      // 4 Komponenten: Direct3D (ANGLE unter Windows) kennt kein 3×16-Bit-Format und müsste sonst umrechnen
      pos: (() => { const n = this.p.length / 3, o = new Int16Array(n * 4); for (let i = 0; i < n; i++) { o[i * 4] = Math.round((this.p[i * 3] - ox) * 64); o[i * 4 + 1] = Math.round((this.p[i * 3 + 1] - oy) * 64); o[i * 4 + 2] = Math.round((this.p[i * 3 + 2] - oz) * 64); } return o; })(),
      uv: Uint8Array.from(this.uv, v => Math.round(v * 255)),
      aL: Uint8Array.from(this.l, (v, i) => (i & 3) === 0 ? v : Math.round(v * 255)),
      aS: Uint8Array.from(this.s, (v, i) => (i & 1) === 0 ? Math.round(v * 255) : v),
      idx: this.n > 65535 ? new Uint32Array(this.i) : new Uint16Array(this.i),
    };
  }
}

// Zusatzgeometrie für die Foto-Texturen: abstehendes Laub und kurze Halme auf Wiesen
export const MeshOpt = { cards: false, grass: false };

function lightAt(x, y, z) { return World.light(x, y, z); }

export function buildSection(cx, cy, cz) {
  const B = World.b;
  const x0 = cx * CS, y0 = cy * CS, z0 = cz * CS;
  const op = new Buf(), cut = new Buf(), wat = new Buf(), tuft = new Buf(), halm = new Buf();
  const get = (x, y, z) => World.get(x, y, z);
  const v = [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]], uv = [[0, 0], [0, 0], [0, 0], [0, 0]], L = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
  const c = [0, 0, 0], q = [0, 0, 0], U = [0, 0, 0], V = [0, 0, 0];
  for (let z = z0; z < z0 + CS; z++) for (let x = x0; x < x0 + CS; x++) {
    const colBase = World.col(x, z) * WY;
    for (let y = y0; y < y0 + CS; y++) {
      const id = B[colBase + y];
      if (!id) continue;
      const rt = RT[id];
      if (rt === 3 || rt === 4) { // Kreuzpflanzen & Fackeln
        const li = lightAt(x, y, z);
        const sk = (li >> 4) / 15, bl = (li & 15) / 15;
        const layer = TEX_INDEX[TEX[id][0]];
        const h = hash(x, y, z);
        const jx = rt === 4 ? 0 : (h - 0.5) * 0.3, jz = rt === 4 ? 0 : (hash(z, x, y) - 0.5) * 0.3;
        const w = rt === 4 ? 0.32 : 0.48, ht = id === TALLGRASS || id === FERN ? 0.85 + h * 0.3 : (rt === 4 ? 0.8 : 1);
        const wind = (id === TALLGRASS || id === FERN || id === FLOWER || id === BUSH || id === GLOWFERN || id === BERRYBUSH) ? 1 : 0;
        const flags = wind + (GLOW[id] ? 2 : 0);
        const mx = x + 0.5 + jx, mz = z + 0.5 + jz;
        for (let d = 0; d < 2; d++) {
          const ax = d ? w : w, az = d ? -w : w;
          v[0] = [mx - ax, y, mz - az]; v[1] = [mx + ax, y, mz + az]; v[2] = [mx + ax, y + ht, mz + az]; v[3] = [mx - ax, y + ht, mz - az];
          uv[0] = [0, 0]; uv[1] = [1, 0]; uv[2] = [1, 1]; uv[3] = [0, 1];
          for (let k = 0; k < 4; k++) L[k] = [layer, sk, bl, k < 2 ? 0.8 : 1];
          cut.quad(v, uv, L, [0.92, flags], false);
        }
        continue;
      }
      if (MeshOpt.grass && (id === GRASS || id === SWAMPGRASS || id === GLOWGRASS) && y + 1 < WY && !B[colBase + y + 1]) {
        const h = hash(x, y, z);
        if (h < 0.62) {
          const li = lightAt(x, y + 1, z), sk = (li >> 4) / 15, bl = (li & 15) / 15, layer = id === GLOWGRASS ? TEX_INDEX.glowfern : TEX_INDEX.tallgrass, a0 = h * 40, ht = 0.3 + hash(z, x, y) * 0.24, tint = id === GRASS ? 0.95 : 0.65;
          const mx = x + 0.5 + (hash(y, z, x) - 0.5) * 0.4, mz = z + 0.5 + (hash(x, z, y) - 0.5) * 0.4;
          for (let d = 0; d < 2; d++) {
            const ax = Math.cos(a0 + d * 1.5) * 0.5, az = Math.sin(a0 + d * 1.5) * 0.5, y1 = y + 0.98;
            v[0] = [mx - ax, y1, mz - az]; v[1] = [mx + ax, y1, mz + az]; v[2] = [mx + ax, y1 + ht, mz + az]; v[3] = [mx - ax, y1 + ht, mz - az];
            uv[0] = [0, 0]; uv[1] = [1, 0]; uv[2] = [1, 1]; uv[3] = [0, 1];
            for (let k = 0; k < 4; k++) L[k] = [layer, sk, bl, k < 2 ? 0.75 : 1];
            halm.quad(v, uv, L, [tint, 17], false);
          }
        }
      }
      if (MeshOpt.cards && rt === 2) {
        // Blattbüschel nur an der Außenseite der Krone
        let open = 0; for (let d = 0; d < 6; d++) { const D = DIRS[d]; if (!get(x + D[0], y + D[1], z + D[2])) open++; }
        if (open) {
          let li = 0; for (let d = 0; d < 6; d++) { const D = DIRS[d], l = lightAt(x + D[0], y + D[1], z + D[2]); if ((l >> 4) * 16 + (l & 15) > (li >> 4) * 16 + (li & 15)) li = l; }
          const sk = (li >> 4) / 15, bl = (li & 15) / 15, layer = TEX_INDEX[TEX[id][0]], a0 = hash(x, y, z) * 6.28, r = 0.92, fl = 12 + (GLOW[id] ? 2 : 0), ti = (hash(z, y, x) - 0.5) * 0.7;
          for (let d = 0; d < 2; d++) {
            const a = a0 + d * 1.57, ax = Math.cos(a) * r, az = Math.sin(a) * r, lx = -Math.sin(a) * r * ti, lz = Math.cos(a) * r * ti, mx = x + 0.5, my = y + 0.5, mz = z + 0.5;
            v[0] = [mx - ax - lx, my - r, mz - az - lz]; v[1] = [mx + ax - lx, my - r, mz + az - lz]; v[2] = [mx + ax + lx, my + r, mz + az + lz]; v[3] = [mx - ax + lx, my + r, mz - az + lz];
            uv[0] = [0, 0]; uv[1] = [1, 0]; uv[2] = [1, 1]; uv[3] = [0, 1];
            for (let k = 0; k < 4; k++) L[k] = [layer, sk, bl, k < 2 ? 0.72 : 1];
            tuft.quad(v, uv, L, [0.95, fl], false);
          }
        }
      }
      const isWater = rt === 5, isGlass = rt === 7, isLeaf = rt === 2 || isGlass, isPlat = rt === 6;
      const target = isWater ? wat : isLeaf ? cut : op;
      for (let d = 0; d < 6; d++) {
        const D = DIRS[d];
        const nx = x + D[0], ny = y + D[1], nz = z + D[2];
        const nid = get(nx, ny, nz);
        if (isWater) { if (nid === WATER || OPAQ[nid]) continue; }
        else if (isLeaf) { if (OPAQ[nid] || nid === id) continue; }
        else if (isPlat) { if (OPAQ[nid] && d !== 3) continue; }
        else if (OPAQ[nid]) continue;
        const a = d >> 1, s = (d & 1) ? -1 : 1;
        const ua = (a + 1) % 3, va = (a + 2) % 3;
        U[0] = U[1] = U[2] = 0; V[0] = V[1] = V[2] = 0; U[ua] = 1; V[va] = 1;
        const tex = TEX[id][a === 1 ? (s > 0 ? 0 : 2) : 1];
        const layer = TEX_INDEX[tex];
        if (!ROT) { ROT = new Set(ROT_NAMES.map(n => TEX_INDEX[n])); FLIP = new Set(FLIP_NAMES.map(n => TEX_INDEX[n])); }
        const hv = (ROT.has(layer) || FLIP.has(layer)) ? (hash(x, y, z) * 8) | 0 : 0;
        const corners = s > 0 ? [[0, 0], [1, 0], [1, 1], [0, 1]] : [[0, 0], [0, 1], [1, 1], [1, 0]];
        let aoSum02 = 0, aoSum13 = 0;
        for (let k = 0; k < 4; k++) {
          const cu = corners[k][0], cv = corners[k][1];
          c[0] = x; c[1] = y; c[2] = z;
          c[a] += s > 0 ? 1 : 0; c[ua] += cu; c[va] += cv;
          let py = c[1];
          if (isWater && d === 2) py -= 0.12;
          if (isPlat) { if (a === 1) py = s > 0 ? y + 1 : y + 0.78; else py = c[1] === y ? y + 0.78 : y + 1; }
          v[k] = [c[0], py, c[2]];
          // UV: Seitentexturen stehen aufrecht
          let tu, tv;
          const ox = c[0] - x, oy = c[1] - y, oz = c[2] - z;
          if (a === 1) { tu = ox; tv = oz; } else if (a === 0) { tu = s > 0 ? 1 - oz : oz; tv = oy; } else { tu = s > 0 ? ox : 1 - ox; tv = oy; }
          if (isPlat && a !== 1) tv = tv * 0.22 + 0.78;
          if (hv) {
            if (a === 1 && ROT.has(layer)) { for (let r = hv & 3; r > 0; r--) { const t0 = tu; tu = tv; tv = 1 - t0; } }
            else if (a !== 1 && FLIP.has(layer) && (hv & 4)) tu = 1 - tu;
          }
          uv[k] = [tu, tv];
          // Nachbarzellen für AO & weiches Licht
          q[0] = nx; q[1] = ny; q[2] = nz;
          const du = cu ? 1 : -1, dv = cv ? 1 : -1;
          const s1x = q[0] + U[0] * du, s1y = q[1] + U[1] * du, s1z = q[2] + U[2] * du;
          const s2x = q[0] + V[0] * dv, s2y = q[1] + V[1] * dv, s2z = q[2] + V[2] * dv;
          const ccx = s1x + V[0] * dv, ccy = s1y + V[1] * dv, ccz = s1z + V[2] * dv;
          const o1 = OPAQ[get(s1x, s1y, s1z)], o2 = OPAQ[get(s2x, s2y, s2z)];
          const oc = (o1 && o2) ? 1 : OPAQ[get(ccx, ccy, ccz)];
          const ao = (o1 && o2) ? 0 : 3 - o1 - o2 - oc;
          let sk = 0, bl = 0, cnt = 0;
          const l0 = lightAt(nx, ny, nz); sk += l0 >> 4; bl += l0 & 15; cnt++;
          if (!o1) { const l1 = lightAt(s1x, s1y, s1z); sk += l1 >> 4; bl += l1 & 15; cnt++; }
          if (!o2) { const l2 = lightAt(s2x, s2y, s2z); sk += l2 >> 4; bl += l2 & 15; cnt++; }
          if (!oc) { const l3 = lightAt(ccx, ccy, ccz); sk += l3 >> 4; bl += l3 & 15; cnt++; }
          if (isLeaf || isWater) { const lo = lightAt(x, y, z); sk = Math.max(sk / cnt, (lo >> 4)) * cnt; }
          L[k] = [layer, sk / cnt / 15, bl / cnt / 15, isWater ? 1 : AO[ao]];
          if (k === 0 || k === 2) aoSum02 += ao; else aoSum13 += ao;
        }
        const flags = (isLeaf && !isGlass ? 4 : 0) + (GLOW[id] ? 2 : 0);
        target.quad(v, uv, L, [SHADE[d], flags], aoSum02 < aoSum13);
      }
    }
  }
  return { op: op.out(x0, y0, z0), cut: cut.out(x0, y0, z0), wat: wat.out(x0, y0, z0), tuft: tuft.out(x0, y0, z0), halm: halm.out(x0, y0, z0) };
}

function hash(x, y, z) {
  let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1440662683)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
void MUSHROOM;
