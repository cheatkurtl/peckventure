// ============================================================
//  PECKVENTURE 3D – handgemalte (prozedurale) 16x16-Texturen
// ============================================================
/* global mulberry32, hex2rgb */

export const TSZ = 16;
const R = mulberry32(90210);
const rr = (a, b) => a + R() * (b - a);
const ri = (a, b) => Math.floor(rr(a, b + 1));

function rgb(h) { return hex2rgb(h); }
function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
function mul(a, f) { return [a[0] * f, a[1] * f, a[2] * f]; }

class Tex {
  constructor() { this.d = new Float32Array(TSZ * TSZ * 4); }
  set(x, y, c, a = 1) { x &= 15; y &= 15; const k = (y * TSZ + x) * 4; this.d[k] = c[0]; this.d[k + 1] = c[1]; this.d[k + 2] = c[2]; this.d[k + 3] = a; }
  get(x, y) { x &= 15; y &= 15; const k = (y * TSZ + x) * 4; return [this.d[k], this.d[k + 1], this.d[k + 2], this.d[k + 3]]; }
  fill(c, a = 1) { for (let y = 0; y < TSZ; y++) for (let x = 0; x < TSZ; x++) this.set(x, y, c, a); return this; }
  clear() { this.d.fill(0); return this; }
  noise(base, amt, dark) {
    for (let y = 0; y < TSZ; y++) for (let x = 0; x < TSZ; x++) {
      const f = 1 + (R() - 0.5) * amt * 2;
      this.set(x, y, mul(base, f));
    }
    if (dark) for (let i = 0; i < dark; i++) this.set(ri(0, 15), ri(0, 15), mul(base, rr(0.62, 0.8)));
    return this;
  }
  speck(col, n, size = 1) { for (let i = 0; i < n; i++) { const x = ri(0, 15), y = ri(0, 15); for (let s = 0; s < size; s++) this.set(x + (s % 2), y + (s >> 1), mul(col, rr(0.85, 1.15))); } return this; }
  blob(col, n, rmin, rmax) {
    for (let i = 0; i < n; i++) {
      const cx = rr(0, 16), cy = rr(0, 16), r = rr(rmin, rmax);
      for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) {
        if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) this.set(x, y, mul(col, rr(0.88, 1.12)));
      }
    }
    return this;
  }
  edge(f) { // leichte Kanten-Abdunklung für "gemalten" Look
    for (let i = 0; i < TSZ; i++) for (const [x, y] of [[i, 0], [i, 15], [0, i], [15, i]]) { const c = this.get(x, y); this.set(x, y, mul(c, f), c[3]); }
    return this;
  }
}

const P = {
  dirt: rgb('#7a4f30'), dirtD: rgb('#5a3820'), grass: rgb('#5fa83a'), grassL: rgb('#86c64e'), grassD: rgb('#3f7f2a'),
  stone: rgb('#7d808a'), stoneD: rgb('#5c5f69'), stoneL: rgb('#9a9da6'), bark: rgb('#6b4428'), barkD: rgb('#4a2e1a'), barkL: rgb('#8a5a33'),
  ring: rgb('#c09060'), ringD: rgb('#8a6038'), leaf: rgb('#3f8a2e'), leafL: rgb('#5fae3e'), leafD: rgb('#2a6020'),
  plank: rgb('#b07a45'), plankD: rgb('#80522c'), rot: rgb('#6e5a46'), rotD: rgb('#4e3e30'),
  amber: rgb('#f0982c'), amberL: rgb('#ffd070'), iron: rgb('#c8a088'), crystal: rgb('#7fe0ff'), crystalL: rgb('#e0fbff'),
  snow: rgb('#eef4fa'), snowD: rgb('#c8d8e8'), mud: rgb('#4e3b2c'), deep: rgb('#3c3a4c'), deepD: rgb('#2a2836'),
  sand: rgb('#dccb8e'), sandD: rgb('#c0ac70'), birch: rgb('#e2dccd'), birchD: rgb('#2a2622'), pine: rgb('#5a3c26'),
  pineleaf: rgb('#2b5e48'), birchleaf: rgb('#8cc04a'), autumn: rgb('#d8742a'), autumnR: rgb('#c0442a'), autumnY: rgb('#e8b040'),
  swamp: rgb('#4f7a3a'), bed: rgb('#1e1c26'), water: rgb('#3a78c0'), gravel: rgb('#7d7a78'), clay: rgb('#a88a76'), ice: rgb('#a8d8f0'),
};

const T3 = {};
function make(name, fn) { const t = new Tex(); fn(t); T3[name] = t; }

make('none', t => t.clear());
make('dirt', t => { t.noise(P.dirt, 0.08, 18); t.speck(P.dirtD, 10, 2); t.speck(rgb('#9a6a44'), 6); });
make('grass_top', t => { t.noise(P.grass, 0.07); t.speck(P.grassL, 26); t.speck(P.grassD, 18); });
make('grass_side', t => {
  t.noise(P.dirt, 0.08, 14); t.speck(P.dirtD, 8, 2);
  for (let x = 0; x < 16; x++) { const h = 3 + (R() * 3 | 0); for (let y = 0; y < h; y++) t.set(x, y, mul(y === h - 1 ? P.grassD : P.grass, rr(0.9, 1.1))); }
});
make('stone', t => {
  t.noise(P.stone, 0.05); t.blob(P.stoneL, 3, 1, 2.2); t.blob(P.stoneD, 4, 0.8, 1.8);
  for (let i = 0; i < 3; i++) { let x = ri(0, 15), y = ri(0, 15); for (let k = 0; k < 5; k++) { t.set(x, y, P.stoneD); x += ri(-1, 1); y += 1; } }
});
make('oak_side', t => {
  for (let x = 0; x < 16; x++) { const base = (x % 4 === 0) ? P.barkD : (x % 4 === 2 ? P.barkL : P.bark); for (let y = 0; y < 16; y++) t.set(x, y, mul(base, rr(0.88, 1.1))); }
  for (let i = 0; i < 8; i++) { const x = ri(0, 15), y = ri(0, 14); t.set(x, y, P.barkD); t.set(x, y + 1, P.barkD); }
});
make('oak_top', t => {
  t.fill(P.ring);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    const d = Math.hypot(x - 7.5, y - 7.5);
    if (d > 7) t.set(x, y, mul(P.bark, rr(0.9, 1.1)));
    else t.set(x, y, mul(Math.floor(d) % 3 === 0 ? P.ringD : P.ring, rr(0.94, 1.06)));
  }
});
const leafTex = (base, light, dark, extra) => t => {
  t.clear();
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    const v = R();
    if (v < 0.13) continue; // Löcher
    let c = v < 0.35 ? dark : v > 0.85 ? light : base;
    if (extra && R() < 0.08) c = extra;
    t.set(x, y, mul(c, rr(0.9, 1.1)));
  }
};
make('leaves', leafTex(P.leaf, P.leafL, P.leafD));
make('pineleaf', t => { t.clear(); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { if ((x + y * 3) % 5 === 0 && R() < 0.7) continue; t.set(x, y, mul(R() < 0.3 ? mul(P.pineleaf, 0.7) : P.pineleaf, rr(0.85, 1.15))); } });
make('birchleaf', leafTex(P.birchleaf, rgb('#b0dc6a'), rgb('#6a9a34')));
make('autumnleaf', leafTex(P.autumn, P.autumnY, P.autumnR, rgb('#f0d060')));
make('plank', t => {
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) t.set(x, y, mul(P.plank, rr(0.92, 1.06) * (1 - (y % 4 === 3 ? 0.3 : 0))));
  for (let r = 0; r < 4; r++) { const sx = (r % 2) ? 5 : 11; for (let y = r * 4; y < r * 4 + 3; y++) t.set(sx, y, P.plankD); }
  t.speck(P.plankD, 6);
});
make('platform', t => { t.clear(); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) if (y < 4 || (y > 6 && (x === 2 || x === 13))) t.set(x, y, mul(y < 4 ? P.plank : P.plankD, rr(0.9, 1.08))); });
make('rot_side', t => {
  for (let x = 0; x < 16; x++) for (let y = 0; y < 16; y++) t.set(x, y, mul(x % 3 === 0 ? P.rotD : P.rot, rr(0.85, 1.1)));
  t.blob(rgb('#8a7a5a'), 4, 0.8, 1.6); // Pilzflecken
  for (let i = 0; i < 6; i++) t.set(ri(0, 15), ri(0, 15), rgb('#2a1e16')); // Bohrlöcher
});
make('rot_top', t => { t.noise(P.rot, 0.12, 20); t.blob(P.rotD, 3, 1, 2.5); });
make('amber', t => { T3.stone && t.d.set(T3.stone.d); t.blob(P.amber, 4, 1, 2); t.speck(P.amberL, 8); });
make('iron', t => { t.d.set(T3.stone.d); t.blob(P.iron, 5, 0.8, 1.5); t.speck(rgb('#e8c8b0'), 5); });
make('crystal', t => { t.noise(P.deep, 0.06); for (let i = 0; i < 5; i++) { const x = ri(1, 13), y = ri(1, 12), h = ri(3, 5); for (let k = 0; k < h; k++) { t.set(x, y + k, P.crystal); t.set(x + 1, y + k, mul(P.crystal, 0.8)); } t.set(x, y, P.crystalL); } });
make('snow', t => { t.noise(P.snow, 0.03); t.speck(P.snowD, 12); t.speck([1, 1, 1].map(v => v * 255), 6); });
make('snow_side', t => { t.d.set(T3.dirt.d); for (let x = 0; x < 16; x++) { const h = 4 + (R() * 3 | 0); for (let y = 0; y < h; y++) t.set(x, y, mul(P.snow, rr(0.93, 1.03))); } });
make('mud', t => { t.noise(P.mud, 0.08, 10); t.blob(mul(P.mud, 0.75), 4, 1, 2); });
make('deeprock', t => { t.noise(P.deep, 0.07); t.blob(P.deepD, 5, 1, 2); t.speck(rgb('#5a5870'), 8); });
make('bedrock', t => { t.noise(P.bed, 0.25); t.blob(rgb('#0c0a12'), 5, 1, 2.5); });
make('sand', t => { t.noise(P.sand, 0.05); t.speck(P.sandD, 22); t.speck(rgb('#f0e4b0'), 8); });
make('gravel', t => { t.noise(P.gravel, 0.05); t.blob(rgb('#9a9692'), 6, 0.8, 1.6); t.blob(rgb('#5a5654'), 6, 0.6, 1.2); });
make('clay', t => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) t.set(x, y, mul(P.clay, rr(0.94, 1.05) * (y % 5 === 0 ? 0.9 : 1))); });
make('ice', t => { t.noise(P.ice, 0.04); for (let i = 0; i < 3; i++) { let x = ri(0, 15), y = 0; for (let k = 0; k < 10; k++) { t.set(x, y, [235, 250, 255]); x += ri(0, 1); y++; } } });
make('birch_side', t => {
  t.noise(P.birch, 0.04);
  for (let i = 0; i < 7; i++) { const y = ri(0, 15), x = ri(0, 12), w = ri(2, 5); for (let k = 0; k < w; k++) t.set(x + k, y, P.birchD); }
});
make('birch_top', t => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x - 7.5, y - 7.5); t.set(x, y, d > 7 ? P.birch : mul(Math.floor(d) % 3 === 0 ? rgb('#c8b088') : rgb('#e0cca0'), rr(0.95, 1.05))); } });
make('pine_side', t => { for (let x = 0; x < 16; x++) for (let y = 0; y < 16; y++) t.set(x, y, mul(P.pine, rr(0.82, 1.12) * (((x + (y >> 2)) % 5 === 0) ? 0.7 : 1))); });
make('pine_top', t => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x - 7.5, y - 7.5); t.set(x, y, d > 7 ? P.pine : mul(Math.floor(d) % 2 ? rgb('#b08a5a') : rgb('#c8a070'), rr(0.95, 1.05))); } });
make('swamp_top', t => { t.noise(P.swamp, 0.09); t.blob(rgb('#3a5e2a'), 4, 1, 2); t.speck(rgb('#7a9a4a'), 10); });
make('swamp_side', t => { t.d.set(T3.mud.d); for (let x = 0; x < 16; x++) { const h = 2 + (R() * 4 | 0); for (let y = 0; y < h; y++) t.set(x, y, mul(P.swamp, rr(0.85, 1.1))); } });
make('water', t => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const w = Math.sin((x + y * 0.5) * 0.8) * 0.5 + 0.5; t.set(x, y, mix(rgb('#1f5a8c'), rgb('#3f86b8'), w * 0.45 + R() * 0.1), 0.72); } });
make('nest_top', t => { t.noise(rgb('#b08a50'), 0.12); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x - 7.5, y - 7.5); if (d < 4.5) t.set(x, y, mul(rgb('#3a2414'), rr(0.8, 1.1))); else if (d < 6) t.set(x, y, rgb('#d8b878')); } });
make('nest_side', t => { t.d.set(T3.plank.d); for (let y = 4; y < 12; y++) for (let x = 4; x < 12; x++) if (Math.hypot(x - 7.5, y - 7.5) < 4) t.set(x, y, rgb('#24160c')); });
// Pflanzen (Kreuz-Modelle, transparenter Hintergrund)
const plant = fn => t => { t.clear(); fn(t); };
make('tallgrass', plant(t => { for (let i = 0; i < 9; i++) { let x = ri(1, 14); const h = ri(6, 14); for (let y = 15; y > 15 - h; y--) { t.set(x, y, mul(y < 15 - h + 3 ? P.grassL : P.grass, rr(0.85, 1.1))); if (R() < 0.25) x += R() < 0.5 ? -1 : 1; } } }));
make('fern', plant(t => { for (let s = 0; s < 3; s++) { const bx = 4 + s * 4; for (let y = 15; y > 3; y--) { t.set(bx, y, P.leafD); const w = Math.floor((15 - y) / 3); if (y % 2 === 0) for (let k = 1; k <= 3 - Math.abs(w - 2); k++) { t.set(bx - k, y - 1, P.leaf); t.set(bx + k, y - 1, P.leafL); } } } }));
make('flower', plant(t => {
  const cols = [rgb('#ff6a8a'), rgb('#ffe060'), rgb('#9a7aff'), rgb('#ffffff'), rgb('#ff8a3a')];
  for (let i = 0; i < 3; i++) { const x = ri(3, 12), top = ri(4, 9), c = cols[ri(0, cols.length - 1)]; for (let y = 15; y > top; y--) t.set(x, y, P.grassD); t.set(x, top, mul(c, 0.8)); t.set(x - 1, top, c); t.set(x + 1, top, c); t.set(x, top - 1, c); t.set(x, top + 1, c); t.set(x, top, rgb('#ffd040')); t.set(x + 1, top + 5, P.grass); }
}));
make('bush', plant(t => { for (let y = 4; y < 16; y++) for (let x = 1; x < 15; x++) { if (Math.hypot((x - 7.5) / 7, (y - 10) / 6) < 1 && R() > 0.1) t.set(x, y, mul(R() < 0.3 ? P.leafD : P.leaf, rr(0.9, 1.1))); } for (let i = 0; i < 7; i++) { const x = ri(3, 12), y = ri(6, 13); t.set(x, y, rgb('#d8304a')); t.set(x + 1, y, rgb('#a0203a')); } }));
make('glowshroom', plant(t => { for (let s = 0; s < 3; s++) { const x = 3 + s * 4 + ri(-1, 1), h = ri(4, 9); for (let y = 15; y > 15 - h; y--) t.set(x, y, rgb('#cfe8ff')); const cy = 15 - h; for (let k = -2; k <= 2; k++) t.set(x + k, cy, rgb('#5ac8ff')); for (let k = -1; k <= 1; k++) t.set(x + k, cy - 1, rgb('#9ae4ff')); } }));
make('mushroom', plant(t => { const x = 8; for (let y = 15; y > 10; y--) { t.set(x, y, rgb('#efe4d0')); t.set(x - 1, y, rgb('#e0d4c0')); } for (let k = -4; k <= 3; k++) { t.set(x + k, 10, rgb('#c0302a')); if (Math.abs(k) < 4) t.set(x + k, 9, rgb('#d8403a')); if (Math.abs(k) < 3) t.set(x + k, 8, rgb('#e0504a')); } t.set(x - 2, 9, [255, 255, 255]); t.set(x + 1, 8, [255, 255, 255]); }));
make('heartroot', plant(t => { for (let y = 2; y < 16; y++) { const x = 8 + Math.round(Math.sin(y * 0.7) * 2); t.set(x, y, rgb('#8a2a3a')); } for (const [cx, cy] of [[6, 6], [10, 9], [7, 12]]) { t.set(cx, cy, rgb('#ff4a5a')); t.set(cx + 1, cy, rgb('#ff4a5a')); t.set(cx, cy + 1, rgb('#d02a3a')); t.set(cx + 1, cy + 1, rgb('#ff8a9a')); } }));
make('lootnest', plant(t => { for (let y = 9; y < 16; y++) for (let x = 1; x < 15; x++) { const e = Math.abs(x - 7.5) / 7; if (y > 9 + e * 3 && R() > 0.1) t.set(x, y, mul(rgb('#b08a50'), rr(0.7, 1.2))); } t.set(6, 9, rgb('#e8f0ff')); t.set(7, 9, rgb('#e8f0ff')); t.set(9, 9, rgb('#cfe4ff')); t.set(6, 8, rgb('#ffffff')); t.set(9, 8, rgb('#ffffff')); }));
make('torch', plant(t => { for (let y = 6; y < 16; y++) { t.set(7, y, rgb('#8a5a33')); t.set(8, y, rgb('#6b4428')); } t.set(7, 5, rgb('#ffe9b0')); t.set(8, 5, rgb('#ffd070')); t.set(7, 4, rgb('#ffb040')); t.set(8, 4, rgb('#ff8a2a')); t.set(7, 3, rgb('#ff8a2a')); }));
// Risse beim Picken
for (let s = 0; s < 4; s++) make('crack' + s, t => {
  t.clear(); const r2 = mulberry32(77);
  for (let i = 0; i < 2 + s * 3; i++) { let x = Math.floor(r2() * 16), y = Math.floor(r2() * 16); for (let k = 0; k < 3 + s * 2; k++) { t.set(x, y, [10, 6, 4], 0.75); x += Math.floor(r2() * 3) - 1; y += Math.floor(r2() * 3) - 1; } }
});

export const TEX_NAMES = Object.keys(T3);
export const TEX_INDEX = {};
TEX_NAMES.forEach((n, i) => { TEX_INDEX[n] = i; });

// Rohdaten für das DataArrayTexture (RGBA8, sRGB)
export function buildAtlasData() {
  const N = TEX_NAMES.length, out = new Uint8Array(TSZ * TSZ * 4 * N);
  TEX_NAMES.forEach((n, i) => {
    const d = T3[n].d, o = i * TSZ * TSZ * 4;
    for (let k = 0; k < TSZ * TSZ; k++) {
      // Texturen werden von oben nach unten gemalt, WebGL liest von unten: Zeilen spiegeln
      const x = k % TSZ, y = (k / TSZ) | 0, src = ((TSZ - 1 - y) * TSZ + x) * 4;
      out[o + k * 4] = Math.max(0, Math.min(255, d[src]));
      out[o + k * 4 + 1] = Math.max(0, Math.min(255, d[src + 1]));
      out[o + k * 4 + 2] = Math.max(0, Math.min(255, d[src + 2]));
      out[o + k * 4 + 3] = Math.round(d[src + 3] * 255);
    }
  });
  return { data: out, count: N };
}

// Kleines Iso-Würfel-Icon (8x8 → wir zeichnen 16x16 und skalieren) für Items im Inventar
export function blockIcon(tex) {
  const [c, g] = (window.mkCanvas)(16, 16);
  const img = g.createImageData(16, 16);
  const put = (x, y, col, f, a) => { if (x < 0 || y < 0 || x > 15 || y > 15 || a < 0.5) return; const k = (y * 16 + x) * 4; img.data[k] = col[0] * f; img.data[k + 1] = col[1] * f; img.data[k + 2] = col[2] * f; img.data[k + 3] = 255; };
  const top = T3[tex[0]], side = T3[tex[1]];
  if (tex[0] === tex[1] && ['tallgrass', 'flower', 'bush', 'glowshroom', 'heartroot', 'lootnest', 'torch', 'fern', 'mushroom', 'platform'].includes(tex[0])) {
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const p = top.get(x, y); put(x, y, p, 1, p[3]); }
  } else {
    // Oberseite als Raute
    for (let v = 0; v < 16; v++) for (let u = 0; u < 16; u++) {
      const p = top.get(u, v); const x = Math.round(8 + (u - v) * 0.5), y = Math.round(1 + (u + v) * 0.25);
      put(x, y, p, 1.05, p[3] || 1); put(x - 1, y, p, 1.05, p[3] || 1);
    }
    for (let v = 0; v < 16; v++) for (let u = 0; u < 16; u++) {
      const p = side.get(u, v);
      const yl = Math.round(5 + u * 0.25 + v * 0.5), xl = Math.round(u * 0.5);
      put(xl, yl, p, 0.78, p[3] || 1);
      const xr = Math.round(8 + u * 0.5), yr = Math.round(9 - u * 0.25 + v * 0.5 - 0.5 * 0);
      put(xr, Math.round(yr - 0.0), p, 0.6, p[3] || 1);
    }
  }
  g.putImageData(img, 0, 0);
  return c;
}

// Einzeltextur als Canvas (für Menü-Kulisse)
export function texCanvas(name) {
  const t = T3[name], [c, g] = (window.mkCanvas)(16, 16), img = g.createImageData(16, 16);
  for (let k = 0; k < 256; k++) { img.data[k * 4] = t.d[k * 4]; img.data[k * 4 + 1] = t.d[k * 4 + 1]; img.data[k * 4 + 2] = t.d[k * 4 + 2]; img.data[k * 4 + 3] = t.d[k * 4 + 3] * 255; }
  g.putImageData(img, 0, 0);
  return c;
}
