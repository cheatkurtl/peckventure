'use strict';
// ============================================================
//  PECKVENTURE – Kern: Bildschirm, Eingabe, Zufall, Pixelschrift
// ============================================================

const TS = 8;                       // Kachelgröße in Pixeln
const cv = document.getElementById('game');
let ctx = cv.getContext('2d');
let VW = 480, VH = 270, SCALE = 3;

const opts = { music: 0.45, sfx: 0.7, shake: true, pix: 0 };
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
try { Object.assign(opts, JSON.parse(lsGet('peckventure_opts') || '{}')); } catch (e) {}
function saveOpts() { lsSet('peckventure_opts', JSON.stringify(opts)); }

function resize() {
  const w = innerWidth, h = innerHeight;
  SCALE = opts.pix || Math.max(2, Math.round(h / 300));
  while (SCALE > 1 && w / SCALE < 400) SCALE--;
  // kleine Touch-Bildschirme (Handy quer): Oberfläche auf ~270 Pixel Höhe strecken, damit alles lesbar bleibt
  if (!opts.pix && typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches && h < 600) SCALE = Math.max(1, Math.min(h / 270, w / 480));
  VW = Math.ceil(w / SCALE); VH = Math.ceil(h / SCALE);
  cv.width = VW; cv.height = VH;
  cv.style.width = (VW * SCALE) + 'px'; cv.style.height = (VH * SCALE) + 'px';
  ctx.imageSmoothingEnabled = false;
}
addEventListener('resize', resize);

// ---------- Mathe & Zufall ----------
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const rnd = (a, b) => a + Math.random() * (b - a);
const irnd = (a, b) => Math.floor(a + Math.random() * (b - a + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);

function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function hash2(x, y, s) {
  let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 982451653)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
function vnoise(x, y, s) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, s), b = hash2(xi + 1, yi, s), c = hash2(xi, yi + 1, s), d = hash2(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, y, s, oct) {
  let t = 0, a = 1, f = 1, n = 0;
  for (let i = 0; i < (oct || 3); i++) { t += vnoise(x * f, y * f, s + i * 101) * a; n += a; a *= 0.5; f *= 2; }
  return t / n;
}

// ---------- Farben ----------
function hex2rgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function rgb2hex(r, g, b) { return '#' + ((1 << 24) | (clamp(r | 0, 0, 255) << 16) | (clamp(g | 0, 0, 255) << 8) | clamp(b | 0, 0, 255)).toString(16).slice(1); }
function mixHex(a, b, t) { const A = hex2rgb(a), B = hex2rgb(b); return rgb2hex(lerp(A[0], B[0], t), lerp(A[1], B[1], t), lerp(A[2], B[2], t)); }
function shade(h, f) { const A = hex2rgb(h); return rgb2hex(A[0] * f, A[1] * f, A[2] * f); }

// ---------- Eingabe ----------
const keys = {}, kp = {};
const mouse = { x: -99, y: -99, l: false, r: false, m: false, lp: false, rp: false, mp: false, wheel: 0 };
addEventListener('keydown', e => {
  const k = e.code;
  if (!keys[k]) kp[k] = true;
  keys[k] = true;
  if (['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'F1', 'F2', 'F3', 'F5', 'F11', 'Slash'].includes(k) || (e.ctrlKey && ['KeyS', 'KeyD', 'KeyW'].includes(k))) e.preventDefault();
  Snd.unlock();
});
addEventListener('keyup', e => { keys[e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; mouse.l = mouse.r = mouse.m = false; });
cv.addEventListener('mousemove', e => {
  const r = cv.getBoundingClientRect();
  mouse.x = (e.clientX - r.left) / SCALE; mouse.y = (e.clientY - r.top) / SCALE;
});
cv.addEventListener('mousedown', e => {
  Snd.unlock();
  const r = cv.getBoundingClientRect();
  mouse.x = (e.clientX - r.left) / SCALE; mouse.y = (e.clientY - r.top) / SCALE;
  if (e.button === 0) { mouse.l = true; mouse.lp = true; }
  if (e.button === 2) { mouse.r = true; mouse.rp = true; }
  if (e.button === 1) { mouse.m = true; mouse.mp = true; e.preventDefault(); }
});
addEventListener('mouseup', e => {
  if (e.button === 0) mouse.l = false;
  if (e.button === 2) mouse.r = false;
  if (e.button === 1) mouse.m = false;
});
cv.addEventListener('contextmenu', e => e.preventDefault());
cv.addEventListener('wheel', e => { mouse.wheel += Math.sign(e.deltaY); e.preventDefault(); }, { passive: false });
function endInput() {
  for (const k in kp) delete kp[k];
  mouse.lp = mouse.rp = mouse.mp = false; mouse.wheel = 0;
}

// ---------- Offscreen-Helfer ----------
function mkCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; return [c, g]; }

// Zeichenkarten (Strings) mit Palette in Canvas verwandeln
function spriteFromMap(rows, pal) {
  const h = rows.length, w = Math.max(...rows.map(r => r.length));
  const [c, g] = mkCanvas(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < rows[y].length; x++) {
    const ch = rows[y][x];
    if (ch === '.' || ch === ' ' || !pal[ch]) continue;
    g.fillStyle = pal[ch]; g.fillRect(x, y, 1, 1);
  }
  return c;
}
function flipCanvas(src) {
  const [c, g] = mkCanvas(src.width, src.height);
  g.translate(src.width, 0); g.scale(-1, 1); g.drawImage(src, 0, 0);
  return c;
}
function tintCanvas(src, col, alpha) {
  const [c, g] = mkCanvas(src.width, src.height);
  g.drawImage(src, 0, 0);
  g.globalCompositeOperation = 'source-atop';
  g.globalAlpha = alpha == null ? 1 : alpha;
  g.fillStyle = col; g.fillRect(0, 0, c.width, c.height);
  return c;
}

// ============================================================
//  Pixelschrift (5x7, handgesetzt)
// ============================================================
const FONT_SRC = {
  A: '01110 10001 10001 11111 10001 10001 10001', B: '11110 10001 10001 11110 10001 10001 11110',
  C: '01110 10001 10000 10000 10000 10001 01110', D: '11110 10001 10001 10001 10001 10001 11110',
  E: '11111 10000 10000 11110 10000 10000 11111', F: '11111 10000 10000 11110 10000 10000 10000',
  G: '01110 10001 10000 10111 10001 10001 01111', H: '10001 10001 10001 11111 10001 10001 10001',
  I: '111 010 010 010 010 010 111', J: '00111 00010 00010 00010 00010 10010 01100',
  K: '10001 10010 10100 11000 10100 10010 10001', L: '10000 10000 10000 10000 10000 10000 11111',
  M: '10001 11011 10101 10101 10001 10001 10001', N: '10001 10001 11001 10101 10011 10001 10001',
  O: '01110 10001 10001 10001 10001 10001 01110', P: '11110 10001 10001 11110 10000 10000 10000',
  Q: '01110 10001 10001 10001 10101 10010 01101', R: '11110 10001 10001 11110 10100 10010 10001',
  S: '01111 10000 10000 01110 00001 00001 11110', T: '11111 00100 00100 00100 00100 00100 00100',
  U: '10001 10001 10001 10001 10001 10001 01110', V: '10001 10001 10001 10001 10001 01010 00100',
  W: '10001 10001 10001 10101 10101 10101 01010', X: '10001 10001 01010 00100 01010 10001 10001',
  Y: '10001 10001 01010 00100 00100 00100 00100', Z: '11111 00001 00010 00100 01000 10000 11111',
  'Ä': '01010 00000 01110 10001 11111 10001 10001', 'Ö': '01010 00000 01110 10001 10001 10001 01110',
  'Ü': '01010 00000 10001 10001 10001 10001 01110',
  '0': '01110 10011 10101 10101 11001 10001 01110', '1': '010 110 010 010 010 010 111',
  '2': '01110 10001 00001 00010 00100 01000 11111', '3': '11110 00001 00001 01110 00001 00001 11110',
  '4': '00010 00110 01010 10010 11111 00010 00010', '5': '11111 10000 11110 00001 00001 10001 01110',
  '6': '00110 01000 10000 11110 10001 10001 01110', '7': '11111 00001 00010 00100 01000 01000 01000',
  '8': '01110 10001 10001 01110 10001 10001 01110', '9': '01110 10001 10001 01111 00001 00010 01100',
  '.': '0 0 0 0 0 0 1', ',': '00 00 00 00 00 01 10', ':': '0 1 0 0 0 1 0', ';': '00 01 00 00 00 01 10',
  '!': '1 1 1 1 1 0 1', '?': '01110 10001 00001 00010 00100 00000 00100',
  '-': '000 000 000 111 000 000 000', '+': '000 000 010 111 010 000 000',
  '/': '00001 00010 00010 00100 01000 01000 10000', '(': '01 10 10 10 10 10 01', ')': '10 01 01 01 01 01 10',
  "'": '1 1 0 0 0 0 0', '"': '101 101 000 000 000 000 000', '%': '11001 11010 00010 00100 01000 01011 10011',
  '<': '000 001 010 100 010 001 000', '>': '000 100 010 001 010 100 000', '=': '000 000 111 000 111 000 000',
  '_': '000 000 000 000 000 000 111', '*': '000 101 010 111 010 101 000', '#': '01010 11111 01010 01010 01010 11111 01010',
  '[': '11 10 10 10 10 10 11', ']': '11 01 01 01 01 01 11', '·': '0 0 0 1 0 0 0', '&': '01100 10010 10100 01000 10101 10010 01101',
  '♥': '00000 01010 11111 11111 01110 00100 00000', '^': '010 101 000 000 000 000 000', '~': '00000 00000 01001 10110 00000 00000 00000', '{': '011 010 010 100 010 010 011', '}': '110 010 010 001 010 010 110', '|': '1 1 1 1 1 1 1',
};
const GLY = {};
let fontAtlas = null;
(function buildFont() {
  let x = 0; const list = [];
  for (const ch in FONT_SRC) { const rows = FONT_SRC[ch].split(' '); list.push([ch, rows, x]); x += rows[0].length + 1; }
  const [c, g] = mkCanvas(x, 7);
  g.fillStyle = '#fff';
  for (const [ch, rows, ox] of list) {
    for (let y = 0; y < 7; y++) for (let i = 0; i < rows[y].length; i++) if (rows[y][i] === '1') g.fillRect(ox + i, y, 1, 1);
    GLY[ch] = { x: ox, w: rows[0].length };
  }
  fontAtlas = c;
})();
const fontTints = {};
function fontFor(col) {
  let f = fontTints[col];
  if (!f) { f = fontTints[col] = tintCanvas(fontAtlas, col); }
  return f;
}
function prepText(s) { return String(s).toUpperCase().replace(/ß/g, 'SS').replace(/[–—]/g, '-').replace(/…/g, '...'); }
function textW(s, sc) {
  sc = sc || 1; s = prepText(s);
  let w = 0;
  for (const ch of s) { if (ch === ' ') { w += 4; continue; } const g = GLY[ch] || GLY['?']; w += g.w + 1; }
  return Math.max(0, w - 1) * sc;
}
function drawRaw(g, s, x, y, col, sc) {
  const atlas = fontFor(col);
  for (const ch of s) {
    if (ch === ' ') { x += 4 * sc; continue; }
    const gl = GLY[ch] || GLY['?'];
    g.drawImage(atlas, gl.x, 0, gl.w, 7, x, y, gl.w * sc, 7 * sc);
    x += (gl.w + 1) * sc;
  }
}
// align: 0 links, 1 mittig, 2 rechts
function text(s, x, y, col, sc, align, shadow, g) {
  g = g || ctx; sc = sc || 1; col = col || '#f3e3c3';
  s = prepText(s);
  if (align === 1) x -= textW(s, sc) / 2; else if (align === 2) x -= textW(s, sc);
  x = Math.round(x); y = Math.round(y);
  if (shadow !== false) drawRaw(g, s, x + sc, y + sc, shadow || '#1a0f0a', sc);
  drawRaw(g, s, x, y, col, sc);
}
function wrapText(s, maxW) {
  const words = String(s).split(' '); const lines = []; let cur = '';
  for (const w of words) {
    const t = cur ? cur + ' ' + w : w;
    if (textW(t) > maxW && cur) { lines.push(cur); cur = w; } else cur = t;
  }
  if (cur) lines.push(cur);
  return lines;
}
