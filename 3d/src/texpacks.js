// ============================================================
//  PECKVENTURE 3D – Texturpakete
//  Jedes Paket verwandelt die selbst erzeugten Grundtexturen (32x32) per Bildbearbeitung.
//  Eigene Pakete: ein PNG-Bogen mit allen Texturen (Vorlage im Menü speichern, bemalen, laden).
// ============================================================
/* global mkCanvas */
import { TSZ, TEX_NAMES, TEX_BASE, setTexData, buildAtlasData } from './textures.js';
import { clearBlockIcons } from './icons.js';
import { R } from './render.js';
import { Photos } from './photopack.js';

const S = TSZ, N = S * S;
const clamp255 = v => v < 0 ? 0 : v > 255 ? 255 : v;
const lum = (r, g, b) => r * 0.299 + g * 0.587 + b * 0.114;

// ---------- Farbhilfen ----------
function rgb2hsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l];
  const d = mx - mn, s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}
function hsl2rgb(h, s, l) {
  h = ((h % 360) + 360) % 360 / 360;
  if (s === 0) return [l * 255, l * 255, l * 255];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const f = t => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255];
}
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const isGreen = (h, s, l) => h > 55 && h < 175 && s > 0.18 && l > 0.08;
const hashN = (x, y, k) => { const v = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); };

// ---------- Bildoperationen auf Float32-RGBA (rgb 0-255, a 0-1) ----------
function each(d, f) { for (let i = 0; i < N; i++) { const k = i * 4; if (d[k + 3] <= 0) continue; const r = f(d[k], d[k + 1], d[k + 2], i % S, (i / S) | 0, d[k + 3]); if (r) { d[k] = clamp255(r[0]); d[k + 1] = clamp255(r[1]); d[k + 2] = clamp255(r[2]); } } return d; }
function pixelate(d, n) {
  for (let by = 0; by < S; by += n) for (let bx = 0; bx < S; bx += n) {
    let r = 0, g = 0, b = 0, a = 0, w = 0;
    for (let y = by; y < by + n; y++) for (let x = bx; x < bx + n; x++) { const k = (y * S + x) * 4, al = d[k + 3]; r += d[k] * al; g += d[k + 1] * al; b += d[k + 2] * al; a += al; w++; }
    const cov = a / w;
    for (let y = by; y < by + n; y++) for (let x = bx; x < bx + n; x++) {
      const k = (y * S + x) * 4;
      if (a > 0) { d[k] = r / a; d[k + 1] = g / a; d[k + 2] = b / a; }
      d[k + 3] = cov >= 0.5 ? 1 : 0;
    }
  }
  return d;
}
function blur(d, rad = 1) {
  const o = d.slice();
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const k = (y * S + x) * 4; if (o[k + 3] <= 0) continue;
    let r = 0, g = 0, b = 0, w = 0;
    for (let j = -rad; j <= rad; j++) for (let i = -rad; i <= rad; i++) {
      const q = ((((y + j) % S + S) % S) * S + (((x + i) % S + S) % S)) * 4;
      if (o[q + 3] <= 0) continue; r += o[q]; g += o[q + 1]; b += o[q + 2]; w++;
    }
    d[k] = r / w; d[k + 1] = g / w; d[k + 2] = b / w;
  }
  return d;
}
// Kantenstärke je Pixel (Helligkeitssprünge zu den Nachbarn, Ränder zu Transparenz zählen stark)
function edges(d) {
  const e = new Float32Array(N);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const k = (y * S + x) * 4; if (d[k + 3] <= 0) continue;
    const l = lum(d[k], d[k + 1], d[k + 2]); let m = 0;
    for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const q = ((((y + j) % S + S) % S) * S + (((x + i) % S + S) % S)) * 4;
      m = Math.max(m, d[q + 3] <= 0 ? 120 : Math.abs(l - lum(d[q], d[q + 1], d[q + 2])));
    }
    e[y * S + x] = m;
  }
  return e;
}
const adjust = (d, o) => each(d, (r, g, b) => {
  let [h, s, l] = rgb2hsl(r, g, b);
  if (o.hue) h += o.hue;
  if (o.sat != null) s = Math.min(1, s * o.sat);
  let c = hsl2rgb(h, s, l);
  if (o.con != null) c = c.map(v => (v - 128) * o.con + 128);
  if (o.bri != null) c = c.map(v => v * o.bri);
  if (o.lift) c = c.map(v => v + (255 - v) * o.lift);
  if (o.tint) c = c.map((v, i) => v * o.tint[i]);
  return c;
});
const posterize = (d, lv) => each(d, (r, g, b) => [r, g, b].map(v => Math.round(v / 255 * (lv - 1)) / (lv - 1) * 255));
function quantize(d, pal) {
  const P = pal.map(hex);
  return each(d, (r, g, b) => { let best = P[0], bd = 1e9; for (const c of P) { const dd = (c[0] - r) ** 2 * 0.3 + (c[1] - g) ** 2 * 0.59 + (c[2] - b) ** 2 * 0.11; if (dd < bd) { bd = dd; best = c; } } return best; });
}
// Grün (Gras, Laub, Pflanzen) umfärben
function recolorGreens(d, fn) {
  return each(d, (r, g, b, x, y) => { const [h, s, l] = rgb2hsl(r, g, b); if (!isGreen(h, s, l)) return null; return fn(h, s, l, x, y, r, g, b); });
}
const grey = d => each(d, (r, g, b) => { const l = lum(r, g, b); return [l, l, l]; });
const sepia = d => each(d, (r, g, b) => [r * 0.393 + g * 0.769 + b * 0.189, r * 0.349 + g * 0.686 + b * 0.168, r * 0.272 + g * 0.534 + b * 0.131].map(v => v * 0.92));
const noise = (d, amt, seed = 1) => each(d, (r, g, b, x, y) => { const n = (hashN(x, y, seed) - 0.5) * amt; return [r + n, g + n, b + n]; });
const outline = (d, k, thr = 18) => { const e = edges(d); return each(d, (r, g, b, x, y) => { const v = e[y * S + x] > thr ? k : 1; return [r * v, g * v, b * v]; }); };

const NES = ['#000000', '#fcfcfc', '#bcbcbc', '#7c7c7c', '#a4e4fc', '#3cbcfc', '#0078f8', '#0000fc', '#b8b8f8', '#6888fc', '#0058f8', '#0000bc', '#d8b8f8', '#9878f8', '#6844fc', '#4428bc', '#f8b8f8', '#f878f8', '#d800cc', '#940084', '#f8a4c0', '#f85898', '#e40058', '#a80020', '#f0d0b0', '#f87858', '#f83800', '#a81000', '#fce0a8', '#fca044', '#e45c10', '#881400', '#f8d878', '#f8b800', '#ac7c00', '#503000', '#d8f878', '#b8f818', '#00b800', '#007800', '#b8f8b8', '#58d854', '#00a800', '#006800', '#b8f8d8', '#58f898', '#00a844', '#005800', '#00fcfc', '#00e8d8', '#008888', '#004058'];
const GAMEBOY = ['#0f380f', '#306230', '#8bac0f', '#9bbc0f'];

// ---------- Die Pakete ----------
// f(name, d) → d  (d ist eine Kopie der Grundtextur)
export const TEX_PACKS = [
  { id: 'standard', n: 'Standard', d: 'Echte Fotos: Rinde, Laub, Fels und Erde', f: (n, d) => Photos.lowTex[n] || d },
  { id: 'gemalt', n: 'Gemalt', d: 'Der frühere Look, 32 Pixel', f: (n, d) => d },
  { id: 'klassisch', n: 'Klassisch 16', d: 'Halbe Auflösung, kräftige Pixel', f: (n, d) => pixelate(d, 2) },
  { id: 'retro8', n: 'Retro 8', d: 'Grobe 8x8-Pixel wie früher', f: (n, d) => posterize(pixelate(d, 4), 10) },
  { id: 'mini4', n: 'Mini 4', d: 'Nur noch Farbflächen, 4x4', f: (n, d) => pixelate(d, 8) },
  { id: 'glatt', n: 'Glatt', d: 'Weiche, ruhige Flächen', f: (n, d) => adjust(blur(d, 1), { sat: 1.05 }) },
  { id: 'comic', n: 'Comic', d: 'Wenige Farben, dunkle Konturen', f: (n, d) => outline(posterize(adjust(blur(d, 1), { sat: 1.3, lift: 0.06 }), 6), 0.6, 34) },
  { id: 'pastell', n: 'Pastell', d: 'Zarte, helle Farben', f: (n, d) => adjust(d, { sat: 0.55, lift: 0.28, con: 0.85 }) },
  { id: 'lebendig', n: 'Lebendig', d: 'Satte Farben, mehr Kontrast', f: (n, d) => adjust(d, { sat: 1.55, con: 1.15 }) },
  { id: 'dunkelwald', n: 'Dunkelwald', d: 'Düster, kühl und geheimnisvoll', f: (n, d) => adjust(d, { sat: 0.75, bri: 0.68, tint: [0.88, 0.95, 1.1] }) },
  {
    id: 'herbst', n: 'Herbstzauber', d: 'Rotes Laub, goldene Wiesen',
    f: (n, d) => recolorGreens(d, (h, s, l, x, y) => { const k = hashN(x >> 2, y >> 2, n.length); return hsl2rgb(n.includes('leaf') || n === 'leaves' ? 8 + k * 38 : 38 + k * 10, Math.min(1, s * 1.15 + 0.1), l * (n.includes('leaf') || n === 'leaves' ? 1.05 : 1.1)); }),
  },
  {
    id: 'winter', n: 'Winterwelt', d: 'Schnee auf Gras und Laub',
    f: (n, d) => { recolorGreens(d, (h, s, l, x, y) => { const sn = n === 'grass_top' || (n === 'grass_side' && y < 8) || ((n.includes('leaf') || n === 'leaves') && hashN(x, y, 3) < 0.55); return sn ? hsl2rgb(205, 0.25, 0.82 + l * 0.15) : hsl2rgb(h + 20, s * 0.45, l * 0.9); }); return adjust(d, { tint: [0.93, 0.98, 1.08] }); },
  },
  {
    id: 'wueste', n: 'Wüstensand', d: 'Trockenes Gras, sandige Töne',
    f: (n, d) => { recolorGreens(d, (h, s, l) => hsl2rgb(44 + (h - 100) * 0.1, s * 0.6, l * 1.15)); return adjust(d, { tint: [1.08, 1.0, 0.86] }); },
  },
  { id: 'kirsch', n: 'Kirschblüte', d: 'Rosa Baumkronen, frisches Grün', f: (n, d) => recolorGreens(d, (h, s, l) => (n.includes('leaf') || n === 'leaves' || n === 'bush') ? hsl2rgb(335, 0.55, 0.62 + l * 0.3) : hsl2rgb(h - 12, Math.min(1, s * 1.2), l * 1.08)) },
  { id: 'alien', n: 'Fremder Planet', d: 'Violette Pflanzen, türkiser Boden', f: (n, d) => { recolorGreens(d, (h, s, l) => hsl2rgb(h + 170, Math.min(1, s * 1.3), l)); return adjust(d, { hue: n.includes('stone') || n === 'dirt' || n.includes('sand') ? 150 : 0, sat: 1.1 }); } },
  {
    id: 'neon', n: 'Neon', d: 'Dunkle Blöcke mit leuchtenden Kanten',
    f: (n, d) => { const e = edges(d); return each(d, (r, g, b, x, y) => { const [h, s] = rgb2hsl(r, g, b); const v = e[y * S + x], k = v < 34 ? 0 : Math.min(1, (v - 34) / 40); return hsl2rgb(h, Math.max(0.75, s), 0.06 + k * 0.55); }); },
  },
  { id: 'grau', n: 'Schwarz-Weiß', d: 'Nur Graustufen', f: (n, d) => adjust(grey(d), { con: 1.1 }) },
  { id: 'sepia', n: 'Sepia', d: 'Wie ein altes Foto', f: (n, d) => sepia(d) },
  { id: 'gameboy', n: 'Taschenkonsole', d: 'Vier Grüntöne, grobe Pixel', f: (n, d) => quantize(adjust(pixelate(d, 2), { con: 1.2 }), GAMEBOY) },
  { id: 'nes', n: '8-Bit-Palette', d: 'Feste Farbpalette alter Konsolen', f: (n, d) => quantize(pixelate(d, 2), NES) },
  { id: 'aquarell', n: 'Aquarell', d: 'Verlaufene Farben, Papierstruktur', f: (n, d) => noise(outline(adjust(blur(d, 2), { sat: 0.9, lift: 0.12 }), 0.82, 10), 14, 9) },
  {
    id: 'mosaik', n: 'Mosaik', d: 'Kleine Fliesen mit Fugen',
    f: (n, d) => { pixelate(d, 4); return each(d, (r, g, b, x, y) => (x % 4 === 3 || y % 4 === 3) ? [r * 0.55, g * 0.55, b * 0.55] : [r * 1.05, g * 1.05, b * 1.05]); },
  },
  {
    id: 'bauplan', n: 'Bauplan', d: 'Weiße Linien auf Blau',
    f: (n, d) => { const e = edges(blur(d, 1)); return each(d, (r, g, b, x, y) => { const v = e[y * S + x], k = v < 22 ? 0 : Math.min(1, (v - 22) / 30), grid = x % 8 === 0 || y % 8 === 0 ? 0.12 : 0; return [30 + (k + grid) * 200, 70 + (k + grid) * 180, 150 + (k + grid) * 100]; }); },
  },
  { id: 'rau', n: 'Rau', d: 'Starkes Korn und harte Kontraste', f: (n, d) => noise(adjust(d, { con: 1.3, sat: 1.05 }), 46, 5) },
  { id: 'gold', n: 'Goldschmied', d: 'Alles schimmert golden', f: (n, d) => each(adjust(d, { con: 1.15 }), (r, g, b) => { const l = lum(r, g, b) / 255; return hsl2rgb(42, 0.75, 0.12 + l * 0.75); }) },
  { id: 'nacht', n: 'Mitternacht', d: 'Tiefblaue, kühle Welt', f: (n, d) => each(d, (r, g, b) => { const [h, s, l] = rgb2hsl(r, g, b); return hsl2rgb(225 + (h - 180) * 0.15, Math.max(0.35, s * 0.8), l * 0.8); }) },
];

// ---------- eigene Pakete (PNG-Bogen, 8 Spalten) ----------
export const SHEET_COLS = 8;
export function makeTemplate() {
  const rows = Math.ceil(TEX_NAMES.length / SHEET_COLS), [c, g] = mkCanvas(SHEET_COLS * S, rows * S), img = g.createImageData(c.width, c.height);
  TEX_NAMES.forEach((name, i) => {
    const d = TEX_BASE[name], ox = (i % SHEET_COLS) * S, oy = Math.floor(i / SHEET_COLS) * S;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const k = (y * S + x) * 4, q = ((oy + y) * c.width + ox + x) * 4;
      img.data[q] = d[k]; img.data[q + 1] = d[k + 1]; img.data[q + 2] = d[k + 2]; img.data[q + 3] = Math.round(d[k + 3] * 255);
    }
  });
  g.putImageData(img, 0, 0);
  return c;
}
// Bogen oder einzelne Bilder (Dateiname = Texturname) → Tabelle Texturname → Float32-Daten
export function sheetToTextures(img) {
  const tile = Math.max(1, Math.round(img.width / SHEET_COLS)), out = {};
  const [c, g] = mkCanvas(S, S); g.imageSmoothingEnabled = tile > S;
  TEX_NAMES.forEach((name, i) => {
    const sx = (i % SHEET_COLS) * tile, sy = Math.floor(i / SHEET_COLS) * tile;
    if (sy + tile > img.height) return;
    g.clearRect(0, 0, S, S); g.drawImage(img, sx, sy, tile, tile, 0, 0, S, S);
    out[name] = imgToData(g.getImageData(0, 0, S, S).data);
  });
  return out;
}
export function imageToTexture(img) {
  const [, g] = mkCanvas(S, S); g.imageSmoothingEnabled = img.width > S;
  g.drawImage(img, 0, 0, S, S);
  return imgToData(g.getImageData(0, 0, S, S).data);
}
function imgToData(px) { const d = new Float32Array(N * 4); for (let k = 0; k < N; k++) { d[k * 4] = px[k * 4]; d[k * 4 + 1] = px[k * 4 + 1]; d[k * 4 + 2] = px[k * 4 + 2]; d[k * 4 + 3] = px[k * 4 + 3] / 255; } return d; }

// ---------- anwenden ----------
export const TexPacks = {
  cur: 'standard', custom: [], // custom: [{ id, n, tex: {name: Float32Array} }]
  all() { return TEX_PACKS.concat(this.custom.map(c => ({ id: c.id, n: c.n, d: 'Eigenes Paket · ' + Object.keys(c.tex).length + ' Texturen', custom: c }))); },
  get(id) { return this.all().find(p => p.id === id) || TEX_PACKS[0]; },
  apply(id) {
    const p = this.get(id);
    this.cur = p.id;
    for (const name of TEX_NAMES) {
      const base = TEX_BASE[name];
      let d;
      if (p.custom) d = p.custom.tex[name] ? p.custom.tex[name].slice() : base.slice();
      else d = p.f(name, base.slice()).slice();
      setTexData(name, d);
    }
    Photos.on = p.id === 'standard';
    if (R.atlas) { R.setAtlas(); R.refreshDefs(); }
    clearBlockIcons();
    this.previews = {};
  },
  // kleine Vorschau: 4 typische Blöcke nebeneinander
  previews: {}, basePrev: null,
  preview(id) {
    const key = id + (id === this.cur ? '*' : '');
    if (this.previews[key]) return this.previews[key];
    const p = this.get(id), names = ['grass_top', 'leaves', 'plank', 'stone'];
    const [c, g] = mkCanvas(S * 4, S), img = g.createImageData(S * 4, S);
    names.forEach((name, i) => {
      const base = TEX_BASE[name];
      const d = p.custom ? (p.custom.tex[name] || base) : p.f(name, base.slice());
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        const k = (y * S + x) * 4, q = (y * S * 4 + i * S + x) * 4, a = d[k + 3];
        img.data[q] = d[k] * a + 40 * (1 - a); img.data[q + 1] = d[k + 1] * a + 28 * (1 - a); img.data[q + 2] = d[k + 2] * a + 20 * (1 - a); img.data[q + 3] = 255;
      }
    });
    g.putImageData(img, 0, 0);
    return (this.previews[key] = c);
  },
};
