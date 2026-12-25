// ============================================================
//  PECKVENTURE 3D – HD-Texturen
//  Macht aus den 32er-Texturen 64er oder 128er mit Feinstruktur,
//  dazu eine Normal-Map (Relief für das Licht) und eine Glanz-Map.
//  Alles wird beim Start berechnet - keine Bilddateien.
// ============================================================
/* global mulberry32 */

// Material je Textur: [Relief, Feinkorn, Glanz, Hohlraum-Abdunklung]
const MAT = {
  stone: [3.2, 0.2, 0.12, 0.5], deeprock: [3.4, 0.2, 0.1, 0.55], bedrock: [3.8, 0.22, 0.05, 0.6], gravel: [3.6, 0.22, 0.06, 0.6],
  amber: [2.2, 0.1, 0.55, 0.3], iron: [2.6, 0.16, 0.35, 0.4], crystal: [1.6, 0.08, 0.9, 0.2],
  dirt: [2.6, 0.24, 0.03, 0.45], mud: [1.8, 0.18, 0.35, 0.35], sand: [1.4, 0.26, 0.04, 0.25], clay: [1.6, 0.16, 0.1, 0.3],
  snow: [0.9, 0.12, 0.25, 0.15], snow_side: [1.6, 0.16, 0.15, 0.3], ice: [0.8, 0.06, 0.85, 0.1],
  grass_top: [2.4, 0.22, 0.06, 0.45], grass_side: [2.4, 0.2, 0.05, 0.45], swamp_top: [2.2, 0.2, 0.2, 0.4], swamp_side: [2.2, 0.2, 0.1, 0.4],
  oak_side: [3.6, 0.18, 0.04, 0.6], pine_side: [3.6, 0.18, 0.04, 0.6], birch_side: [2.4, 0.14, 0.08, 0.45], rot_side: [3.4, 0.2, 0.04, 0.6],
  oak_top: [2.2, 0.14, 0.06, 0.4], birch_top: [2.2, 0.14, 0.06, 0.4], pine_top: [2.2, 0.14, 0.06, 0.4], rot_top: [2.4, 0.16, 0.04, 0.45],
  plank: [2.0, 0.12, 0.1, 0.4], darkplank: [2.0, 0.12, 0.12, 0.4], lightplank: [2.0, 0.12, 0.1, 0.4], platform: [2.0, 0.12, 0.1, 0.4],
  leaves: [2.0, 0.16, 0.18, 0.4], pineleaf: [2.0, 0.16, 0.16, 0.4], birchleaf: [2.0, 0.16, 0.18, 0.4], autumnleaf: [2.0, 0.16, 0.18, 0.4],
  brick: [3.0, 0.18, 0.06, 0.6], stonebrick: [3.0, 0.18, 0.08, 0.6], mossbrick: [3.0, 0.2, 0.06, 0.6], smoothstone: [1.4, 0.1, 0.2, 0.35],
  sandstone: [2.2, 0.18, 0.05, 0.45], sandstone_top: [1.8, 0.16, 0.05, 0.4],
  cherryleaf: [2.0, 0.16, 0.18, 0.4], glowleaf: [2.0, 0.16, 0.3, 0.4], cherry_side: [2.8, 0.16, 0.06, 0.5], glow_side: [3.2, 0.16, 0.14, 0.55],
  glowmoss_top: [2.4, 0.22, 0.15, 0.45], glowmoss_side: [2.4, 0.2, 0.08, 0.45], cactus_side: [2.6, 0.14, 0.2, 0.45], mossstone: [3.2, 0.22, 0.08, 0.55],
  shrine_side: [3.0, 0.14, 0.25, 0.5], shrineoff_side: [3.0, 0.14, 0.1, 0.5],
  glass: [0.6, 0.02, 1.0, 0.0], water: [0.5, 0.04, 1.0, 0.0], lantern: [1.6, 0.06, 0.6, 0.3],
  chest_top: [2.2, 0.1, 0.2, 0.45], chest_side: [2.2, 0.1, 0.2, 0.45], nest_side: [3.0, 0.2, 0.04, 0.55], nest_top: [3.0, 0.2, 0.04, 0.55],
};
const DEF = [1.8, 0.12, 0.08, 0.35];

// kachelbares Wertrauschen in voller HD-Auflösung
function tileNoise(S, cells, seed) {
  const r = mulberry32(seed), g = new Float32Array(cells * cells);
  for (let i = 0; i < g.length; i++) g[i] = r();
  const out = new Float32Array(S * S), f = cells / S;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const fx = x * f, fy = y * f, x0 = Math.floor(fx), y0 = Math.floor(fy);
    let tx = fx - x0, ty = fy - y0; tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
    const x1 = (x0 + 1) % cells, y1 = (y0 + 1) % cells;
    const a = g[y0 * cells + x0], b = g[y0 * cells + x1], c = g[y1 * cells + x0], d = g[y1 * cells + x1];
    out[y * S + x] = a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty;
  }
  return out;
}
function detailField(S, seed) {
  const f = new Float32Array(S * S);
  let amp = 0.5, tot = 0;
  for (let c = 8, o = 0; c <= S; c *= 2, o++) {
    const n = tileNoise(S, c, seed + o * 101);
    for (let i = 0; i < f.length; i++) f[i] += n[i] * amp;
    tot += amp; amp *= 0.62;
  }
  for (let i = 0; i < f.length; i++) f[i] /= tot;
  return f;
}

// Catmull-Rom-Gewichte
function cr(t) {
  const t2 = t * t, t3 = t2 * t;
  return [(-t3 + 2 * t2 - t) * 0.5, (3 * t3 - 5 * t2 + 2) * 0.5, (-3 * t3 + 4 * t2 + t) * 0.5, (t3 - t2) * 0.5];
}

// low: Uint8Array (TSZ*TSZ*4*count, Zeilen schon für WebGL gespiegelt) → { albedo, normal } in Größe S
export function buildHD(low, names, TSZ, S) {
  const n = names.length, k = S / TSZ, P = S * S;
  const albedo = new Uint8Array(P * 4 * n), normal = new Uint8Array(P * 4 * n);
  const detA = detailField(S, 777), detB = detailField(S, 4242);
  // Gewichte je Zielspalte vorberechnen (gleich für x und y)
  const W = [], I0 = [];
  for (let x = 0; x < S; x++) { const sx = (x + 0.5) / k - 0.5, x0 = Math.floor(sx); W.push(cr(sx - x0)); I0.push(x0); }
  const col = new Float32Array(P * 4), h = new Float32Array(P), lum = new Float32Array(P), blur = new Float32Array(P);
  const wrap = v => ((v % TSZ) + TSZ) % TSZ, wrapS = v => (v + S) & (S - 1);
  for (let li = 0; li < n; li++) {
    const name = names[li], m = MAT[name] || DEF, o = li * TSZ * TSZ * 4;
    const cut = name !== 'water' && name !== 'glass';
    // 1. weich vergrößern (bikubisch, Kanten weiter etwas knackig: 25 % nächster Nachbar)
    for (let y = 0; y < S; y++) {
      const wy = W[y], y0 = I0[y];
      for (let x = 0; x < S; x++) {
        const wx = W[x], x0 = I0[x];
        let r = 0, g = 0, b = 0, a = 0;
        for (let j = 0; j < 4; j++) {
          const row = wrap(y0 - 1 + j) * TSZ;
          for (let i = 0; i < 4; i++) {
            const w = wx[i] * wy[j], s = o + (row + wrap(x0 - 1 + i)) * 4;
            r += low[s] * w; g += low[s + 1] * w; b += low[s + 2] * w; a += low[s + 3] * w;
          }
        }
        const ns = o + (Math.floor(y / k) * TSZ + Math.floor(x / k)) * 4, q = (y * S + x) * 4;
        col[q] = r * 0.75 + low[ns] * 0.25; col[q + 1] = g * 0.75 + low[ns + 1] * 0.25; col[q + 2] = b * 0.75 + low[ns + 2] * 0.25;
        col[q + 3] = a * 0.6 + low[ns + 3] * 0.4;
      }
    }
    // 2. Höhe aus Helligkeit + Feinstruktur
    for (let i = 0; i < P; i++) lum[i] = (col[i * 4] * 0.3 + col[i * 4 + 1] * 0.55 + col[i * 4 + 2] * 0.15) / 255;
    // lokales Mittel (Kastenfilter, Radius k) für Hohlräume
    const rad = Math.max(1, k | 0);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      let s = 0, c = 0;
      for (let dy = -rad; dy <= rad; dy += rad) for (let dx = -rad; dx <= rad; dx += rad) { s += lum[wrapS(y + dy) * S + wrapS(x + dx)]; c++; }
      blur[y * S + x] = s / c;
    }
    for (let i = 0; i < P; i++) h[i] = lum[i] * 0.8 + blur[i] * 0.2 + (detA[i] - 0.5) * m[1] * 1.6;
    // 3. Farbe: Feinkorn und Hohlräume abdunkeln
    for (let i = 0; i < P; i++) {
      const q = i * 4, cav = Math.min(0, lum[i] - blur[i]) * m[3] * 2.2;
      const f = Math.max(0.55, 1 + (detA[i] - 0.5) * m[1] * 1.4 + (detB[i] - 0.5) * m[1] * 0.6 + cav);
      const A = li * P * 4 + q;
      albedo[A] = Math.min(255, col[q] * f); albedo[A + 1] = Math.min(255, col[q + 1] * f); albedo[A + 2] = Math.min(255, col[q + 2] * f);
      albedo[A + 3] = cut ? (col[q + 3] > 127 ? 255 : 0) : Math.max(0, Math.min(255, col[q + 3]));
    }
    // 4. Normal-Map aus der Höhe (Sobel), Glanz im Alphakanal
    const str = m[0] * k * 0.5;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const xm = wrapS(x - 1), xp = wrapS(x + 1), ym = wrapS(y - 1) * S, yp = wrapS(y + 1) * S, yc = y * S;
      const dx = (h[ym + xp] + 2 * h[yc + xp] + h[yp + xp]) - (h[ym + xm] + 2 * h[yc + xm] + h[yp + xm]);
      const dy = (h[yp + xm] + 2 * h[yp + x] + h[yp + xp]) - (h[ym + xm] + 2 * h[ym + x] + h[ym + xp]);
      let nx = -dx * str, ny = -dy * str, nz = 1;
      const l = 1 / Math.hypot(nx, ny, nz); nx *= l; ny *= l; nz *= l;
      const A = li * P * 4 + (yc + x) * 4;
      normal[A] = (nx * 0.5 + 0.5) * 255; normal[A + 1] = (ny * 0.5 + 0.5) * 255; normal[A + 2] = (nz * 0.5 + 0.5) * 255;
      // helle, glatte Stellen glänzen mehr
      normal[A + 3] = Math.max(0, Math.min(255, m[2] * 255 * (0.55 + lum[yc + x] * 0.9)));
    }
  }
  return { albedo, normal };
}
