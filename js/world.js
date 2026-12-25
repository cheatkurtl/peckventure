'use strict';
// ============================================================
//  PECKVENTURE – Welt: Erzeugung, Kacheln, Licht, Himmel, Karte
// ============================================================

const WW = 1400, WH = 360, SURF_BASE = 112;
const BIOMES = [
  { n: 'Eichenwald', off: 0, amp: 10, tree: 0.17, grass: 0.35, bush: 0.05 },
  { n: 'Birkenhain', off: -2, amp: 8, tree: 0.2, grass: 0.4, bush: 0.04 },
  { n: 'Herbstwald', off: -4, amp: 13, tree: 0.16, grass: 0.3, bush: 0.07 },
  { n: 'Tannenhöhen', off: -16, amp: 24, tree: 0.15, grass: 0, bush: 0 },
  { n: 'Moorsenke', off: 7, amp: 3, tree: 0.08, grass: 0.5, bush: 0.03 },
  { n: 'Blumenwiese', off: 2, amp: 6, tree: 0.025, grass: 0.7, bush: 0.12 },
  { n: 'Dünenland', off: 0, amp: 14, tree: 0.07, grass: 0, bush: 0 },
  { n: 'Kirschhain', off: -3, amp: 9, tree: 0.15, grass: 0.6, bush: 0.03 },
  { n: 'Leuchtwald', off: 3, amp: 8, tree: 0.14, grass: 0.3, bush: 0 },
];

const World = {
  tiles: null, walls: null, explored: null, biome: null, surf: null, top: null,
  dmg: new Map(), seed: 0, spawnX: 0, spawnY: 0,
  atlas: null, wallAtlas: null, mapCanvas: null, mapG: null, mapImg: null, mapDirty: null,

  idx(x, y) { return y * WW + x; },
  get(x, y) {
    if (x < 0 || x >= WW || y >= WH) return BEDROCK;
    if (y < 0) return AIR;
    return this.tiles[y * WW + x];
  },
  wall(x, y) { if (x < 0 || x >= WW || y < 0 || y >= WH) return 0; return this.walls[y * WW + x]; },
  solid(x, y) { return T[this.get(x, y)].solid; },
  solidPx(px, py) { return T[this.get(Math.floor(px / TS), Math.floor(py / TS))].solid; },
  set(x, y, id) {
    if (x < 0 || x >= WW || y < 0 || y >= WH) return;
    const i = y * WW + x;
    this.tiles[i] = id;
    this.dmg.delete(i);
    this.dirtyAt(x, y);
    this.updateTop(x);
    if (this.explored[i]) this.mapPx(x, y);
    Wild.wake(x, y);
  },
  updateTop(x) {
    let y = 0;
    while (y < WH && !T[this.tiles[y * WW + x]].solid) y++;
    this.top[x] = y;
  },
  surfaceAt(x) { return this.surf[clamp(x | 0, 0, WW - 1)]; },

  // ---------------------------------------------------------
  //  Weltgenerierung (als Generator für Ladebalken)
  // ---------------------------------------------------------
  *generate(seed) {
    this.seed = seed;
    const R = mulberry32(seed);
    const ri = (a, b) => Math.floor(a + R() * (b - a + 1));
    this.tiles = new Uint8Array(WW * WH);
    this.walls = new Uint8Array(WW * WH);
    this.explored = new Uint8Array(WW * WH);
    this.biome = new Uint8Array(WW);
    this.surf = new Int16Array(WW);
    this.top = new Int16Array(WW);
    this.dmg.clear(); this.lakes = []; this.sites = [];
    const tl = this.tiles, wl = this.walls;
    const S = (x, y, id) => { if (x >= 0 && x < WW && y >= 0 && y < WH) tl[y * WW + x] = id; };
    const G = (x, y) => (x >= 0 && x < WW && y >= 0 && y < WH) ? tl[y * WW + x] : BEDROCK;

    yield ['Biome werden verteilt', 0.05];
    // jedes Gebiet kommt mindestens einmal vor
    let x = 0, last = -1; const bag = [];
    while (x < WW) {
      const len = ri(105, 150);
      if (!bag.length) { for (let i = 0; i < BIOMES.length; i++) bag.push(i); for (let i = bag.length - 1; i > 0; i--) { const j = ri(0, i); [bag[i], bag[j]] = [bag[j], bag[i]]; } if (bag[bag.length - 1] === last) bag.unshift(bag.pop()); }
      const b = bag.pop();
      last = b;
      for (let i = x; i < Math.min(WW, x + len); i++) this.biome[i] = b;
      x += len;
    }
    const mid = WW >> 1;
    for (let i = mid - 75; i < mid + 75; i++) this.biome[i] = 0;

    yield ['Hügel werden geformt', 0.12];
    let off = new Float32Array(WW), amp = new Float32Array(WW);
    for (let i = 0; i < WW; i++) { off[i] = BIOMES[this.biome[i]].off; amp[i] = BIOMES[this.biome[i]].amp; }
    const blur = (a, r) => { const o = new Float32Array(WW); for (let i = 0; i < WW; i++) { let s = 0, n = 0; for (let j = -r; j <= r; j++) { const k = clamp(i + j, 0, WW - 1); s += a[k]; n++; } o[i] = s / n; } return o; };
    off = blur(blur(off, 14), 14); amp = blur(blur(amp, 14), 14);
    for (let i = 0; i < WW; i++) {
      let h = SURF_BASE + off[i] + (fbm(i * 0.011, 0.5, seed, 3) - 0.5) * 2.2 * amp[i] + (vnoise(i * 0.08, 3.3, seed + 5) - 0.5) * 2.5;
      this.surf[i] = Math.round(h);
    }
    // Ränder der Welt etwas anheben
    for (let i = 0; i < 30; i++) { this.surf[i] -= (30 - i) >> 2; this.surf[WW - 1 - i] -= (30 - i) >> 2; }

    yield ['Erde und Stein werden geschichtet', 0.2];
    for (let xx = 0; xx < WW; xx++) {
      const h = this.surf[xx], b = this.biome[xx];
      const dirtD = 11 + vnoise(xx * 0.05, 1, seed + 9) * 10;
      const stoneY = h + dirtD;
      const deepY = 248 + vnoise(xx * 0.03, 2, seed + 11) * 16;
      for (let y = h; y < WH; y++) {
        let id;
        if (y >= WH - 3 || (y >= WH - 6 && hash2(xx, y, seed) < 0.45)) id = BEDROCK;
        else if (y < stoneY) {
          if (y === h) id = b === 3 ? SNOW : b === 4 ? SWAMPGRASS : b === 6 ? SANDT : b === 8 ? GLOWG : GRASS;
          else if (b === 3 && y < h + 4) id = SNOW;
          else if (b === 4 && y < h + 5) id = MUD;
          else if (b === 6 && y < h + 14) id = SANDT;
          else id = DIRT;
          if (y > h + 3 && id !== SANDT && fbm(xx * 0.1, y * 0.1, seed + 23, 2) > 0.7) id = STONE;
        } else if (y < deepY) {
          id = STONE;
          if (fbm(xx * 0.08, y * 0.08, seed + 21, 2) > 0.68) id = DIRT;
        } else {
          id = DEEPROCK;
          if (fbm(xx * 0.09, y * 0.09, seed + 27, 2) > 0.72) id = STONE;
        }
        tl[y * WW + xx] = id;
        if (y > h + 1) wl[y * WW + xx] = (id === STONE) ? 2 : (id === DEEPROCK || id === BEDROCK) ? 3 : 1;
      }
    }

    yield ['Höhlen werden gegraben', 0.32];
    for (let xx = 2; xx < WW - 2; xx++) {
      const h = this.surf[xx];
      for (let y = h + 4; y < WH - 6; y++) {
        const dT = clamp((y - h) / 120, 0, 1);
        const n = fbm(xx * 0.04, y * 0.065, seed + 31, 3);
        const r = Math.abs(n - 0.5);
        let carve = r < (y < h + 14 ? 0.01 : 0.02 + 0.025 * dT);
        if (!carve && y > h + 25) carve = fbm(xx * 0.018, y * 0.03, seed + 37, 2) > 0.7 - 0.06 * dT;
        if (carve && tl[y * WW + xx] !== BEDROCK) tl[y * WW + xx] = AIR;
      }
      if ((xx & 63) === 0) yield ['Höhlen werden gegraben', 0.32 + 0.18 * xx / WW];
    }
    // Höhleneingänge (gewundene Schächte)
    for (let k = 0; k < 11; k++) {
      let cx = ri(40, WW - 40);
      if (Math.abs(cx - mid) < 45) cx += 90;
      let cy = this.surf[cx] - 1, ang = Math.PI / 2 + (R() - 0.5) * 0.8;
      const len = ri(60, 130);
      for (let s = 0; s < len; s++) {
        const rad = 1.4 + Math.sin(s * 0.2) * 0.5 + R() * 0.6;
        for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
          if (dx * dx + dy * dy <= rad * rad) { const tx = Math.round(cx + dx), ty = Math.round(cy + dy); if (G(tx, ty) !== BEDROCK) S(tx, ty, AIR); }
        }
        ang += (R() - 0.5) * 0.5; ang = clamp(ang, 0.4, Math.PI - 0.4);
        cx += Math.cos(ang); cy += Math.sin(ang) * 0.9;
        if (cy > WH - 12) break;
      }
    }

    yield ['Bernstein, Eisen und Kristalle', 0.55];
    const blob = (cx, cy, size, id, allowed) => {
      let bx = cx, by = cy;
      for (let s = 0; s < size * 3; s++) {
        for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) {
          const t = G(bx + dx, by + dy);
          if (allowed.includes(t)) S(bx + dx, by + dy, id);
        }
        bx += ri(-1, 1); by += ri(-1, 1);
      }
    };
    for (let k = 0; k < 190; k++) { const cx = ri(5, WW - 5); blob(cx, ri(this.surf[cx] + 10, 245), ri(2, 5), AMBER, [STONE, DIRT]); }
    for (let k = 0; k < 170; k++) { const cx = ri(5, WW - 5); blob(cx, ri(165, 320), ri(2, 5), IRON, [STONE, DEEPROCK]); }
    for (let k = 0; k < 120; k++) { const cx = ri(5, WW - 5); blob(cx, ri(250, WH - 8), ri(2, 4), CRYSTAL, [DEEPROCK, STONE]); }

    yield ['Alte Spechthöhlen werden versteckt', 0.62];
    this.rooms = [];
    for (let k = 0; k < 22; k++) {
      const rw = ri(10, 16), rh = ri(6, 8), rx = ri(20, WW - 40);
      if (Math.abs(rx - mid) < 30) continue;
      const ry = ri(this.surf[rx] + 25, WH - 22);
      for (let y = ry - 1; y <= ry + rh; y++) for (let x = rx - 1; x <= rx + rw; x++) {
        const edge = y === ry - 1 || y === ry + rh || x === rx - 1 || x === rx + rw;
        if (G(x, y) === BEDROCK) continue;
        S(x, y, edge ? PLANK : AIR);
        if (x >= 0 && x < WW && y >= 0 && y < WH) wl[y * WW + x] = 4;
      }
      // Eingänge an beiden Seiten
      for (let y = ry + rh - 3; y < ry + rh; y++) { S(rx - 1, y, AIR); S(rx + rw, y, AIR); }
      // Zwischenboden, Fackeln, Nester
      const py = ry + 2 + ri(0, 1);
      for (let x = rx + 2; x < rx + rw - 2; x++) S(x, py, PLATFORM);
      S(rx + 1, ry + 1, TORCH); S(rx + rw - 2, ry + 1, TORCH);
      S(rx + ri(2, rw - 3), ry + rh - 1, LOOTNEST); S(rx + ri(2, rw - 3), py - 1, LOOTNEST);
      if (R() < 0.35) S(rx + ri(2, rw - 3), ry + rh - 1, HEARTROOT);
      this.rooms.push([rx, ry, rw, rh]);
    }

    yield ['Seen füllen sich', 0.64];
    Wild.lakes(this, R, ri, S, G);
    yield ['Alte Mauern werden gefunden', 0.65];
    Wild.sites(this, R, ri, S, G);
    yield ['Moos und Kristalle wachsen', 0.66];
    Wild.caves(this, R, ri, S, G);

    yield ['Bäume wachsen', 0.68];
    let lastTree = -10;
    for (let xx = 8; xx < WW - 8; xx++) {
      const b = this.biome[xx], h = this.surf[xx], B = BIOMES[b];
      if (Math.abs(xx - mid) < 4) continue;
      const ground = G(xx, h);
      if (b === 6) { if (ground === SANDT && G(xx, h - 1) === AIR && xx - lastTree > 4 && R() < B.tree && !this.sites.some(s => Math.abs(s.x - xx) < 24)) { const n = ri(2, 5); for (let k = 1; k <= n; k++) S(xx, h - k, CACT); if (n > 3 && R() < 0.6) { const sd = R() < 0.5 ? 1 : -1; S(xx + sd, h - 2, CACT); S(xx + sd, h - 3, CACT); } lastTree = xx; } continue; }
      if (![GRASS, SNOW, SWAMPGRASS, GLOWG].includes(ground) || this.sites.some(s => Math.abs(s.x - xx) < 13)) continue;
      if (G(xx, h - 1) !== AIR) continue;
      if (xx - lastTree < 5 || R() > B.tree) continue;
      const dead = R() < (b === 4 ? 0.35 : b === 8 ? 0.02 : 0.08);
      if (dead) { this.treeDead(xx, h, R, S, G); lastTree = xx; continue; }
      if (b === 1) this.treeBirch(xx, h, R, S, G);
      else if (b === 3) this.treePine(xx, h, R, S, G);
      else if (b === 7) { if (xx - lastTree < 9) continue; Wild.treeCherry(xx, h, R, S, G); }
      else if (b === 8) { if (xx - lastTree < 7) continue; Wild.treeGlow(xx, h, R, S, G); }
      else {
        if (this.surf[xx + 1] !== h || G(xx + 1, h - 1) !== AIR) continue;
        this.treeOak(xx, h, R, S, G, b === 2 ? AUTUMNLEAF : LEAVES);
        lastTree = xx + 3; continue;
      }
      lastTree = xx;
    }
    // Gras, Blumen und Beerensträucher
    for (let xx = 2; xx < WW - 2; xx++) {
      const h = this.surf[xx], B = BIOMES[this.biome[xx]];
      if (G(xx, h - 1) !== AIR || !T[G(xx, h)].solid) continue;
      const r = R();
      if (this.biome[xx] === 8) { if (r < 0.05) S(xx, h - 1, GLOWSHROOM); else if (r < 0.4) S(xx, h - 1, CAVEFERN); continue; }
      if (G(xx, h) === BRICK || G(xx, h) === CACT) continue;
      if (r < B.bush) S(xx, h - 1, BUSH);
      else if (r < B.bush + B.grass) S(xx, h - 1, TALLGRASS);
    }

    // Schilf am Ufer
    for (const [a, c, lv] of this.lakes) for (const x0 of [a, c]) for (let xx = x0 - 6; xx <= x0 + 6; xx++) { const h = this.surf[clamp(xx, 0, WW - 1)]; if (Math.abs(h - lv) < 3 && T[G(xx, h)].solid && [AIR, TALLGRASS].includes(G(xx, h - 1)) && this.biome[xx] !== 3 && R() < 0.5) S(xx, h - 1, REED); }

    yield ['Schätze werden versteckt', 0.82];
    const floorSpot = (y0, y1, tries) => {
      for (let t = 0; t < tries; t++) {
        const fx = ri(6, WW - 6), fy = ri(Math.max(y0, this.surf[fx] + 8), y1);
        for (let y = fy; y < Math.min(y1, WH - 6); y++) {
          if (G(fx, y) === AIR && T[G(fx, y + 1)].solid && G(fx, y + 1) !== BEDROCK) return [fx, y];
        }
      }
      return null;
    };
    for (let k = 0; k < 40; k++) { const p = floorSpot(SURF_BASE + 25, WH - 8, 30); if (p) S(p[0], p[1], HEARTROOT); }
    for (let k = 0; k < 55; k++) { const p = floorSpot(SURF_BASE + 30, WH - 8, 30); if (p) S(p[0], p[1], LOOTNEST); }
    for (let xx = 2; xx < WW - 2; xx++) for (let y = 150; y < WH - 6; y++) {
      if (tl[y * WW + xx] === AIR && T[tl[(y + 1) * WW + xx]].solid && wl[y * WW + xx]) {
        if (R() < (y > 240 ? 0.07 : 0.012)) tl[y * WW + xx] = GLOWSHROOM;
      }
    }

    yield ['Letzte Federn werden geputzt', 0.95];
    for (let xx = 0; xx < WW; xx++) this.updateTop(xx);
    this.spawnX = mid; this.spawnY = this.surf[mid] - 2;
    this.initMap();
    yield ['Fertig', 1];
  },

  treeOak(x, h, R, S, G, leaf) {
    const H = 9 + Math.floor(R() * 8), top = h - H;
    for (let y = h - 1; y >= top; y--) { S(x, y, TRUNK); S(x + 1, y, TRUNK); }
    S(x - 1, h - 1, TRUNK); S(x + 2, h - 1, TRUNK); // Wurzelansatz
    const rx = 4 + Math.floor(R() * 3), ry = rx - 1;
    const blobL = (cx, cy, rr) => {
      for (let dy = -rr; dy <= rr; dy++) for (let dx = -rr - 1; dx <= rr + 1; dx++) {
        const d = (dx * dx) / ((rr + 1) * (rr + 1)) + (dy * dy) / (rr * rr);
        if (d < 1 - R() * 0.25 && G(cx + dx, cy + dy) === AIR) S(cx + dx, cy + dy, leaf);
      }
    };
    blobL(x, top - 1, ry); blobL(x + 1, top - 1, ry);
    blobL(x - rx + 1, top + 2, 3); blobL(x + rx, top + 2, 3);
    // Ast
    if (H > 11) { const side = R() < 0.5 ? -1 : 2; const by = top + 4 + Math.floor(R() * 3); S(x + side, by, TRUNK); S(x + side * 1.5 | 0, by - 1, TRUNK); blobL(x + side * 2, by - 2, 2); }
    if (R() < 0.3) { const nx = R() < 0.5 ? x - 1 : x + 2, ny = top + 3; if ([AIR, leaf].includes(G(nx, ny))) S(nx, ny, LOOTNEST); }
  },
  treeBirch(x, h, R, S, G) {
    const H = 11 + Math.floor(R() * 8), top = h - H;
    for (let y = h - 1; y >= top; y--) S(x, y, BIRCH);
    for (let dy = -6; dy <= 5; dy++) for (let dx = -3; dx <= 3; dx++) {
      const d = (dx * dx) / 10 + (dy * dy) / 30;
      if (d < 1 - R() * 0.3 && G(x + dx, top + dy) === AIR) S(x + dx, top + dy, BIRCHLEAF);
    }
    if (R() < 0.2) { const nx = R() < 0.5 ? x - 1 : x + 1; if (G(nx, top + 3) !== BIRCH) S(nx, top + 3, LOOTNEST); }
  },
  treePine(x, h, R, S, G) {
    const H = 13 + Math.floor(R() * 10), top = h - H;
    for (let y = h - 1; y >= top; y--) S(x, y, TRUNK);
    for (let y = top - 2; y < h - 3; y++) {
      const k = y - (top - 2);
      const w = Math.min(5, Math.floor(k / 3) + (k % 4 === 3 ? 1 : 0) + (k % 4));
      const ww = Math.min(5, Math.floor(w * 0.75));
      for (let dx = -ww; dx <= ww; dx++) if (G(x + dx, y) === AIR) S(x + dx, y, PINELEAF);
    }
    S(x, top - 3, PINELEAF);
  },
  treeDead(x, h, R, S, G) {
    const H = 5 + Math.floor(R() * 7), top = h - H;
    for (let y = h - 1; y >= top; y--) S(x, y, ROTWOOD);
    if (H > 7) { S(x - 1, top + 2, ROTWOOD); S(x + 1, top + 4, ROTWOOD); }
  },

  // ---------------------------------------------------------
  //  Kachel-Texturen (prozedural, 4 Varianten à 8x8)
  // ---------------------------------------------------------
  buildAtlas() {
    const N = NTILES, V = 4;
    const [c, g] = mkCanvas(N * TS, V * TS);
    for (let id = 1; id < N; id++) if (T[id]) for (let v = 0; v < V; v++) this.paintTile(g, id, v, id * TS, v * TS);
    this.atlas = c;
    // Wände: dunklere Varianten von Erde/Stein/Tiefgestein/Bretter
    const [wc, wg] = mkCanvas(8 * TS, V * TS);
    const wsrc = [0, DIRT, STONE, DEEPROCK, PLANK, MOSS, CRYSTAL, BRICK];
    for (let w = 1; w < 8; w++) for (let v = 0; v < V; v++) wg.drawImage(c, wsrc[w] * TS, v * TS, TS, TS, w * TS, v * TS, TS, TS);
    wg.globalCompositeOperation = 'source-atop';
    wg.fillStyle = 'rgba(12,8,10,0.44)'; wg.fillRect(0, 0, wc.width, wc.height);
    this.wallAtlas = wc;
  },
  paintTile(g, id, v, ox, oy) {
    const r = mulberry32(id * 977 + v * 131 + 7);
    const px = (x, y, col) => { g.fillStyle = col; g.fillRect(ox + x, oy + y, 1, 1); };
    const fill = col => { g.fillStyle = col; g.fillRect(ox, oy, TS, TS); };
    const speck = (n, cols) => { for (let i = 0; i < n; i++) px(Math.floor(r() * 8), Math.floor(r() * 8), cols[Math.floor(r() * cols.length)]); };
    const stone = () => {
      fill('#6d6f78'); speck(14, ['#7a7d86', '#5f616a', '#777a83']);
      let cx = Math.floor(r() * 6), cy = Math.floor(r() * 6);
      for (let i = 0; i < 3; i++) { px(cx, cy, '#4c4e57'); cx += r() < 0.5 ? 1 : 0; cy += 1; }
      px(Math.floor(r() * 8), Math.floor(r() * 8), '#9a9da6');
    };
    const dirt = () => { fill('#7a4a2a'); speck(12, ['#8c5a35', '#653c20', '#6e4226']); if (r() < 0.6) { const sx = Math.floor(r() * 7), sy = Math.floor(r() * 7); px(sx, sy, '#9a8f80'); px(sx + 1, sy, '#7d7468'); } };
    const ore = (a, b, c2) => {
      stone();
      for (let k = 0; k < 3; k++) {
        const bx = 1 + Math.floor(r() * 5), by = 1 + Math.floor(r() * 5);
        px(bx, by, a); px(bx + 1, by, b); px(bx, by + 1, b); px(bx + 1, by + 1, c2);
      }
    };
    const leaves = (base, light, dark, extra) => {
      for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
        const h = r();
        if (h < 0.1) continue;
        let col = base;
        if (h > 0.8) col = light; else if (h < 0.28) col = dark;
        if (extra && r() < 0.06) col = extra;
        px(x, y, col);
      }
    };
    if (id >= POOL) { Wild.paint(g, id, v, ox, oy, r, px, fill, speck, leaves); return; }
    switch (id) {
      case DIRT: dirt(); break;
      case GRASS:
        dirt();
        for (let x = 0; x < 8; x++) {
          px(x, 0, r() < 0.3 ? '#7cc24a' : '#5fa83a'); px(x, 1, r() < 0.25 ? '#5fa83a' : '#4c9430');
          if (r() < 0.55) px(x, 2, '#3f7e2a');
          if (r() < 0.2) px(x, 3, '#3f7e2a');
        }
        break;
      case SWAMPGRASS:
        fill('#4e3b2c'); speck(10, ['#5e4a36', '#3a2c20']);
        for (let x = 0; x < 8; x++) { px(x, 0, r() < 0.3 ? '#6a9a48' : '#4f7a3a'); px(x, 1, '#3a5e2a'); if (r() < 0.6) px(x, 2, '#34502a'); }
        break;
      case STONE: stone(); break;
      case TRUNK:
        fill('#6b4428');
        for (let x = 0; x < 8; x++) for (let y = 0; y < 8; y++) {
          if ((x + v) % 3 === 0 && r() < 0.85) px(x, y, '#4e2f1a');
          else if (r() < 0.12) px(x, y, '#845a36');
        }
        break;
      case BIRCH:
        fill('#e4dfd2');
        for (let y = 0; y < 8; y++) { if (r() < 0.35) { const sx = Math.floor(r() * 6); px(sx, y, '#2a2626'); px(sx + 1, y, '#2a2626'); if (r() < 0.5) px(sx + 2, y, '#4a4440'); } }
        for (let i = 0; i < 5; i++) px(Math.floor(r() * 8), Math.floor(r() * 8), '#c4bdb0');
        px(0, Math.floor(r() * 8), '#b8b2a6'); px(7, Math.floor(r() * 8), '#b8b2a6');
        break;
      case ROTWOOD:
        fill('#6e5a46');
        for (let x = 0; x < 8; x++) for (let y = 0; y < 8; y++) if ((x + v) % 3 === 1 && r() < 0.7) px(x, y, '#4f3f30');
        { const hx = 1 + Math.floor(r() * 5), hy = 1 + Math.floor(r() * 5); px(hx, hy, '#2a2018'); px(hx + 1, hy, '#2a2018'); px(hx, hy + 1, '#2a2018'); px(hx + 1, hy + 1, '#3a2a1c'); }
        speck(3, ['#a89a70', '#8a7a58']);
        break;
      case LEAVES: leaves('#3f8a2e', '#5fa83a', '#2e6a22'); break;
      case PINELEAF: leaves('#2b5e48', '#3a7a5a', '#1e4636'); break;
      case BIRCHLEAF: leaves('#8cc04a', '#a8d860', '#6a9a34'); break;
      case AUTUMNLEAF: leaves('#d8742a', '#f0a040', '#a84a1a', '#c03a2a'); break;
      case PLANK:
        fill('#a0703f');
        for (let x = 0; x < 8; x++) { px(x, 0, '#6b4428'); px(x, 4, '#6b4428'); if (r() < 0.3) px(x, 2, '#b8844c'); if (r() < 0.3) px(x, 6, '#b8844c'); }
        px((v * 3 + 1) % 8, 1, '#4a3020'); px((v * 3 + 5) % 8, 5, '#4a3020');
        break;
      case AMBER: ore('#f2d16b', '#e8902c', '#b5601a'); break;
      case IRON: ore('#e9d8c8', '#c9a48a', '#8d6a5e'); break;
      case CRYSTAL:
        fill('#3c3a4c'); speck(10, ['#4a4860', '#2c2a38']);
        for (let k = 0; k < 2; k++) { const bx = 1 + Math.floor(r() * 4), by = 1 + Math.floor(r() * 4); px(bx + 1, by, '#c8f6ff'); px(bx, by + 1, '#7fe0ff'); px(bx + 1, by + 1, '#7fe0ff'); px(bx + 2, by + 1, '#3a8cc0'); px(bx + 1, by + 2, '#3a8cc0'); px(bx + 1, by + 3, '#2a5c90'); }
        break;
      case SNOW: fill('#e8f0f8'); speck(10, ['#cfdbe8', '#ffffff', '#dbe5f0']); break;
      case MUD: fill('#4e3b2c'); speck(14, ['#5e4a36', '#3a2c20', '#4a5a30']); break;
      case DEEPROCK:
        fill('#3c3a4c'); speck(14, ['#4a4860', '#2c2a38', '#454358']);
        { let cx = Math.floor(r() * 6), cy = Math.floor(r() * 4); for (let i = 0; i < 4; i++) { px(cx, cy, '#24222e'); cx += r() < 0.5 ? 1 : -1; cy++; } }
        break;
      case BEDROCK: fill('#1e1c24'); speck(16, ['#2c2a34', '#15131a']); break;
      case PLATFORM:
        for (let x = 0; x < 8; x++) { px(x, 0, '#b8844c'); px(x, 1, '#a0703f'); px(x, 2, '#6b4428'); }
        px(1, 3, '#6b4428'); px(6, 3, '#6b4428');
        break;
      case HEARTROOT:
        [[2, 2], [3, 2], [5, 2], [6, 2], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [3, 5], [4, 5], [5, 5], [4, 6]].forEach(([a, b]) => px(a - 0.5 | 0, b, '#e23a4a'));
        px(1, 3, '#ff9ab0'); px(2, 2, '#ff9ab0');
        px(1, 7, '#6b4428'); px(3, 7, '#6b4428'); px(4, 7, '#6b4428'); px(6, 7, '#6b4428'); px(2, 6, '#6b4428');
        break;
      case BUSH:
        for (let y = 2; y < 8; y++) for (let x = 0; x < 8; x++) {
          const d = ((x - 3.5) ** 2) / 16 + ((y - 5) ** 2) / 10;
          if (d < 1) px(x, y, r() < 0.25 ? '#5fa83a' : r() < 0.3 ? '#2e6a22' : '#3f8a2e');
        }
        for (let k = 0; k < 4; k++) { const bx = 1 + Math.floor(r() * 6), by = 3 + Math.floor(r() * 4); px(bx, by, '#d33a2c'); }
        break;
      case TALLGRASS: {
        const flower = ['#f2d16b', '#f4f1e8', '#b48ae0', null][v];
        for (let k = 0; k < 6; k++) {
          const bx = Math.floor(r() * 8), hh = 2 + Math.floor(r() * 4);
          for (let y = 0; y < hh; y++) px(bx, 7 - y, y > hh - 2 ? '#7cc24a' : '#4c9430');
        }
        if (flower) { const fx = 2 + Math.floor(r() * 4); px(fx, 3, flower); px(fx - 1, 3, flower); px(fx + 1, 3, flower); px(fx, 2, flower); px(fx, 4, flower); px(fx, 3, '#e8902c'); for (let y = 5; y < 8; y++) px(fx, y, '#3f7e2a'); }
        break;
      }
      case LOOTNEST:
        px(2, 3, '#cfe8ff'); px(3, 3, '#cfe8ff'); px(3, 2, '#e8f4ff'); px(5, 3, '#f4f1e8'); px(4, 3, '#cfe8ff');
        for (let x = 0; x < 8; x++) { px(x, 4, (x + v) % 2 ? '#c9a26a' : '#8a6a3a'); px(x, 5, (x + v) % 2 ? '#8a6a3a' : '#c9a26a'); }
        for (let x = 1; x < 7; x++) px(x, 6, '#6b4a2a');
        px(0, 3, '#8a6a3a'); px(7, 3, '#8a6a3a');
        break;
      case SLEEPNEST:
        for (let x = 0; x < 8; x++) { px(x, 3, '#d9b56a'); px(x, 4, (x % 2) ? '#a07a3a' : '#d9b56a'); px(x, 5, (x % 2) ? '#d9b56a' : '#a07a3a'); }
        for (let x = 1; x < 7; x++) { px(x, 6, '#7a5a2a'); px(x, 2, '#3a2a18'); }
        px(2, 1, '#f4f1e8'); px(3, 0, '#f4f1e8'); px(1, 2, '#3a2a18'); px(6, 2, '#3a2a18');
        break;
      case GLOWSHROOM:
        for (let x = 1; x < 7; x++) px(x, 3, '#5ac8ff');
        for (let x = 2; x < 6; x++) px(x, 2, '#9ae4ff');
        px(2, 3, '#e8fbff'); px(5, 3, '#e8fbff'); px(1, 4, '#3a8cc0'); px(6, 4, '#3a8cc0');
        for (let y = 4; y < 8; y++) { px(3, y, '#e8e4d8'); px(4, y, '#c4bdb0'); }
        break;
      case TORCH:
        for (let y = 3; y < 8; y++) px(3, y, y < 5 ? '#a0703f' : '#6b4428');
        px(3, 1, '#ffe27a'); px(3, 2, '#f2a030'); px(2, 2, '#e8702a'); px(4, 2, '#e8702a'); px(3, 0, '#ffe9b0');
        break;
    }
  },

  // ---------------------------------------------------------
  //  Licht
  // ---------------------------------------------------------
  light: null, lw: 0, lh: 0, lx0: 0, ly0: 0, lCanvas: null, lG: null, lImg: null,
  computeLight(camX, camY, sky, dyn) {
    const M = 14;
    const x0 = Math.floor(camX / TS) - M, y0 = Math.floor(camY / TS) - M;
    const w = Math.ceil(VW / TS) + M * 2 + 1, h = Math.ceil(VH / TS) + M * 2 + 1;
    if (!this.light || this.lw !== w || this.lh !== h) {
      this.light = [new Float32Array(w * h), new Float32Array(w * h), new Float32Array(w * h)];
      this.lw = w; this.lh = h;
      this.lCanvas = document.createElement('canvas'); this.lCanvas.width = w; this.lCanvas.height = h;
      this.lG = this.lCanvas.getContext('2d', { willReadFrequently: true });
      this.lImg = this.lG.createImageData(w, h);
      this.opq = new Float32Array(w * h);
    }
    this.lx0 = x0; this.ly0 = y0;
    const [LR, LG, LB] = this.light, op = this.opq;
    if (!this.tOp) {
      this.tOp = new Float32Array(T.length); this.tLeaf = new Uint8Array(T.length); this.tLit = [];
      for (let q = 0; q < T.length; q++) { const t = T[q] || {}; this.tOp[q] = t.solid ? 0.19 : (t.water ? 0.11 : t.leaf ? 0.09 : 0.062); this.tLeaf[q] = t.leaf ? 1 : 0; this.tLit[q] = t.light || null; }
    }
    const TOP = this.tOp, TLF = this.tLeaf, TLI = this.tLit, tiles = this.tiles, walls = this.walls, top = this.top;
    const s0 = sky[0], s1 = sky[1], s2 = sky[2];
    for (let j = 0; j < h; j++) {
      const ty = y0 + j;
      for (let i = 0; i < w; i++) {
        const tx = x0 + i, k = j * w + i;
        let id;
        if (tx < 0 || tx >= WW || ty >= WH) id = BEDROCK; else if (ty < 0) id = AIR; else id = tiles[ty * WW + tx];
        op[k] = TOP[id];
        let r = 0, g = 0, b = 0;
        if (ty < 0) { r = s0; g = s1; b = s2; }
        else if (tx >= 0 && tx < WW && ty < top[tx] && !walls[ty * WW + tx]) { r = s0; g = s1; b = s2; if (TLF[id]) { r *= 0.8; g *= 0.85; b *= 0.8; } }
        const L = TLI[id];
        if (L) { if (L[0] > r) r = L[0]; if (L[1] > g) g = L[1]; if (L[2] > b) b = L[2]; }
        LR[k] = r; LG[k] = g; LB[k] = b;
      }
    }
    for (const L of dyn) {
      const i = Math.floor(L[0] / TS) - x0, j = Math.floor(L[1] / TS) - y0;
      if (i >= 0 && j >= 0 && i < w && j < h) { const k = j * w + i; LR[k] = Math.max(LR[k], L[2]); LG[k] = Math.max(LG[k], L[3]); LB[k] = Math.max(LB[k], L[4]); }
    }
    for (let pass = 0; pass < 2; pass++) {
      for (const A of this.light) {
        for (let j = 0; j < h; j++) {
          let row = j * w;
          for (let i = 1; i < w; i++) { const k = row + i, v = A[k - 1] - op[k]; if (v > A[k]) A[k] = v; }
          for (let i = w - 2; i >= 0; i--) { const k = row + i, v = A[k + 1] - op[k]; if (v > A[k]) A[k] = v; }
        }
        for (let i = 0; i < w; i++) {
          for (let j = 1; j < h; j++) { const k = j * w + i, v = A[k - w] - op[k]; if (v > A[k]) A[k] = v; }
          for (let j = h - 2; j >= 0; j--) { const k = j * w + i, v = A[k + w] - op[k]; if (v > A[k]) A[k] = v; }
        }
      }
    }
    // Halbschatten anheben, damit Höhlen lesbar bleiben
    if (!this.gam) { this.gam = new Uint8Array(256); for (let q = 0; q < 256; q++) this.gam[q] = Math.round(Math.pow(q / 255, 0.7) * 255); }
    const d = this.lImg.data, GM = this.gam;
    for (let k = 0, n = w * h, q = 0; k < n; k++, q += 4) {
      d[q] = GM[Math.min(255, LR[k] * 255) | 0]; d[q + 1] = GM[Math.min(255, LG[k] * 255) | 0]; d[q + 2] = GM[Math.min(255, LB[k] * 255) | 0]; d[q + 3] = 255;
    }
    this.lG.putImageData(this.lImg, 0, 0);
  },
  drawLight(camX, camY) {
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(this.lCanvas, Math.round(this.lx0 * TS - camX), Math.round(this.ly0 * TS - camY), this.lw * TS, this.lh * TS);
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
  },
  lightAt(px, py) {
    if (!this.light) return 1;
    const i = Math.floor(px / TS) - this.lx0, j = Math.floor(py / TS) - this.ly0;
    if (i < 0 || j < 0 || i >= this.lw || j >= this.lh) return 0;
    const k = j * this.lw + i;
    return Math.max(this.light[0][k], this.light[1][k], this.light[2][k]);
  },

  // ---------------------------------------------------------
  //  Kacheln zeichnen
  // ---------------------------------------------------------
  // Kacheln werden in 16x16-Chunks vorgezeichnet und nur bei Änderungen neu gebaut
  chunks: new Map(), chunkPool: [],
  resetChunks() { for (const c of this.chunks.values()) this.chunkPool.push(c); this.chunks.clear(); },
  dirtyAt(x, y) {
    const CH = 16;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const c = this.chunks.get(((y + dy) >> 4) * 4096 + ((x + dx) >> 4));
      if (c) c.dirty = true;
    }
  },
  getChunk(cx, cy) {
    const key = cy * 4096 + cx;
    let c = this.chunks.get(key);
    if (c && !c.dirty) { this.chunks.delete(key); this.chunks.set(key, c); return c; }
    if (!c) {
      if (this.chunks.size >= 200) { const k0 = this.chunks.keys().next().value; this.chunkPool.push(this.chunks.get(k0)); this.chunks.delete(k0); }
      c = this.chunkPool.pop();
      if (!c) { const [cv, g] = mkCanvas(16 * TS, 16 * TS); c = { cv, g }; }
      this.chunks.set(key, c);
    }
    this.buildChunk(c, cx, cy);
    return c;
  },
  buildChunk(c, cx, cy) {
    const g = c.g, A = this.atlas, WA = this.wallAtlas, tl = this.tiles, wl = this.walls;
    g.clearRect(0, 0, 16 * TS, 16 * TS);
    c.dirty = false; c.anim = [];
    const xa = cx * 16, ya = cy * 16;
    for (let y = ya; y < ya + 16 && y < WH; y++) for (let x = xa; x < xa + 16 && x < WW; x++) {
      const i = y * WW + x, w = wl[i];
      if (w && !T[tl[i]].solid) g.drawImage(WA, w * TS, ((hash2(x, y, 3) * 4) | 0) * TS, TS, TS, (x - xa) * TS, (y - ya) * TS, TS, TS);
    }
    // Tiefe: Höhlenwände dunkeln neben festem Gestein ab
    for (let y = ya; y < ya + 16 && y < WH - 1; y++) for (let x = Math.max(1, xa); x < xa + 16 && x < WW - 1; x++) {
      const i = y * WW + x; if (!wl[i] || T[tl[i]].solid) continue;
      const sx = (x - xa) * TS, sy = (y - ya) * TS;
      for (let k = 0; k < 3; k++) {
        g.fillStyle = `rgba(6,3,8,${0.34 - k * 0.1})`;
        if (y > 0 && T[tl[i - WW]].solid) g.fillRect(sx, sy + k, TS, 1);
        if (T[tl[i - 1]].solid) g.fillRect(sx + k, sy, 1, TS);
        if (T[tl[i + 1]].solid) g.fillRect(sx + TS - 1 - k, sy, 1, TS);
        if (k < 2 && T[tl[i + WW]].solid) g.fillRect(sx, sy + TS - 1 - k, TS, 1);
      }
    }
    for (let y = ya; y < ya + 16 && y < WH; y++) for (let x = xa; x < xa + 16 && x < WW; x++) {
      const i = y * WW + x, id = tl[i];
      if (!id) continue;
      if (id === POOL) continue; // Wasser wird über den Figuren gezeichnet
      if (id === TORCH || id === TALLGRASS || id === BUSH || id === REED || id === CAVEFERN || id === VINE) { c.anim.push(i); continue; }
      const sx = (x - xa) * TS, sy = (y - ya) * TS, v = (hash2(x, y, 1) * 4) | 0, t = T[id];
      let drawId = id;
      if ((id === GRASS || id === SWAMPGRASS || id === GLOWG) && y > 0 && T[tl[i - WW]].solid) drawId = id === SWAMPGRASS ? MUD : DIRT;
      g.drawImage(A, drawId * TS, v * TS, TS, TS, sx, sy, TS, TS);
      if (t.solid) {
        const up = y > 0 ? T[tl[i - WW]].solid : false, dn = y < WH - 1 ? T[tl[i + WW]].solid : true;
        const lf = x > 0 ? T[tl[i - 1]].solid : true, rt = x < WW - 1 ? T[tl[i + 1]].solid : true;
        if (!up) { g.fillStyle = 'rgba(255,255,255,0.13)'; g.fillRect(sx, sy, TS, 1); }
        g.fillStyle = 'rgba(10,6,4,0.38)';
        if (!dn) g.fillRect(sx, sy + TS - 1, TS, 1);
        if (!lf) g.fillRect(sx, sy, 1, TS);
        if (!rt) g.fillRect(sx + TS - 1, sy, 1, TS);
        // freie Ecken abrunden, damit Kanten nicht wie Kästchen wirken
        if (id !== PLANK && id !== BRICK && id !== LAMP) for (const [a, b, px] of [[up, lf, 0], [up, rt, 7], [dn, lf, 0], [dn, rt, 7]].map((q, k) => [q[0], q[1], [q[2], k < 2 ? 0 : 7]])) if (!a && !b) {
          g.clearRect(sx + px[0], sy + px[1], 1, 1);
          if (wl[i]) g.drawImage(WA, wl[i] * TS + px[0], px[1], 1, 1, sx + px[0], sy + px[1], 1, 1);
        }
      }
    }
  },
  drawTiles(camX, camY, frame) {
    const cx = Math.round(camX), cy = Math.round(camY);
    const x0 = Math.max(0, Math.floor(cx / TS)), y0 = Math.max(0, Math.floor(cy / TS));
    const x1 = Math.min(WW - 1, Math.floor((cx + VW) / TS)), y1 = Math.min(WH - 1, Math.floor((cy + VH) / TS));
    const A = this.atlas, tl = this.tiles;
    let built = 0;
    for (let ky = y0 >> 4; ky <= y1 >> 4; ky++) for (let kx = x0 >> 4; kx <= x1 >> 4; kx++) {
      const key = ky * 4096 + kx;
      let c = this.chunks.get(key);
      // höchstens 6 Chunks pro Bild neu bauen, Rest im nächsten Bild (verhindert Ruckler)
      if (!c || c.dirty) { if (built >= 6 && c) { /* alter Stand */ } else { c = this.getChunk(kx, ky); built++; } }
      else { this.chunks.delete(key); this.chunks.set(key, c); }
      if (!c) continue;
      ctx.drawImage(c.cv, kx * 16 * TS - cx, ky * 16 * TS - cy);
      for (const i of c.anim) {
        const x = i % WW, y = (i / WW) | 0;
        if (x < x0 || x > x1 || y < y0 || y > y1) continue;
        const id = tl[i], sx = x * TS - cx, sy = y * TS - cy;
        if (id === TORCH) { this.drawTorch(sx, sy, frame, x); continue; }
        const v = (hash2(x, y, 1) * 4) | 0;
        if (id === VINE) { let k = y; while (k > y - 9 && k > 0 && tl[(k - 1) * WW + x] === VINE) k--; const s = Math.round(Math.sin(frame * 0.022 + x * 0.9 + (y - k) * 0.35) * Math.min(1.6, (y - k) * 0.4)); ctx.drawImage(A, id * TS, v * TS, TS, TS, sx + s, sy, TS, TS); continue; }
        if (id !== TALLGRASS && id !== BUSH && id !== REED && id !== CAVEFERN) continue;
        const sway = Math.sin(frame * 0.03 + x * 0.7) > 0.6 ? 1 : 0;
        ctx.drawImage(A, id * TS, v * TS, TS, TS - 3, sx + sway, sy, TS, TS - 3);
        ctx.drawImage(A, id * TS, v * TS + TS - 3, TS, 3, sx, sy + TS - 3, TS, 3);
      }
    }
    // Vorausbauen: einen Chunk im Ring um die Sicht pro Bild, damit beim Laufen nichts ruckelt
    if (built < 2) {
      const kx0 = (x0 >> 4) - 1, kx1 = (x1 >> 4) + 1, ky0 = (y0 >> 4) - 1, ky1 = (y1 >> 4) + 1;
      outer: for (let ky = ky0; ky <= ky1; ky++) for (let kx = kx0; kx <= kx1; kx++) {
        if (kx < 0 || ky < 0 || kx * 16 >= WW || ky * 16 >= WH) continue;
        if (ky > ky0 && ky < ky1 && kx > kx0 && kx < kx1) continue;
        const c = this.chunks.get(ky * 4096 + kx);
        if (!c || c.dirty) { this.getChunk(kx, ky); break outer; }
      }
    }
    // Risse
    for (const [i, d] of this.dmg) {
      const x = i % WW, y = (i / WW) | 0;
      if (x < x0 || x > x1 || y < y0 || y > y1) continue;
      const hard = T[tl[i]].hard;
      const st = Math.min(3, Math.floor(d / hard * 4));
      const sx = x * TS - cx, sy = y * TS - cy;
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      if (st >= 1) { ctx.fillRect(sx + 3, sy + 2, 1, 3); ctx.fillRect(sx + 4, sy + 4, 2, 1); }
      if (st >= 2) { ctx.fillRect(sx + 1, sy + 5, 3, 1); ctx.fillRect(sx + 5, sy + 1, 1, 3); ctx.fillRect(sx + 6, sy + 5, 1, 2); }
      if (st >= 3) { ctx.fillRect(sx + 1, sy + 1, 2, 1); ctx.fillRect(sx + 2, sy + 6, 1, 2); ctx.fillRect(sx + 6, sy + 3, 2, 1); }
    }
  },
  drawTorch(sx, sy, frame, x) {
    ctx.fillStyle = '#6b4428'; ctx.fillRect(sx + 3, sy + 4, 2, 4);
    ctx.fillStyle = '#a0703f'; ctx.fillRect(sx + 3, sy + 4, 1, 4);
    const f = ((frame >> 3) + x) % 3;
    ctx.fillStyle = '#e8702a'; ctx.fillRect(sx + 2, sy + 2, 4, 2);
    ctx.fillStyle = '#f2a030'; ctx.fillRect(sx + 3, sy + 1 - (f === 1 ? 1 : 0), 2, 3);
    ctx.fillStyle = '#ffe9b0'; ctx.fillRect(sx + 3 + (f === 2 ? 1 : 0), sy + 2, 1, 1);
  },

  // ---------------------------------------------------------
  //  Karte / Erkundung
  // ---------------------------------------------------------
  initMap() {
    [this.mapCanvas, this.mapG] = mkCanvas(WW, WH);
    this.mapImg = this.mapG.createImageData(WW, WH); this.mapFull = true; this.mapVer = (this.mapVer || 0) + 1;
    this.mapDirty = [WW, WH, 0, 0];
    this.mapRGB = T.map(t => t && t.map ? hex2rgb(t.map) : null);
    for (let y = 0; y < WH; y++) for (let x = 0; x < WW; x++) if (this.explored[y * WW + x]) this.mapPx(x, y);
  },
  mapPx(x, y) {
    const i = y * WW + x, d = this.mapImg.data, k = i * 4;
    const id = this.tiles[i];
    let c = this.mapRGB[id];
    if (!c) {
      const w = this.walls[i];
      if (w) c = w === 1 ? [54, 34, 22] : w === 2 ? [44, 44, 50] : w === 4 ? [96, 64, 36] : w === 5 ? [36, 54, 34] : w === 6 ? [36, 60, 84] : w === 7 ? [70, 62, 56] : [32, 30, 40];
      else c = y < this.top[x] ? [134, 184, 224] : [40, 34, 30];
    }
    const f = y > this.surf[x] ? 0.9 - Math.min(0.25, (y - this.surf[x]) / 900) : 1;
    d[k] = c[0] * f; d[k + 1] = c[1] * f; d[k + 2] = c[2] * f; d[k + 3] = 255;
    const md = this.mapDirty;
    if (x < md[0]) md[0] = x; if (y < md[1]) md[1] = y; if (x > md[2]) md[2] = x; if (y > md[3]) md[3] = y;
  },
  explore(tx, ty, r) {
    for (let y = Math.max(0, ty - r); y <= Math.min(WH - 1, ty + r); y++) for (let x = Math.max(0, tx - r); x <= Math.min(WW - 1, tx + r); x++) {
      const i = y * WW + x;
      if (!this.explored[i] && (x - tx) ** 2 + (y - ty) ** 2 <= r * r) { this.explored[i] = 1; this.mapPx(x, y); }
    }
    // alles oberhalb der Oberfläche sieht man ohnehin
    for (let x = Math.max(0, tx - r * 2); x <= Math.min(WW - 1, tx + r * 2); x++) {
      for (let y = Math.max(0, ty - 40); y < Math.min(this.surf[x] + 2, WH); y++) {
        const i = y * WW + x; if (!this.explored[i]) { this.explored[i] = 1; this.mapPx(x, y); }
      }
    }
  },
  flushMap() {
    const md = this.mapDirty;
    if (md[2] < md[0]) return;
    this.mapVer = (this.mapVer || 0) + 1; this.mapFull = true;
    this.mapDirty = [WW, WH, 0, 0];
  },

  // ---------------------------------------------------------
  //  Speichern (Lauflängenkodierung)
  // ---------------------------------------------------------
  rle(arr) {
    const out = []; let i = 0;
    while (i < arr.length) {
      const v = arr[i]; let n = 1;
      while (i + n < arr.length && arr[i + n] === v && n < 50000) n++;
      out.push(String.fromCharCode(v + 48, n + 256));
      i += n;
    }
    return out.join('');
  },
  unrle(s, arr) {
    let p = 0;
    for (let i = 0; i < s.length; i += 2) {
      const v = s.charCodeAt(i) - 48, n = s.charCodeAt(i + 1) - 256;
      arr.fill(v, p, p + n); p += n;
    }
  },
  serialize() {
    return { seed: this.seed, tiles: this.rle(this.tiles), walls: this.rle(this.walls), exp: this.rle(this.explored), sites: this.sites || [], biome: Array.from(this.biome).join(','), surf: Array.from(this.surf).join(',') };
  },
  deserialize(o) {
    this.seed = o.seed; this.sites = o.sites || []; this.lakes = [];
    this.tiles = new Uint8Array(WW * WH); this.walls = new Uint8Array(WW * WH); this.explored = new Uint8Array(WW * WH);
    this.unrle(o.tiles, this.tiles); this.unrle(o.walls, this.walls); this.unrle(o.exp, this.explored);
    this.biome = Uint8Array.from(o.biome.split(',').map(Number));
    this.surf = Int16Array.from(o.surf.split(',').map(Number));
    this.top = new Int16Array(WW);
    for (let x = 0; x < WW; x++) this.updateTop(x);
    this.dmg.clear();
    this.initMap();
  },
};

const hexA = (h, a) => { const c = hex2rgb(h); return `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`; };
// ============================================================
//  Himmel, Tageszeit, Hintergrund-Parallaxe
// ============================================================
const Sky = {
  KEYS: [
    [0.00, '#0b1026', '#1d2b4a', [0.22, 0.26, 0.42]],
    [0.20, '#0f1736', '#2a3058', [0.24, 0.26, 0.44]],
    [0.25, '#3a4f96', '#e89a7a', [0.7, 0.55, 0.5]],
    [0.31, '#4f9ee8', '#bfe3f5', [1, 0.97, 0.92]],
    [0.67, '#4f9ee8', '#bfe3f5', [1, 1, 0.97]],
    [0.73, '#3e5aa0', '#f08a5a', [0.95, 0.66, 0.5]],
    [0.79, '#1a2150', '#5a3a60', [0.34, 0.28, 0.44]],
    [0.86, '#0b1026', '#1d2b4a', [0.22, 0.26, 0.42]],
    [1.00, '#0b1026', '#1d2b4a', [0.22, 0.26, 0.42]],
  ],
  at(t) {
    const K = this.KEYS;
    let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++;
    const a = K[i], b = K[i + 1], f = clamp((t - a[0]) / (b[0] - a[0]), 0, 1);
    return { top: mixHex(a[1], b[1], f), bot: mixHex(a[2], b[2], f), light: [lerp(a[3][0], b[3][0], f), lerp(a[3][1], b[3][1], f), lerp(a[3][2], b[3][2], f)] };
  },
  isNight(t) { return t < 0.22 || t > 0.79; },
  layers: null, tintKey: '', tinted: [], stars: [], clouds: [], bio: null, bioV: 0,
  // Farben der fernen Hügel und Wälder je Gebiet, weich überblendet
  BCOL: { 1: ['#6a84aa', '#5a8048', '#34502a'], 2: ['#8a6f8a', '#8a5a34', '#4a2c1c'], 3: ['#8aa4c8', '#5a7c8c', '#2c4a58'], 4: ['#5a6a70', '#42543c', '#26301e'], 6: ['#c0a080', '#b08a50', '#7a5a30'], 7: ['#8a7aaa', '#a87090', '#54344a'], 8: ['#3a5a8a', '#1f6a70', '#123a44'] },
  tickBio(b) {
    const t = this.BCOL[b] || this.layers.map(L => L[3]); if (!this.bio) this.bio = t.slice();
    if (this.bio.every((c, i) => c === t[i])) return;
    this.bio = this.bio.map((c, i) => { const n = mixHex(c, t[i], 0.12); return n === c ? t[i] : n; }); this.bioV++;
  },
  init() {
    const LW = 640;
    const mk = (h, fn) => { const [c, g] = mkCanvas(LW, h); g.fillStyle = '#fff'; fn(g, h); return c; };
    const R = mulberry32(4242);
    // Graustufen: beim Einfärben bleiben Licht und Schatten erhalten
    const G2 = v => { v = Math.round(clamp(v, 0, 1) * 255); return 'rgb(' + v + ',' + v + ',' + v + ')'; };
    const TAU = Math.PI * 2;
    const far = mk(150, (g, h) => {
      const top = x => { const p = ((x % LW) + LW) % LW / LW * TAU; return h - 52 - (Math.sin(p * 2) * 18 + Math.sin(p * 5 + 1) * 12 + Math.abs(Math.sin(p * 3.5 + 2)) * 40 + Math.sin(p * 23) * 2.2 + Math.sin(p * 41 + 1) * 1.3); };
      for (let x = 0; x < LW; x++) {
        const t = top(x), sl = top(x + 3) - top(x - 3), lit = clamp(0.86 - sl * 0.028, 0.7, 0.97);
        for (let y = Math.round(t); y < h; y++) {
          const d = y - t, n = hash2(x >> 1, y >> 2, 31), rib = Math.sin(x * 0.35 + d * 0.22 + Math.sin(x * 0.07) * 3) > 0.55 ? -0.05 : 0;
          const cap = t < h - 84 && d < 7 + Math.sin(x * 0.9) * 3 + n * 3;
          g.fillStyle = G2(cap ? 1 : lit + rib + (n - 0.5) * 0.035 - Math.min(0.08, d * 0.0012)); g.fillRect(x, y, 1, 1);
        }
      }
    });
    const crown = (g, cx, cy, rr, sq) => { for (let dy = -rr; dy <= rr; dy++) { const w = Math.round(Math.sqrt(Math.max(0, rr * rr - dy * dy)) * (sq || 1)); for (let dx = -w; dx < w; dx++) { const l = 0.8 - (dx * 0.5 + dy) / rr * 0.16 + (hash2(Math.round(cx + dx) >> 1, Math.round(cy + dy) >> 1, 8) - 0.5) * 0.16; g.fillStyle = G2(l); g.fillRect(((Math.round(cx + dx) % LW) + LW) % LW, Math.round(cy + dy), 1, 1); } } };
    const pine = (g, tx, base, th) => { for (let y = 0; y < th; y++) { const w = Math.floor((y % 7) / 1.7 + y / 3.6); for (let dx = -w; dx <= w; dx++) { g.fillStyle = G2(0.8 - dx / (w + 1) * 0.14 - (y % 7 === 6 ? 0.12 : 0)); g.fillRect((tx + dx + LW) % LW, Math.round(base - th + y), 1, 1); } } };
    const mid = mk(120, (g, h) => {
      const base = x => { const p = x / LW * TAU; return h - 36 - (Math.sin(p * 3) * 9 + Math.sin(p * 7 + 2) * 5); };
      for (let k = 0; k < 120; k++) { const tx = Math.floor(R() * LW); if (R() < 0.55) pine(g, tx, base(tx) + 3, 13 + R() * 15); else { const rr = 4 + R() * 5, y = base(tx) - rr - 3; g.fillStyle = G2(0.6); g.fillRect(tx, Math.round(y), 2, rr + 8); crown(g, tx, y, rr); } }
      for (let x = 0; x < LW; x++) for (let y = Math.round(base(x)); y < h; y++) { g.fillStyle = G2(0.9 - Math.min(0.2, (y - base(x)) * 0.007) + (hash2(x >> 1, y >> 1, 4) - 0.5) * 0.05); g.fillRect(x, y, 1, 1); }
    });
    const near = mk(130, (g, h) => {
      const base = x => { const p = x / LW * TAU; return h - 24 - (Math.sin(p * 2 + 1) * 6 + Math.sin(p * 9) * 2); };
      for (let k = 0; k < 24; k++) {
        const tx = Math.floor(R() * LW), th = 34 + R() * 40, by = base(tx) + 3;
        if (R() < 0.3) { pine(g, tx, by, th + 8); continue; }
        for (let y = 0; y < th; y++) for (let i = 0; i < 4; i++) { g.fillStyle = G2(0.62 - i * 0.06); g.fillRect((tx + i) % LW, Math.round(by - th + y), 1, 1); }
        const rr = 9 + R() * 8; for (let q = 0; q < 4; q++) crown(g, tx + (q - 1.5) * rr * 0.65, by - th + (q % 2 ? -rr * 0.35 : rr * 0.2), rr * 0.8, 1.15);
      }
      for (let x = 0; x < LW; x++) { const b0 = base(x), tuft = hash2(x, 3, 5) < 0.3 ? 3 : hash2(x, 3, 6) < 0.4 ? 1 : 0; for (let y = Math.round(b0) - tuft; y < h; y++) { g.fillStyle = G2(0.92 - Math.min(0.3, (y - b0) * 0.012) + (hash2(x >> 1, y >> 1, 9) - 0.5) * 0.06); g.fillRect(x, y, 1, 1); } }
    });
    this.layers = [[far, 0.08, 0.5, '#5a6f9a', 0.55], [mid, 0.2, 0.58, '#38604a', 0.62], [near, 0.38, 0.66, '#20402c', 0.8]];
    for (let i = 0; i < 140; i++) this.stars.push([R(), R() * 0.7, R() < 0.15 ? 2 : 1, R() * 6]);
    // Wolken: Ballen mit hellem Rücken und schattiger Unterseite
    for (let i = 0; i < 13; i++) {
      const w = 46 + Math.floor(R() * 90), hh = Math.round(w * (0.26 + R() * 0.1)), [c, g] = mkCanvas(w, hh), n = 6 + Math.round(w / 12), bl = [];
      for (let q = 0; q < n; q++) { const u = (q + 0.5) / n, rr = (0.22 + Math.sin(u * Math.PI) * 0.36 * (0.65 + R() * 0.5)) * hh; bl.push([rr + u * (w - rr * 2), hh - rr * 0.75 - R() * hh * 0.16, rr]); }
      for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) {
        let e = -9; for (const q of bl) { const z = 1 - Math.hypot(x - q[0], (y - q[1]) * 1.05) / q[2]; if (z > e) e = z; }
        if (e < 0 || (e < 0.1 && (x + y) % 2)) continue;
        const l = 1 - y / hh + (hash2(x >> 1, y >> 1, i) - 0.5) * 0.14; g.fillStyle = l > 0.55 ? '#ffffff' : l > 0.3 ? '#eaf1fa' : l > 0.14 ? '#cfdcee' : '#b2c4de'; g.fillRect(x, y, 1, 1);
      }
      this.clouds.push([c, R() * 2400, 4 + R() * 105, 0.02 + (i % 3) * 0.02 + R() * 0.02]);
    }
  },
  draw(camX, camY, t, frame, surfRef) {
    const s = this.at(t);
    const gr = ctx.createLinearGradient(0, 0, 0, VH);
    gr.addColorStop(0, s.top); gr.addColorStop(1, s.bot);
    ctx.fillStyle = gr; ctx.fillRect(0, 0, VW, VH);
    // Sterne
    const night = clamp(Sky.isNight(t) ? 1 : (t < 0.3 ? (0.3 - t) / 0.08 : t > 0.71 ? (t - 0.71) / 0.08 : 0), 0, 1);
    if (night > 0) {
      for (const st of this.stars) {
        const a = night * (0.5 + 0.5 * Math.sin(frame * 0.03 + st[3]));
        ctx.fillStyle = `rgba(255,250,230,${a.toFixed(2)})`;
        ctx.fillRect(Math.round(((st[0] * VW * 1.5 - camX * 0.01) % VW + VW) % VW), Math.round(st[1] * VH), st[2], st[2]);
      }
    }
    // Sonne & Mond
    const horizonY = VH * 0.62 + (surfRef * TS - (camY + VH / 2)) * 0.08;
    const body = (p, r, col, halo, moon) => {
      const x = lerp(-20, VW + 20, p), y = horizonY - Math.sin(p * Math.PI) * VH * 0.5;
      ctx.fillStyle = halo;
      for (let dy = -r - 4; dy <= r + 4; dy++) { const w = Math.round(Math.sqrt(Math.max(0, (r + 4) ** 2 - dy * dy))); ctx.fillRect(Math.round(x - w), Math.round(y + dy), w * 2, 1); }
      ctx.fillStyle = col;
      for (let dy = -r; dy <= r; dy++) { const w = Math.round(Math.sqrt(r * r - dy * dy)); ctx.fillRect(Math.round(x - w), Math.round(y + dy), w * 2, 1); }
      if (moon) { ctx.fillStyle = '#c4cadc'; ctx.fillRect(Math.round(x - 3), Math.round(y - 2), 2, 2); ctx.fillRect(Math.round(x + 2), Math.round(y + 1), 3, 2); ctx.fillRect(Math.round(x - 1), Math.round(y + 3), 2, 1); }
    };
    if (t > 0.22 && t < 0.8) body((t - 0.22) / 0.58, 9, '#ffe9a0', 'rgba(255,220,140,0.25)');
    else { const p = ((t + 0.2) % 1) / 0.42; if (p >= 0 && p <= 1) body(p, 7, '#e8ecf8', 'rgba(200,210,255,0.15)', true); }
    // Lichthof um Sonne und Mond
    { const day = t > 0.22 && t < 0.8, p = day ? (t - 0.22) / 0.58 : ((t + 0.2) % 1) / 0.42; if (p >= 0 && p <= 1) { const x = lerp(-20, VW + 20, p), y = horizonY - Math.sin(p * Math.PI) * VH * 0.5, r = day ? 150 : 70; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingEnabled = true; ctx.globalAlpha = day ? 0.55 : 0.35; ctx.drawImage(Wild.glow(day ? (Math.abs(t - 0.5) > 0.2 ? '255,150,80' : '255,225,150') : '150,170,230'), x - r, y - r, r * 2, r * 2); ctx.restore(); ctx.imageSmoothingEnabled = false; } }
    // Wolken
    for (const c of this.clouds) {
      const cw = 2400;
      let x = ((c[1] + frame * c[3] - camX * 0.06) % cw + cw) % cw - 200;
      if (x > VW) continue;
      ctx.globalAlpha = 0.85 - night * 0.6;
      ctx.drawImage(c[0], Math.round(x), Math.round(c[2] + (surfRef * TS - camY) * 0.05 - 40));
      ctx.globalAlpha = 1;
    }
    // Parallax-Schichten (eingefärbt nach Tageszeit)
    const key = Math.round(t * 300) + '|' + this.bioV;
    if (key !== this.tintKey) {
      this.tintKey = key;
      const lum = (s.light[0] + s.light[1] + s.light[2]) / 3;
      this.tinted = this.layers.map((L, i) => {
        const col = mixHex(shade(this.bio ? this.bio[i] : L[3], 0.35 + lum * 0.65), s.bot, 1 - L[4]);
        const [c, g] = mkCanvas(L[0].width, L[0].height); g.drawImage(L[0], 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = mixHex(col, '#ffffff', 0.12); g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'destination-in'; g.drawImage(L[0], 0, 0);
        return [c, shade(col, 0.78)];
      });
    }
    this.layers.forEach((L, i) => {
      const img = this.tinted[i][0], col = this.tinted[i][1];
      const base = VH * L[2] + (surfRef * TS - (camY + VH / 2)) * L[1] * 1.6;
      const y = Math.round(base - img.height + 40);
      let x = -(((camX * L[1]) % img.width) + img.width) % img.width;
      for (; x < VW; x += img.width) ctx.drawImage(img, Math.round(x), y);
      if (y + img.height < VH) { ctx.fillStyle = col; ctx.fillRect(0, y + img.height, VW, VH - y - img.height); }
      // Dunst zwischen den Schichten gibt Tiefe
      const fg = ctx.createLinearGradient(0, y + 20, 0, y + img.height); fg.addColorStop(0, hexA(s.bot, 0)); fg.addColorStop(1, hexA(s.bot, [0.45, 0.34, 0.2][i])); ctx.fillStyle = fg; ctx.fillRect(0, y + 20, VW, VH - y - 20);
    });
  },
};
