// ============================================================
//  PECKVENTURE 3D – prozedurale Block-Texturen (32x32)
//  Kachelbares Rauschen, Zellen (Steine, Kiesel), Maserung und Rinde
//  werden direkt im Spiel erzeugt (Paket "Gemalt" und Grundlage der anderen Pakete).
// ============================================================
/* global mulberry32, hex2rgb */

export const TSZ = 32;
const M = TSZ - 1;
const R = mulberry32(90210);
const rr = (a, b) => a + R() * (b - a);
const ri = (a, b) => Math.floor(rr(a, b + 1));

function rgb(h) { return hex2rgb(h); }
function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
function mul(a, f) { return [a[0] * f, a[1] * f, a[2] * f]; }
const sat = v => v < 0 ? 0 : v > 1 ? 1 : v;
const smooth = (a, b, v) => { const t = sat((v - a) / (b - a)); return t * t * (3 - 2 * t); };

class Tex {
  constructor(S = TSZ) { this.S = S; this.m = S - 1; this.d = new Float32Array(S * S * 4); }
  set(x, y, c, a = 1) { x &= this.m; y &= this.m; const k = (y * this.S + x) * 4; this.d[k] = c[0]; this.d[k + 1] = c[1]; this.d[k + 2] = c[2]; this.d[k + 3] = a; }
  get(x, y) { x &= this.m; y &= this.m; const k = (y * this.S + x) * 4; return [this.d[k], this.d[k + 1], this.d[k + 2], this.d[k + 3]]; }
  fill(c, a = 1) { for (let y = 0; y < this.S; y++) for (let x = 0; x < this.S; x++) this.set(x, y, c, a); return this; }
  clear() { this.d.fill(0); return this; }
  each(fn) { for (let y = 0; y < this.S; y++) for (let x = 0; x < this.S; x++) { const r = fn(x, y); if (r) this.set(x, y, r, r[3] === undefined ? 1 : r[3]); } return this; }
  shade(x, y, f) { const c = this.get(x, y); if (c[3] > 0) this.set(x, y, mul(c, f), c[3]); }
  noise(base, amt, dark) {
    for (let y = 0; y < this.S; y++) for (let x = 0; x < this.S; x++) this.set(x, y, mul(base, 1 + (R() - 0.5) * amt * 2));
    if (dark) for (let i = 0; i < dark; i++) this.set(ri(0, this.m), ri(0, this.m), mul(base, rr(0.62, 0.8)));
    return this;
  }
  speck(col, n, size = 1) { for (let i = 0; i < n; i++) { const x = ri(0, this.m), y = ri(0, this.m); for (let s = 0; s < size; s++) this.set(x + (s % 2), y + (s >> 1), mul(col, rr(0.85, 1.15))); } return this; }
  blob(col, n, rmin, rmax) {
    for (let i = 0; i < n; i++) {
      const cx = rr(0, this.S), cy = rr(0, this.S), r = rr(rmin, rmax);
      for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) {
        if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) this.set(x, y, mul(col, rr(0.88, 1.12)));
      }
    }
    return this;
  }
  // Kiesel/Klumpen mit Licht oben links und Schatten unten rechts
  pebble(cx, cy, r, col) {
    for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) {
      const dx = x - cx, dy = y - cy, d = Math.hypot(dx / r, dy / (r * 0.8));
      if (d <= 1) this.set(x, y, mul(col, 1.08 - (dx + dy) / (r * 4) + rr(-0.04, 0.04)));
      else if (d <= 1.3 && dx + dy > 0) this.shade(x, y, 0.78);
    }
  }
}

// ---------- kachelbares Rauschen ----------
function makeNoise(seed) {
  const r = mulberry32(seed), grids = {};
  return (x, y, cx, cy = cx) => {
    const key = cx + 'x' + cy;
    let g = grids[key];
    if (!g) { g = new Float32Array(cx * cy); for (let i = 0; i < g.length; i++) g[i] = r(); grids[key] = g; }
    const fx = x / TSZ * cx, fy = y / TSZ * cy, x0 = Math.floor(fx), y0 = Math.floor(fy);
    const tx = fx - x0, ty = fy - y0, sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
    const at = (i, j) => g[((j % cy + cy) % cy) * cx + ((i % cx + cx) % cx)];
    const a = at(x0, y0), b = at(x0 + 1, y0), c = at(x0, y0 + 1), d = at(x0 + 1, y0 + 1);
    return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
  };
}
const N1 = makeNoise(11), N2 = makeNoise(23), N3 = makeNoise(37);
function fbm(n, x, y, cx = 4, cy = cx, oct = 4) {
  let v = 0, amp = 0.5, tot = 0;
  for (let o = 0; o < oct && cx <= TSZ && cy <= TSZ; o++) { v += n(x, y, cx, cy) * amp; tot += amp; amp *= 0.5; cx *= 2; cy *= 2; }
  return v / tot;
}
// Zellen (Voronoi), kachelbar: [Abstand nächster, Abstand zweitnächster, Zell-Zufallswert]
function cells(seed, n) {
  const r = mulberry32(seed), pts = [];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) pts.push([(i + 0.15 + r() * 0.7) * TSZ / n, (j + 0.15 + r() * 0.7) * TSZ / n, r()]);
  return (x, y) => {
    let d1 = 1e9, d2 = 1e9, id = 0;
    for (const p of pts) for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
      const dx = x + 0.5 - (p[0] + ox * TSZ), dy = y + 0.5 - (p[1] + oy * TSZ), d = Math.sqrt(dx * dx + dy * dy);
      if (d < d1) { d2 = d1; d1 = d; id = p[2]; } else if (d < d2) d2 = d;
    }
    return [d1, d2, id];
  };
}

const P = {
  dirt: rgb('#7a4f30'), dirtD: rgb('#553420'), dirtL: rgb('#946440'), grass: rgb('#5fa83a'), grassL: rgb('#8ccc52'), grassD: rgb('#3a7628'),
  stone: rgb('#80838d'), stoneD: rgb('#585b65'), stoneL: rgb('#a2a5ae'), bark: rgb('#6b4428'), barkD: rgb('#3e2614'), barkL: rgb('#8e5e36'),
  ring: rgb('#c09060'), ringD: rgb('#8a6038'), leaf: rgb('#3f8a2e'), leafL: rgb('#66b444'), leafD: rgb('#245a1c'),
  plank: rgb('#b07a45'), plankD: rgb('#7a4c28'), plankL: rgb('#c8935a'), rot: rgb('#6e5a46'), rotD: rgb('#4e3e30'),
  amber: rgb('#f0982c'), amberL: rgb('#ffd070'), iron: rgb('#c8a088'), crystal: rgb('#7fe0ff'), crystalL: rgb('#e0fbff'),
  snow: rgb('#eef4fa'), snowD: rgb('#c4d4e6'), mud: rgb('#4e3b2c'), deep: rgb('#3c3a4c'), deepD: rgb('#26242f'),
  sand: rgb('#dccb8e'), sandD: rgb('#bea86c'), birch: rgb('#e6e0d2'), birchD: rgb('#2a2622'), pine: rgb('#5a3c26'),
  pineleaf: rgb('#2b5e48'), birchleaf: rgb('#8cc04a'), autumn: rgb('#d8742a'), autumnR: rgb('#b8402a'), autumnY: rgb('#e8b040'),
  swamp: rgb('#4f7a3a'), bed: rgb('#1e1c26'), water: rgb('#3a78c0'), gravel: rgb('#7d7a78'), clay: rgb('#a88a76'), ice: rgb('#a8d8f0'),
};

const T3 = {};
function make(name, fn) { const t = new Tex(); fn(t); T3[name] = t; }
// alte 16er-Pixelzeichnungen (Pflanzen, Fackel, Risse) doppelt so groß übernehmen
function make16(name, fn) {
  const s = new Tex(16); fn(s);
  const t = new Tex(), k = TSZ / 16;
  for (let y = 0; y < TSZ; y++) for (let x = 0; x < TSZ; x++) { const c = s.get((x / k) | 0, (y / k) | 0); t.set(x, y, c, c[3]); }
  T3[name] = t;
}

make('none', t => t.clear());

// ---------- Erde und Gras ----------
make('dirt', t => {
  t.each((x, y) => { const n = fbm(N1, x, y, 4); return mul(mix(P.dirtD, P.dirtL, smooth(0.25, 0.8, n)), rr(0.92, 1.06)); });
  for (let i = 0; i < 9; i++) t.pebble(rr(0, 32), rr(0, 32), rr(0.9, 1.8), mix(rgb('#8a7a6a'), P.dirtL, R()));
  t.speck(P.dirtD, 30); t.speck(rgb('#3a2414'), 12);
});
const grassTop = (t, base, light, dark) => {
  t.each((x, y) => { const n = fbm(N2, x, y, 4); return mul(mix(dark, light, smooth(0.2, 0.85, n)), rr(0.93, 1.05)); });
  // einzelne Halme: kurze helle Striche mit dunklem Fuß
  for (let i = 0; i < 70; i++) {
    const x = ri(0, M), y = ri(0, M), h = ri(2, 4), c = R() < 0.6 ? light : base;
    for (let k = 0; k < h; k++) t.set(x, y - k, mul(c, 1 + k * 0.05 + rr(-0.05, 0.05)));
    t.shade(x, y + 1, 0.8);
  }
  t.speck(dark, 30);
};
make('grass_top', t => grassTop(t, P.grass, P.grassL, P.grassD));
make('grass_side', t => {
  t.d.set(T3.dirt.d);
  for (let x = 0; x < TSZ; x++) {
    const h = 6 + Math.round(fbm(N3, x, 0, 8, 1) * 6) + (R() < 0.18 ? ri(1, 4) : 0);
    for (let y = 0; y < h; y++) t.set(x, y, mul(y >= h - 1 ? P.grassD : mix(P.grassL, P.grass, y / h), rr(0.9, 1.08)));
    t.shade(x, h, 0.72); t.shade(x, h + 1, 0.86);
  }
});

// ---------- Gestein ----------
const rock = (t, seed, n, base, light, dark, crack = 0.9) => {
  const V = cells(seed, n);
  t.each((x, y) => {
    const [d1, d2, id] = V(x, y), e = d2 - d1;
    let c = mix(dark, light, smooth(0.15, 0.9, fbm(N1, x + seed, y, 4) * 0.7 + id * 0.3));
    if (e < crack) c = mul(dark, 0.72);                      // Fugen
    else if (e < crack + 1.2) c = mul(c, 0.86);              // Schatten an der Fuge
    return mul(c, rr(0.95, 1.04));
  });
  // Licht oben an jedem Stein
  for (let y = 0; y < TSZ; y++) for (let x = 0; x < TSZ; x++) { const a = V(x, y), b = V(x, y - 1); if (a[2] !== b[2] && a[1] - a[0] > crack) t.shade(x, y, 1.14); }
};
make('stone', t => { rock(t, 5, 4, P.stone, P.stoneL, P.stoneD); t.speck(P.stoneD, 20); });
make('deeprock', t => { rock(t, 9, 3, P.deep, rgb('#55536a'), P.deepD, 1.1); t.speck(rgb('#6a6884'), 14); });
make('gravel', t => {
  t.each((x, y) => mul(mix(rgb('#5a5654'), P.gravel, fbm(N2, x, y, 8)), rr(0.9, 1.05)));
  for (let i = 0; i < 46; i++) t.pebble(rr(0, 32), rr(0, 32), rr(1.2, 2.6), mix(rgb('#6a6664'), rgb('#aaa6a0'), R()));
});
make('amber', t => {
  t.d.set(T3.stone.d);
  for (let i = 0; i < 5; i++) { const cx = rr(4, 28), cy = rr(4, 28), r = rr(2, 3.6); t.pebble(cx, cy, r, P.amber); t.set(Math.round(cx - r / 3), Math.round(cy - r / 3), P.amberL); t.set(Math.round(cx - r / 3) + 1, Math.round(cy - r / 3), P.amberL); }
});
make('iron', t => {
  t.d.set(T3.stone.d);
  for (let i = 0; i < 7; i++) { const cx = rr(3, 29), cy = rr(3, 29); for (let k = 0; k < 3; k++) t.pebble(cx + rr(-2, 2), cy + rr(-2, 2), rr(1, 1.8), mix(P.iron, rgb('#e0b898'), R())); }
});
make('mud', t => {
  t.each((x, y) => { const n = fbm(N3, x, y, 4); return mul(mix(mul(P.mud, 0.7), mul(P.mud, 1.15), n), rr(0.94, 1.05)); });
  for (let i = 0; i < 6; i++) { const cx = rr(0, 32), cy = rr(0, 32), r = rr(1.5, 3); for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) if (Math.hypot(x - cx, (y - cy) * 1.6) < r) t.set(Math.round(x), Math.round(y), mul(rgb('#3a3028'), 1 + (y < cy ? 0.25 : 0))); }
});
make('sand', t => {
  t.each((x, y) => { const w = Math.sin((y + fbm(N1, x, y, 4) * 10) * Math.PI / 4) * 0.5 + 0.5; return mul(mix(P.sandD, P.sand, 0.45 + w * 0.55), rr(0.95, 1.04)); });
  t.speck(rgb('#f4e8b8'), 30); t.speck(P.sandD, 24); t.speck(rgb('#a08860'), 8);
});
make('clay', t => { t.each((x, y) => { const band = Math.sin((y + fbm(N2, x, y, 4, 2) * 6) * 0.9) * 0.5 + 0.5; return mul(mix(mul(P.clay, 0.86), mul(P.clay, 1.08), band), rr(0.96, 1.03)); }); });
make('snow', t => {
  t.each((x, y) => mul(mix(P.snowD, P.snow, smooth(0.15, 0.75, fbm(N1, x, y, 4))), rr(0.98, 1.02)));
  for (let i = 0; i < 18; i++) t.set(ri(0, M), ri(0, M), [255, 255, 255]);
});
make('snow_side', t => {
  t.d.set(T3.dirt.d);
  for (let x = 0; x < TSZ; x++) {
    const h = 8 + Math.round(fbm(N2, x, 0, 8, 1) * 6) + (R() < 0.12 ? ri(1, 3) : 0);
    for (let y = 0; y < h; y++) t.set(x, y, mul(mix(P.snow, P.snowD, y / h * 0.6), rr(0.97, 1.02)));
    t.shade(x, h, 0.75);
  }
});
make('ice', t => {
  t.each((x, y) => mix(mul(P.ice, 0.88), rgb('#d8f2ff'), sat(fbm(N3, x, y, 2) * 0.8 + (M - y) / TSZ * 0.3)));
  for (let i = 0; i < 4; i++) { let x = rr(0, 32), y = rr(0, 32); const a = rr(0, Math.PI * 2); for (let k = 0; k < 14; k++) { t.set(Math.round(x), Math.round(y), [240, 252, 255]); x += Math.cos(a + rr(-0.5, 0.5)); y += Math.sin(a + rr(-0.5, 0.5)); } }
});

// ---------- Holz ----------
// Rinde: senkrechte, leicht geschwungene Furchen zwischen Borkenplatten
const barkTex = (t, base, light, dark, n, wob) => {
  const F = [];
  for (let k = 0; k < n; k++) F.push([(k + rr(0.25, 0.75)) * TSZ / n, rr(0.7, 1.4), ri(1, 2), rr(0, 6.28), rr(1, 2.6)]);
  const dist = (x, y) => {
    let best = 1e9;
    for (const f of F) {
      const fx = f[0] + Math.sin(y / TSZ * 6.2832 * f[2] + f[3]) * f[4] * wob;
      let d = ((x - fx) % TSZ + TSZ) % TSZ; d = Math.min(d, TSZ - d) / f[1];
      if (d < best) best = d;
    }
    return best;
  };
  t.each((x, y) => {
    const d = dist(x + 0.5, y + 0.5);
    if (d < 1) return mul(dark, rr(0.78, 1.0));
    const plate = fbm(N1, x, y, 4, 2, 3);
    return mul(mix(mix(base, dark, 0.4), mix(base, light, plate), smooth(1, 3.2, d)), rr(0.92, 1.06));
  });
  // Licht auf der linken Plattenkante, kurze Querrisse
  for (let y = 0; y < TSZ; y++) for (let x = 0; x < TSZ; x++) if (dist(x + 0.5, y + 0.5) >= 1 && dist(x - 0.5, y + 0.5) < 1) t.shade(x, y, 1.2);
  for (let i = 0; i < n * 2; i++) { const x = ri(0, M), y = ri(0, M), w = ri(2, 3); for (let k = 0; k < w; k++) t.set(x + k, y, mul(dark, 0.9)); }
};
make('oak_side', t => { barkTex(t, P.bark, P.barkL, P.barkD, 6, 1); });
make('pine_side', t => { barkTex(t, P.pine, rgb('#80583a'), rgb('#33200f'), 4, 0.6); for (let i = 0; i < 10; i++) { const x = ri(0, M), y = ri(0, M); t.set(x, y, rgb('#a0703f')); } });
const rings = (t, wood, woodD, barkC) => {
  t.each((x, y) => {
    const d = Math.hypot(x - 15.5, y - 15.5);
    if (d > 14.2) return mul(barkC, rr(0.8, 1.1));
    const r = d + fbm(N2, x, y, 4) * 2.2;
    return mul(Math.sin(r * 1.5) > 0.55 ? woodD : wood, rr(0.95, 1.04) * (1 - d / 80));
  });
  for (let i = 0; i < 3; i++) { const a = rr(0, 6.28); for (let k = 2; k < 12; k++) t.set(Math.round(15.5 + Math.cos(a) * k), Math.round(15.5 + Math.sin(a) * k), mul(woodD, 0.8)); }
};
make('oak_top', t => rings(t, P.ring, P.ringD, P.bark));
make('birch_side', t => {
  t.each((x, y) => mul(mix(rgb('#cdc6b6'), P.birch, fbm(N3, x, y, 4, 8)), rr(0.97, 1.03)));
  // Querstriche (Lentizellen): dünn, dunkelgrau, mit hellem Rand darunter
  for (let i = 0; i < 22; i++) {
    const y = ri(0, M), x = ri(0, M), w = ri(2, 6), c = mix(P.birchD, rgb('#5a5248'), R());
    for (let k = 0; k < w; k++) { t.set(x + k, y, mul(c, rr(0.9, 1.1))); t.shade(x + k, y + 1, 1.05); }
    if (w > 4 && R() < 0.5) for (let k = 1; k < w - 1; k++) t.set(x + k, y - 1, mix(c, P.birch, 0.5));
  }
  for (let i = 0; i < 2; i++) { const cx = rr(0, 32), cy = rr(0, 32); for (let k = 0; k < 6; k++) t.set(Math.round(cx + rr(-2, 2)), Math.round(cy + rr(-1, 1)), rgb('#3a342c')); }
});
make('plank', t => {
  t.each((x, y) => {
    const board = y >> 3, off = board * 11;
    const g = fbm(N1, x + off, y, 2, 16, 2);                 // Maserung längs
    let c = mix(P.plankD, P.plankL, smooth(0.25, 0.85, g));
    c = mul(c, 0.92 + ((board * 37) % 5) * 0.03);
    if ((y & 7) === 7) c = mul(P.plankD, 0.7);               // Fuge
    else if ((y & 7) === 0) c = mul(c, 1.12);                // Kante oben
    return mul(c, rr(0.97, 1.03));
  });
  for (let b = 0; b < 4; b++) { const sx = (b % 2) ? 9 : 25; for (let y = b * 8; y < b * 8 + 7; y++) { t.set(sx, y, mul(P.plankD, 0.75)); t.shade(sx + 1, y, 1.12); } t.set(sx - 4, b * 8 + 3, rgb('#4a3a30')); t.set(sx + 4, b * 8 + 3, rgb('#4a3a30')); }
});
make('rot_side', t => {
  barkTex(t, P.rot, rgb('#867058'), P.rotD, 5, 1.3);
  for (let i = 0; i < 5; i++) t.pebble(rr(0, 32), rr(0, 32), rr(1.2, 2.2), rgb('#9a8a62'));   // Pilzflecken
  for (let i = 0; i < 10; i++) { const x = ri(0, M), y = ri(0, M); t.set(x, y, rgb('#20160e')); t.set(x + 1, y, rgb('#20160e')); t.shade(x, y + 1, 0.8); }  // Bohrlöcher
});
make('swamp_top', t => { grassTop(t, P.swamp, rgb('#6e9a4a'), rgb('#33522a')); t.blob(rgb('#3a3a22'), 4, 1, 2.2); });
make('swamp_side', t => {
  t.d.set(T3.mud.d);
  for (let x = 0; x < TSZ; x++) { const h = 4 + Math.round(fbm(N3, x, 3, 8, 1) * 8); for (let y = 0; y < h; y++) t.set(x, y, mul(mix(rgb('#6e9a4a'), P.swamp, y / h), rr(0.88, 1.08))); t.shade(x, h, 0.75); }
});

// ---------- Laub ----------
const leafTex = (base, light, dark, extra, holes = 0.4) => t => {
  t.clear();
  t.each((x, y) => {
    const n = fbm(N2, x, y, 8, 8, 3) * 0.75 + R() * 0.25;
    if (n < holes) return null;                              // Lücken im Laub
    let c = n < holes + 0.1 ? mul(dark, 0.8) : n < holes + 0.22 ? dark : n > 0.7 ? light : base;
    if (extra && R() < 0.06) c = extra;
    return mul(c, rr(0.85, 1.08));
  });
  // einzelne Blätter: heller Punkt, Schatten schräg darunter
  for (let i = 0; i < 60; i++) { const x = ri(0, M), y = ri(0, M); if (t.get(x, y)[3] > 0) { t.set(x, y, mul(light, rr(1, 1.15))); t.set(x + 1, y, mul(light, 0.95)); t.shade(x, y + 1, 0.7); t.shade(x + 1, y + 1, 0.7); } }
};
make('leaves', leafTex(P.leaf, P.leafL, P.leafD));
make('pineleaf', t => {
  t.clear();
  for (let i = 0; i < 150; i++) {
    let x = rr(0, 32), y = rr(0, 32); const dir = R() < 0.5 ? 1 : -1, len = ri(3, 6), c = R() < 0.3 ? mul(P.pineleaf, 0.65) : R() < 0.2 ? rgb('#3f7a5c') : P.pineleaf;
    for (let k = 0; k < len; k++) { t.set(Math.round(x), Math.round(y), mul(c, rr(0.88, 1.12))); x += dir * 0.7; y += 0.7; }
  }
});
make('birchleaf', leafTex(P.birchleaf, rgb('#b6e070'), rgb('#5e9030')));
make('autumnleaf', leafTex(P.autumn, P.autumnY, P.autumnR, rgb('#f0d060')));
make('water', t => {
  t.each((x, y) => { const w = fbm(N3, x, y, 4); const r = Math.sin((x + y * 0.5 + w * 12) * 0.4) * 0.5 + 0.5; return [...mix(rgb('#1f5a8c'), rgb('#4a92c4'), r * 0.5 + w * 0.3), 0.72]; });
});
make('nest_side', t => { t.d.set(T3.plank.d); for (let y = 8; y < 24; y++) for (let x = 8; x < 24; x++) { const d = Math.hypot(x - 15.5, y - 15.5); if (d < 8) t.set(x, y, mul(rgb('#24160c'), 0.8 + d / 30)); else if (d < 9) t.shade(x, y, 0.75); } });

// ---------- aus der 16er-Zeit übernommen (doppelt so groß gezeichnet) ----------
make16('platform', t => { t.clear(); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) if (y < 4 || (y > 6 && (x === 2 || x === 13))) t.set(x, y, mul(y < 4 ? P.plank : P.plankD, rr(0.9, 1.08))); });
make16('rot_top', t => { t.noise(P.rot, 0.12, 20); t.blob(P.rotD, 3, 1, 2.5); });
make16('crystal', t => { t.noise(P.deep, 0.06); for (let i = 0; i < 5; i++) { const x = ri(1, 13), y = ri(1, 12), h = ri(3, 5); for (let k = 0; k < h; k++) { t.set(x, y + k, P.crystal); t.set(x + 1, y + k, mul(P.crystal, 0.8)); } t.set(x, y, P.crystalL); } });
make16('bedrock', t => { t.noise(P.bed, 0.25); t.blob(rgb('#0c0a12'), 5, 1, 2.5); });
make16('birch_top', t => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x - 7.5, y - 7.5); t.set(x, y, d > 7 ? P.birch : mul(Math.floor(d) % 3 === 0 ? rgb('#c8b088') : rgb('#e0cca0'), rr(0.95, 1.05))); } });
make16('pine_top', t => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x - 7.5, y - 7.5); t.set(x, y, d > 7 ? P.pine : mul(Math.floor(d) % 2 ? rgb('#b08a5a') : rgb('#c8a070'), rr(0.95, 1.05))); } });
make16('nest_top', t => { t.noise(rgb('#b08a50'), 0.12); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x - 7.5, y - 7.5); if (d < 4.5) t.set(x, y, mul(rgb('#3a2414'), rr(0.8, 1.1))); else if (d < 6) t.set(x, y, rgb('#d8b878')); } });
// Pflanzen (Kreuz-Modelle, transparenter Hintergrund)
const plant = fn => t => { t.clear(); fn(t); };
make16('tallgrass', plant(t => { for (let i = 0; i < 9; i++) { let x = ri(1, 14); const h = ri(6, 14); for (let y = 15; y > 15 - h; y--) { t.set(x, y, mul(y < 15 - h + 3 ? P.grassL : P.grass, rr(0.85, 1.1))); if (R() < 0.25) x += R() < 0.5 ? -1 : 1; } } }));
make16('fern', plant(t => { for (let s = 0; s < 3; s++) { const bx = 4 + s * 4; for (let y = 15; y > 3; y--) { t.set(bx, y, P.leafD); const w = Math.floor((15 - y) / 3); if (y % 2 === 0) for (let k = 1; k <= 3 - Math.abs(w - 2); k++) { t.set(bx - k, y - 1, P.leaf); t.set(bx + k, y - 1, P.leafL); } } } }));
make16('flower', plant(t => {
  const cols = [rgb('#ff6a8a'), rgb('#ffe060'), rgb('#9a7aff'), rgb('#ffffff'), rgb('#ff8a3a')];
  for (let i = 0; i < 3; i++) { const x = ri(3, 12), top = ri(4, 9), c = cols[ri(0, cols.length - 1)]; for (let y = 15; y > top; y--) t.set(x, y, P.grassD); t.set(x, top, mul(c, 0.8)); t.set(x - 1, top, c); t.set(x + 1, top, c); t.set(x, top - 1, c); t.set(x, top + 1, c); t.set(x, top, rgb('#ffd040')); t.set(x + 1, top + 5, P.grass); }
}));
make16('bush', plant(t => { for (let y = 4; y < 16; y++) for (let x = 1; x < 15; x++) { if (Math.hypot((x - 7.5) / 7, (y - 10) / 6) < 1 && R() > 0.1) t.set(x, y, mul(R() < 0.3 ? P.leafD : P.leaf, rr(0.9, 1.1))); } for (let i = 0; i < 7; i++) { const x = ri(3, 12), y = ri(6, 13); t.set(x, y, rgb('#d8304a')); t.set(x + 1, y, rgb('#a0203a')); } }));
make16('glowshroom', plant(t => { for (let s = 0; s < 3; s++) { const x = 3 + s * 4 + ri(-1, 1), h = ri(4, 9); for (let y = 15; y > 15 - h; y--) t.set(x, y, rgb('#cfe8ff')); const cy = 15 - h; for (let k = -2; k <= 2; k++) t.set(x + k, cy, rgb('#5ac8ff')); for (let k = -1; k <= 1; k++) t.set(x + k, cy - 1, rgb('#9ae4ff')); } }));
make16('mushroom', plant(t => { const x = 8; for (let y = 15; y > 10; y--) { t.set(x, y, rgb('#efe4d0')); t.set(x - 1, y, rgb('#e0d4c0')); } for (let k = -4; k <= 3; k++) { t.set(x + k, 10, rgb('#c0302a')); if (Math.abs(k) < 4) t.set(x + k, 9, rgb('#d8403a')); if (Math.abs(k) < 3) t.set(x + k, 8, rgb('#e0504a')); } t.set(x - 2, 9, [255, 255, 255]); t.set(x + 1, 8, [255, 255, 255]); }));
make16('heartroot', plant(t => { for (let y = 2; y < 16; y++) { const x = 8 + Math.round(Math.sin(y * 0.7) * 2); t.set(x, y, rgb('#8a2a3a')); } for (const [cx, cy] of [[6, 6], [10, 9], [7, 12]]) { t.set(cx, cy, rgb('#ff4a5a')); t.set(cx + 1, cy, rgb('#ff4a5a')); t.set(cx, cy + 1, rgb('#d02a3a')); t.set(cx + 1, cy + 1, rgb('#ff8a9a')); } }));
make16('lootnest', plant(t => { for (let y = 9; y < 16; y++) for (let x = 1; x < 15; x++) { const e = Math.abs(x - 7.5) / 7; if (y > 9 + e * 3 && R() > 0.1) t.set(x, y, mul(rgb('#b08a50'), rr(0.7, 1.2))); } t.set(6, 9, rgb('#e8f0ff')); t.set(7, 9, rgb('#e8f0ff')); t.set(9, 9, rgb('#cfe4ff')); t.set(6, 8, rgb('#ffffff')); t.set(9, 8, rgb('#ffffff')); }));
make16('torch', plant(t => { for (let y = 6; y < 16; y++) { t.set(7, y, rgb('#8a5a33')); t.set(8, y, rgb('#6b4428')); } t.set(7, 5, rgb('#ffe9b0')); t.set(8, 5, rgb('#ffd070')); t.set(7, 4, rgb('#ffb040')); t.set(8, 4, rgb('#ff8a2a')); t.set(7, 3, rgb('#ff8a2a')); }));
// Risse beim Picken
for (let s = 0; s < 4; s++) make16('crack' + s, t => {
  t.clear(); const r2 = mulberry32(77);
  for (let i = 0; i < 2 + s * 3; i++) { let x = Math.floor(r2() * 16), y = Math.floor(r2() * 16); for (let k = 0; k < 3 + s * 2; k++) { t.set(x, y, [10, 6, 4], 0.75); x += Math.floor(r2() * 3) - 1; y += Math.floor(r2() * 3) - 1; } }
});

// ---------- Baublöcke (2.5) ----------
// Mauerwerk: Steine im Verband mit Fugen, jeder Stein leicht anders getönt
function masonry(t, bw, bh, base, light, dark, mortar, rough) {
  t.each((x, y) => {
    const row = Math.floor(y / bh), off = (row % 2) * (bw >> 1), bx = Math.floor((x + off) / bw);
    const lx = (x + off) % bw, ly = y % bh;
    if (lx === bw - 1 || ly === bh - 1) return mul(mortar, rr(0.9, 1.06));
    const tone = 0.9 + (((bx * 73 + row * 151) % 7) / 7) * 0.2;
    let c = mix(dark, light, smooth(0.25, 0.8, fbm(N2, x, y, 4)) * rough + (1 - rough) * 0.5);
    c = mul(c, tone * rr(0.95, 1.05));
    if (lx === 0 || ly === 0) c = mul(c, 1.12);
    else if (lx === bw - 2 || ly === bh - 2) c = mul(c, 0.86);
    return c;
  });
}
make('brick', t => masonry(t, 16, 8, rgb('#a2482e'), rgb('#c46848'), rgb('#7e3422'), rgb('#cdbfa8'), 0.7));
make('stonebrick', t => masonry(t, 16, 16, P.stone, P.stoneL, P.stoneD, rgb('#4a4a52'), 0.8));
make('mossbrick', t => {
  t.d.set(T3.stonebrick.d);
  t.each((x, y) => { const n = fbm(N3, x, y, 4); if (n > 0.55) return mul(mix(rgb('#3f6a2a'), rgb('#6a9a3a'), R()), 0.8 + n * 0.4); });
});
make('smoothstone', t => {
  t.each((x, y) => mul(mix(P.stoneD, P.stoneL, 0.45 + fbm(N1, x, y, 2) * 0.25), rr(0.97, 1.03)));
  for (let i = 0; i < TSZ; i++) { t.shade(i, 0, 1.15); t.shade(0, i, 1.15); t.shade(i, M, 0.8); t.shade(M, i, 0.8); }
});
make('sandstone_top', t => { t.each((x, y) => mul(mix(rgb('#c8b478'), rgb('#e4d49a'), fbm(N2, x, y, 4)), rr(0.96, 1.04))); for (let i = 0; i < TSZ; i++) { t.shade(i, 0, 1.1); t.shade(i, M, 0.85); t.shade(0, i, 1.1); t.shade(M, i, 0.85); } });
make('sandstone', t => {
  t.each((x, y) => { const band = Math.floor(y / 6); return mul(mix(rgb('#bfa66a'), rgb('#e0cc90'), fbm(N2, x, y, 6, 2)), (band % 2 ? 0.94 : 1.03) * rr(0.97, 1.03)); });
  for (let x = 0; x < TSZ; x++) { t.shade(x, 0, 1.12); t.shade(x, M, 0.8); }
});
const stained = (name, dark, light) => make(name, t => {
  t.d.set(T3.plank.d);
  for (let k = 0; k < TSZ * TSZ; k++) { const l = (t.d[k * 4] * 0.3 + t.d[k * 4 + 1] * 0.59 + t.d[k * 4 + 2] * 0.11) / 200; const c = mix(dark, light, Math.min(1, l)); t.d[k * 4] = c[0]; t.d[k * 4 + 1] = c[1]; t.d[k * 4 + 2] = c[2]; }
});
stained('darkplank', rgb('#2a1a10'), rgb('#6a4628'));
stained('lightplank', rgb('#a08a60'), rgb('#f0e2bc'));
make16('campfire', plant(t => {
  // Holzscheite über Kreuz, darüber Flammen
  for (let x = 1; x < 15; x++) { const y = 14 - Math.round(Math.abs(x - 7.5) * 0.15); t.set(x, y, rgb('#6b4428')); t.set(x, y + 1, rgb('#4e2e1a')); }
  for (let k = 0; k < 6; k++) { t.set(3 + k, 9 + k, rgb('#8a5a33')); t.set(12 - k, 9 + k, rgb('#7a4a2a')); }
  for (let x = 2; x < 14; x++) for (let y = 2; y < 13; y++) {
    const w = 5.2 - (13 - y) * 0.42 + Math.sin(x * 1.7 + y) * 0.6, d = Math.abs(x - 7.5);
    if (d < w) t.set(x, y, d < w * 0.45 && y > 6 ? rgb('#fff0a0') : d < w * 0.75 ? rgb('#ffb030') : rgb('#e8502a'));
  }
}));
make('glass', t => {
  const tint = rgb('#cfeaf4');
  t.each(() => [tint[0], tint[1], tint[2], 0]);
  for (let i = 0; i < TSZ; i++) for (const [x, y] of [[i, 0], [i, M], [0, i], [M, i]]) t.set(x, y, mul(rgb('#d8eef6'), rr(0.85, 1)), 1);
  for (let i = 1; i < TSZ - 1; i++) for (const [x, y] of [[i, 1], [1, i]]) t.set(x, y, rgb('#9ab8c4'), 1);
  // Lichtreflexe
  for (let k = 0; k < 6; k++) { t.set(5 + k, 9 - k, rgb('#ffffff'), 1); t.set(6 + k, 9 - k, rgb('#eaf8ff'), 1); }
  for (let k = 0; k < 3; k++) t.set(9 + k, 14 - k, rgb('#ffffff'), 1);
});
make('lantern', t => {
  const iron = rgb('#2e2c30'), ironL = rgb('#5a5660');
  t.each((x, y) => {
    const fx = Math.min(x, M - x), fy = Math.min(y, M - y);
    if (fx < 3 || fy < 3) return mul(fx < 1 || fy < 1 ? iron : ironL, rr(0.9, 1.1));
    if (x === 15 || x === 16 || y === 15 || y === 16) return mul(iron, rr(0.9, 1.1));
    const d = Math.hypot(x - 15.5, y - 15.5) / 14;
    return mul(mix(rgb('#fff2b0'), rgb('#f0a030'), d), rr(0.95, 1.05));
  });
});
make('chest_top', t => {
  t.d.set(T3.plank.d);
  for (let i = 0; i < TSZ; i++) for (const [x, y] of [[i, 0], [i, 1], [i, M], [i, M - 1], [0, i], [1, i], [M, i], [M - 1, i]]) t.set(x, y, mul(rgb('#4a2e18'), rr(0.9, 1.1)));
});
make('chest_side', t => {
  t.d.set(T3.plank.d);
  for (let i = 0; i < TSZ; i++) for (const [x, y] of [[i, 0], [i, 1], [i, M], [i, M - 1], [0, i], [1, i], [M, i], [M - 1, i], [i, 11], [i, 12]]) t.set(x, y, mul(rgb('#4a2e18'), rr(0.9, 1.1)));
  // Schloss
  for (let y = 9; y < 17; y++) for (let x = 13; x < 19; x++) t.set(x, y, mul(y < 10 || x === 13 ? rgb('#f0d070') : rgb('#c89a30'), rr(0.95, 1.05)));
  t.set(15, 13, rgb('#3a2410')); t.set(16, 13, rgb('#3a2410')); t.set(15, 14, rgb('#3a2410'));
});

// ---------- Neue Gebiete und Bauwerke (3.0) ----------
make('cherryleaf', leafTex(rgb('#ee9ec0'), rgb('#ffd6e6'), rgb('#c0608c'), rgb('#ffffff'), 0.38));
make('cherry_side', t => { barkTex(t, rgb('#6e4240'), rgb('#9a6660'), rgb('#3a1e20'), 5, 0.8); for (let i = 0; i < 12; i++) { const x = ri(0, M), y = ri(0, M), w = ri(2, 5); for (let k = 0; k < w; k++) t.set(x + k, y, rgb('#a87a70')); } });
make('cherry_top', t => rings(t, rgb('#d49a80'), rgb('#a86a58'), rgb('#6e4240')));
make('glowleaf', leafTex(rgb('#2fb8a8'), rgb('#8ff8e0'), rgb('#146a70'), rgb('#d0fff0'), 0.42));
make('glow_side', t => { barkTex(t, rgb('#34425e'), rgb('#566a8c'), rgb('#1a2238'), 5, 1.2); for (let i = 0; i < 6; i++) { let x = ri(0, M), y = ri(0, M); for (let k = 0; k < 8; k++) { t.set(x, y, mul(rgb('#5ae8d8'), rr(0.7, 1))); y++; if (R() < 0.3) x += R() < 0.5 ? 1 : -1; } } });
make('glow_top', t => rings(t, rgb('#8ab0c0'), rgb('#4a708a'), rgb('#34425e')));
make('glowmoss_top', t => { grassTop(t, rgb('#1f6f66'), rgb('#38a890'), rgb('#124640')); for (let i = 0; i < 9; i++) t.set(ri(0, M), ri(0, M), rgb('#a0fff0')); });
make('glowmoss_side', t => {
  t.d.set(T3.dirt.d);
  for (let x = 0; x < TSZ; x++) { const h = 6 + Math.round(fbm(N2, x, 9, 8, 1) * 7); for (let y = 0; y < h; y++) t.set(x, y, mul(mix(rgb('#38a890'), rgb('#165048'), y / h), rr(0.88, 1.08))); t.shade(x, h, 0.72); }
});
make('cactus_side', t => {
  t.each((x, y) => { const r = Math.abs(((x + 2) % 8) - 4) / 4; return mul(mix(rgb('#5fa04a'), rgb('#2f6a30'), r * r), rr(0.94, 1.05)); });
  for (let y = 2; y < TSZ; y += 6) for (let x = 2; x < TSZ; x += 8) { t.set(x, y, rgb('#f4f0c8')); t.set(x + 1, y + 1, rgb('#d8d0a0')); t.set(x - 1, y + 1, rgb('#d8d0a0')); }
});
make('cactus_top', t => { t.each((x, y) => { const d = Math.hypot(x - 15.5, y - 15.5); return mul(mix(rgb('#7ab85a'), rgb('#34702f'), sat(d / 18)), rr(0.94, 1.05)); }); for (let i = 0; i < 14; i++) t.set(ri(3, 28), ri(3, 28), rgb('#f4f0c8')); });
make16('deadbush', plant(t => { for (let i = 0; i < 7; i++) { let x = 7.5, y = 15; const a = (i - 3) * 0.32 + rr(-0.1, 0.1), l = ri(7, 12); for (let k = 0; k < l; k++) { t.set(Math.round(x), Math.round(y), mul(rgb('#8a6a44'), rr(0.75, 1.1))); x += Math.sin(a) * (0.6 + k * 0.06); y -= Math.cos(a); if (k > 4 && R() < 0.3) t.set(Math.round(x) + (R() < 0.5 ? 1 : -1), Math.round(y), rgb('#a5835a')); } } }));
make16('glowfern', plant(t => { for (let s = 0; s < 5; s++) { let x = 7.5, y = 15; const a = (s - 2) * 0.42; for (let k = 0; k < 11; k++) { t.set(Math.round(x), Math.round(y), mix(rgb('#1a6a70'), rgb('#7af0e0'), k / 11)); if (k % 2) { t.set(Math.round(x) - 1, Math.round(y), rgb('#3ac0b8')); t.set(Math.round(x) + 1, Math.round(y), rgb('#3ac0b8')); } x += Math.sin(a + k * 0.05 * Math.sign(a)); y -= Math.cos(a) * 0.95; } t.set(Math.round(x), Math.round(y), rgb('#e0fff8')); } }));
make16('spike', plant(t => { for (const [cx, h, w] of [[5, 12, 2.4], [10, 8, 2], [13, 5, 1.3], [2, 6, 1.4]]) for (let k = 0; k < h; k++) { const r = w * (1 - k / h); for (let x = Math.ceil(cx - r); x <= cx + r; x++) t.set(x, 15 - k, mul(x < cx ? P.stoneL : P.stoneD, rr(0.85, 1.05))); } }));
const shrine = (glow) => t => {
  t.d.set(T3.stonebrick.d);
  t.each((x, y) => {
    const d = Math.hypot(x - 15.5, y - 15.5), a = Math.atan2(y - 15.5, x - 15.5);
    const spiral = Math.abs(((d - a * 1.35) % 6 + 6) % 6 - 3) < 1.0;
    if (d < 13 && spiral) return glow ? mul(mix(rgb('#ffe9a0'), rgb('#ff9a30'), d / 13), rr(0.95, 1.05)) : mul(rgb('#4a463e'), rr(0.9, 1.05));
    if (d >= 13 && d < 14.5) return mul(rgb('#3a3832'), rr(0.9, 1.1));
  });
};
make('shrine_side', shrine(true)); make('shrineoff_side', shrine(false));
make('shrine_top', t => { t.d.set(T3.smoothstone.d); t.each((x, y) => { const d = Math.hypot(x - 15.5, y - 15.5); if (d < 10) return mul(mix(rgb('#fff0b8'), rgb('#e8882a'), d / 10), rr(0.96, 1.04)); if (d < 12) return mul(rgb('#3a3832'), rr(0.9, 1.1)); }); });
make('mossstone', t => { t.d.set(T3.stone.d); t.each((x, y) => { const n = fbm(N2, x, y, 4); if (n > 0.47) return mul(mix(rgb('#3f6a2a'), rgb('#7aa84a'), R() * 0.5 + (n - 0.47)), 0.8 + n * 0.4); }); });
make16('berrybush', plant(t => { for (let y = 3; y < 16; y++) for (let x = 1; x < 15; x++) if (Math.hypot((x - 7.5) / 7, (y - 9.5) / 6.5) < 1 && R() > 0.12) t.set(x, y, mul(R() < 0.35 ? P.leafD : P.leaf, rr(0.8, 1.15))); for (let i = 0; i < 9; i++) { const x = ri(3, 11), y = ri(5, 13); t.set(x, y, rgb('#e8304a')); t.set(x + 1, y, rgb('#c01c38')); t.set(x, y + 1, rgb('#a01430')); t.set(x + 1, y + 1, rgb('#ff8a9a')); } }));

export const TEX_NAMES = Object.keys(T3);
// Originale für Texturpakete aufheben
export const TEX_BASE = {};
TEX_NAMES.forEach(n => { TEX_BASE[n] = T3[n].d.slice(); });
export function setTexData(name, d) { T3[name].d = d; }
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
const IK = TSZ / 16;
export function blockIcon(tex) {
  const [c, g] = (window.mkCanvas)(16, 16);
  const img = g.createImageData(16, 16);
  const put = (x, y, col, f, a) => { if (x < 0 || y < 0 || x > 15 || y > 15 || a < 0.5) return; const k = (y * 16 + x) * 4; img.data[k] = col[0] * f; img.data[k + 1] = col[1] * f; img.data[k + 2] = col[2] * f; img.data[k + 3] = 255; };
  const top = T3[tex[0]], side = T3[tex[1]];
  if (tex[0] === tex[1] && ['tallgrass', 'flower', 'bush', 'glowshroom', 'heartroot', 'lootnest', 'torch', 'fern', 'mushroom', 'platform', 'campfire', 'deadbush', 'glowfern', 'spike', 'berrybush'].includes(tex[0])) {
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const p = top.get(x * IK, y * IK); put(x, y, p, 1, p[3]); }
  } else {
    // Oberseite als Raute
    for (let v = 0; v < 16; v++) for (let u = 0; u < 16; u++) {
      const p = top.get(u * IK, v * IK); const x = Math.round(8 + (u - v) * 0.5), y = Math.round(1 + (u + v) * 0.25);
      put(x, y, p, 1.05, p[3] || 1); put(x - 1, y, p, 1.05, p[3] || 1);
    }
    for (let v = 0; v < 16; v++) for (let u = 0; u < 16; u++) {
      const p = side.get(u * IK, v * IK);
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
  const t = T3[name], [c, g] = (window.mkCanvas)(TSZ, TSZ), img = g.createImageData(TSZ, TSZ);
  for (let k = 0; k < TSZ * TSZ; k++) { img.data[k * 4] = t.d[k * 4]; img.data[k * 4 + 1] = t.d[k * 4 + 1]; img.data[k * 4 + 2] = t.d[k * 4 + 2]; img.data[k * 4 + 3] = t.d[k * 4 + 3] * 255; }
  g.putImageData(img, 0, 0);
  return c;
}
