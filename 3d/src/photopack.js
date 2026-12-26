// ============================================================
//  PECKVENTURE 3D – Foto-Texturen (Standardpaket)
//  Fertige Kacheln aus 3d/assets/ (gebaut mit 3d/tools/photos.sh aus CC0-Fotos
//  von Poly Haven und ambientCG): Farbe, Deckung, Relief und Glanz.
// ============================================================
import colorUrl from '../assets/color.webp';
import normalUrl from '../assets/normal.jpg';
import maskUrl from '../assets/mask.webp';
import META from '../assets/photos.json';
import { TEX_NAMES, TSZ } from './textures.js';

const FULL = META.size;
const load = url => new Promise((ok, bad) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => bad(new Error('Foto-Texturen nicht lesbar')); i.src = url; });
function pixels(img, w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'medium'; g.drawImage(img, 0, 0, w, h);
  return g.getImageData(0, 0, w, h).data;
}

export const Photos = {
  ready: false, on: true, cache: {}, loading: null, lowTex: {},
  // Abbildung je Textur: 0 = je Block, 1 = über 2 Blöcke in der Welt, 2 = nur waagrecht über 2 Blöcke
  mode: new Float32Array(TEX_NAMES.length),
  // Größe laden (512 = volle Schärfe, braucht viel Speicher; 256 reicht für die mittleren Stufen)
  async init(S = 256) {
    S = Math.min(S, FULL);
    if (this.cache[S]) return true;
    try {
      // nacheinander, damit nie alle Bilder gleichzeitig entpackt im Speicher liegen
      const px = []; for (const u of [colorUrl, normalUrl, maskUrl]) px.push(pixels(await load(u), S * META.cols, S * Math.ceil(META.names.length / META.cols)));
      const [c, n, m] = px;
      const L = TEX_NAMES.length, W = S * META.cols, P = S * S, alb = new Uint8Array(P * 4 * L), nrm = new Uint8Array(P * 4 * L);
      TEX_NAMES.forEach((name, li) => {
        const at = META.names.indexOf(name); if (at < 0) return;
        this.mode[li] = META.modes[at];
        const ox = (at % META.cols) * S, oy = ((at / META.cols) | 0) * S;
        // WebGL liest von unten nach oben: Zeilen spiegeln
        for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
          const q = ((oy + S - 1 - y) * W + ox + x) * 4, k = (li * P + y * S + x) * 4;
          alb[k] = c[q]; alb[k + 1] = c[q + 1]; alb[k + 2] = c[q + 2]; alb[k + 3] = m[q];
          const nx = n[q] / 127.5 - 1, ny = n[q + 1] / 127.5 - 1;
          nrm[k] = n[q]; nrm[k + 1] = n[q + 1]; nrm[k + 2] = Math.sqrt(Math.max(0.05, 1 - nx * nx - ny * ny)) * 127.5 + 127.5; nrm[k + 3] = n[q + 2];
        }
        this.lowTex[name] = this.low(alb, li, S);
      });
      this.cache[S] = { albedo: alb, normal: nrm };
      if (S > 256) this.get(256);
      this.ready = true;
    } catch (e) { console.warn(e); }
    return this.ready;
  },
  // kleine Fassung für Symbole und Menü (Zeilen von oben)
  low(alb, li, S) {
    const d = new Float32Array(TSZ * TSZ * 4), part = this.mode[li] ? 2 : 1, k = S / TSZ / part, o = li * S * S * 4;
    for (let y = 0; y < TSZ; y++) for (let x = 0; x < TSZ; x++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) { const q = o + ((S - 1 - (y * k + j)) * S + x * k + i) * 4, w = alb[q + 3]; r += alb[q] * w; g += alb[q + 1] * w; b += alb[q + 2] * w; a += w; }
      const t = (y * TSZ + x) * 4; if (a > 0) { d[t] = r / a; d[t + 1] = g / a; d[t + 2] = b / a; } d[t + 3] = a / (k * k * 255) > 0.4 ? 1 : 0;
    }
    return d;
  },
  // scharfe Fassung einer Blockseite als Canvas (Menü-Kulisse)
  canvas(name) {
    const S = 256, li = TEX_NAMES.indexOf(name), w = this.mode[li] ? S / 2 : S, h = this.mode[li] === 1 ? S / 2 : S, alb = this.cache[S].albedo, c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'), img = g.createImageData(w, h), o = li * S * S * 4;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = o + ((S - 1 - y) * S + x) * 4, k = (y * w + x) * 4; for (let i = 0; i < 3; i++) img.data[k + i] = alb[q + i]; img.data[k + 3] = alb[q + 3] > 127 ? 255 : 0; }
    g.putImageData(img, 0, 0);
    return c;
  },
  // große Fassung nach dem Hochladen auf die Grafikkarte wieder freigeben
  drop(size) { delete this.cache[size]; },
  // verkleinerte Fassung für schwächere Geräte
  get(size) {
    if (this.cache[size]) return this.cache[size];
    if (size >= FULL) return null;
    const src = this.get(size * 2), L = TEX_NAMES.length, out = { albedo: new Uint8Array(size * size * 4 * L), normal: new Uint8Array(size * size * 4 * L) }, B = size * 2;
    for (const key of ['albedo', 'normal']) { const s = src[key], d = out[key]; for (let l = 0; l < L; l++) for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const q = (l * B * B + y * 2 * B + x * 2) * 4, k = (l * size * size + y * size + x) * 4; for (let c = 0; c < 4; c++) d[k + c] = (s[q + c] + s[q + 4 + c] + s[q + B * 4 + c] + s[q + B * 4 + 4 + c] + 2) >> 2; } }
    return (this.cache[size] = out);
  },
};
