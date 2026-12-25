'use strict';
// ============================================================
//  PECKVENTURE 2D – Neue Gebiete, Wasser, Bauwerke, Tiere,
//  Prüfungen, Rolle und Sturzflug (3.0). Nur für die 2D-Version.
// ============================================================
const POOL = 28, SANDT = 29, CHERRYL = 30, GLOWL = 31, GLOWG = 32, CHERRYT = 33, GLOWT = 34, CACT = 35, VINE = 36, MOSS = 37,
  SHRINEB = 38, SHRINED = 39, BRICK = 40, REED = 41, STAL = 42, LAMP = 43, CAVEFERN = 44, SHARD = 45, NTILES = 46;
defT(POOL, { n: 'Wasser', hard: 9999, tier: 99, map: '#3a78c0', water: true });
defT(SANDT, { n: 'Sand', solid: true, hard: 1.5, drop: 'sand', map: '#d8c088' });
defT(CHERRYL, { n: 'Kirschblüten', hard: 0.6, drop: 'laub', map: '#f0a0c0', leaf: true });
defT(GLOWL, { n: 'Leuchtlaub', hard: 0.6, drop: 'laub', map: '#3ac8b8', leaf: true, light: [0.12, 0.34, 0.36] });
defT(GLOWG, { n: 'Leuchtmoos', solid: true, hard: 2, drop: 'erde', map: '#1f7a6a' });
defT(CHERRYT, { n: 'Kirschbaum', climb: true, hard: 3, drop: 'holz', map: '#6a3a3a', wood: true });
defT(GLOWT, { n: 'Leuchtstamm', climb: true, hard: 3.4, drop: 'holz', map: '#3a4a6a', wood: true });
defT(CACT, { n: 'Kaktus', solid: true, hard: 1.5, drop: 'kaktusfeige', map: '#4a8a3a' });
defT(VINE, { n: 'Ranke', climb: true, hard: 0.4, drop: 'laub', map: '#4a8a3a', hang: true });
defT(MOSS, { n: 'Moosfels', solid: true, hard: 5, drop: 'moosfels', map: '#5a7450' });
defT(SHRINEB, { n: 'Trommelstein', solid: true, hard: 9999, tier: 99, map: '#ffb04a', light: [0.9, 0.55, 0.2] });
defT(SHRINED, { n: 'Stiller Trommelstein', solid: true, hard: 6, drop: 'stein', map: '#7a7068' });
defT(BRICK, { n: 'Alter Ziegel', solid: true, hard: 5, drop: 'ziegel', map: '#847c74' });
defT(REED, { n: 'Schilf', hard: 0.1, map: null, deco: true });
defT(STAL, { n: 'Tropfstein', hard: 1, drop: 'stein', map: '#6d6f78', hang: true });
defT(LAMP, { n: 'Laterne', solid: true, hard: 2, drop: 'laterne', map: '#ffd27a', light: [1.05, 0.8, 0.46] });
defT(CAVEFERN, { n: 'Höhlenfarn', hard: 0.1, map: null, deco: true });
defT(SHARD, { n: 'Kristallspitzen', hard: 3, tier: 1, drop: 'kristall', map: '#9ae4ff', light: [0.2, 0.42, 0.6], deco: true });
Object.assign(IT, {
  sand: { id: 'sand', n: 'Sand', tile: SANDT }, moosfels: { id: 'moosfels', n: 'Moosfels', tile: MOSS }, ziegel: { id: 'ziegel', n: 'Ziegel', tile: BRICK },
  laterne: { id: 'laterne', n: 'Laterne', tile: LAMP, d: 'Helles, warmes Licht.' },
  kaktusfeige: { id: 'kaktusfeige', n: 'Kaktusfeige', heal: 22, d: 'Süß und saftig. Heilt 22 Leben.' },
  fisch: { id: 'fisch', n: 'Fisch', heal: 30, d: 'Mit der Zunge geangelt. Heilt 30 Leben.' },
});
Object.assign(ICON_MAPS, {
  kaktusfeige: ['..R.R...', '..GRG...', '.GRRRG..', '.RRMRR..', '.RRRMR..', '.RMRRR..', '..RRR...', '........'],
  fisch: ['........', '...SS...', '.SSSSS.s', 'SeSSSSSs', 'SSWWSSSs', '.WWWWS.s', '...ss...', '........'],
});
RECIPES.push({ o: 'laterne', n: 2, i: { harz: 2, stein: 2, fackel: 1 } }, { o: 'ziegel', n: 4, i: { stein: 4 } });

// ---------- Neue Gegner ----------
ENEMY_MAPS.scorpion = [[
  '.RT.........', '.T.T........', '...T........', '..TT..TTTT..', '..TTTTTtTTT.', '...TtTTTtTKT', '....TTTTTT.t', '...t.t.t.t..'], [
  '.RT.........', '.T.T........', '...T........', '..TT..TTTT.T', '..TTTTTtTTTt', '...TtTTTtTK.', '....TTTTTT..', '....t.t.t.t.']];
ENEMY_MAPS.moth = [[
  'C.......C..', 'CCC...CCC..', '.CWCKKCWC..', '..CCKKKKE..', '...KKKK....', '...........'], [
  '...........', '...........', '...KKKKE...', '..CCKKCC...', '.CWCKKCWC..', 'CCC....CCC.']];
ENEMY_MAPS.toad = [[
  '........GG..', '....GGGGYeG.', '..GGgGGgGGGG', '.GGGGgGGNNNN', 'gGGgGGGNNNN.', 'gggGGGNNNNg.', '.gg.gg..gg..'], [
  '........GG..', '....GGGGYeG.', '..GGgGGgGGGG', '.GGGGgGGGGGG', 'gGGgGGGNNNN.', 'gggGGGNNNNg.', 'gg..gg...gg.']];
ENEMY_PAL.scorpion = Object.assign({}, PAL, { T: '#b07a34', t: '#6a4318', R: '#ff5a3a', K: '#1c1a22' });
ENEMY_PAL.moth = Object.assign({}, PAL, { C: '#4fd8c8', W: '#d8fff4', K: '#c8e0d8', E: '#1f4a50' });
ENEMY_PAL.toad = Object.assign({}, PAL, { G: '#6a7a3a', g: '#4a5628', N: '#b8b878', Y: '#ffc040' });

const SITE_N = { riese: 'Nestriese', ruine: 'Alte Ruine', pyramide: 'Versunkene Pyramide', turm: 'Verlassener Turm' };
const DAYTRACK2 = { 3: 'snow', 4: 'moor', 6: 'dunes', 7: 'cherry', 8: 'glow' };

const Wild = {
  crit: [], flow: new Set(), trial: null, hitStop: 0, glowC: {}, vig: null, spr: null, trk: '', trkT: 0, bioT: 0, birds: [],

  // ---------------------------------------------------------
  //  Kachelbilder
  // ---------------------------------------------------------
  paint(g, id, v, ox, oy, r, px, fill, speck, leaves) {
    switch (id) {
      case POOL: fill('rgba(58,120,192,0.5)'); break;
      case SANDT: fill('#d8c088'); speck(12, ['#e6d29c', '#c8ae74', '#cdb57c']); if (r() < 0.4) px(Math.floor(r() * 8), Math.floor(r() * 8), '#a88e5c'); break;
      case CHERRYL: leaves('#f0a0c0', '#ffd0e0', '#c86a94', '#fff0f6'); break;
      case GLOWL: leaves('#2fb8a8', '#8ff8e0', '#146a70', '#d0fff0'); break;
      case GLOWG:
        fill('#4a3a4a'); speck(10, ['#584658', '#3a2c3c']);
        for (let x = 0; x < 8; x++) { px(x, 0, r() < 0.35 ? '#7af0d8' : '#2a9a88'); px(x, 1, '#1f7a6a'); if (r() < 0.6) px(x, 2, '#175a52'); if (r() < 0.15) px(x, 3, '#4fd8c8'); }
        break;
      case CHERRYT: fill('#5e3434'); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { if ((y + v) % 3 === 0 && r() < 0.6) px(x, y, '#7e4a46'); else if (r() < 0.15) px(x, y, '#3e2022'); } break;
      case GLOWT: fill('#34425e'); for (let x = 0; x < 8; x++) for (let y = 0; y < 8; y++) { if ((x + v) % 3 === 0 && r() < 0.8) px(x, y, '#222c44'); else if (r() < 0.1) px(x, y, '#4a5c80'); } if (r() < 0.6) { const a = Math.floor(r() * 7); px(a, 2, '#6af0e0'); px(a, 3, '#3ab8b0'); px(a + 1, 4, '#3ab8b0'); } break;
      case CACT: for (let y = 0; y < 8; y++) for (let x = 1; x < 7; x++) px(x, y, x === 1 || x === 6 ? '#2e6a2a' : (x + v) % 2 ? '#4a8a3a' : '#5fa04a'); for (let i = 0; i < 4; i++) px(1 + Math.floor(r() * 6), Math.floor(r() * 8), '#e8f0c8'); break;
      case VINE: { let x = 3 + v % 2; for (let y = 0; y < 8; y++) { px(x, y, y % 3 ? '#4c9430' : '#3f7e2a'); if (y % 3 === 1) px(x + (r() < 0.5 ? 1 : -1), y, '#7cc24a'); if (r() < 0.2) x = clamp(x + (r() < 0.5 ? 1 : -1), 2, 5); } if (v === 2) px(x, 5, '#f2d16b'); break; }
      case MOSS: fill('#62685f'); speck(12, ['#70766c', '#52584f']); for (let i = 0; i < 16; i++) px(Math.floor(r() * 8), Math.floor(r() * r() * 8), r() < 0.4 ? '#7aa84a' : '#4f7a3a'); break;
      case BRICK: case SHRINEB: case SHRINED:
        fill('#847c74'); speck(10, ['#928a80', '#756d66']);
        for (let x = 0; x < 8; x++) { px(x, 3, '#544c48'); px(x, 7, '#544c48'); } for (let y = 0; y < 3; y++) px((v * 2 + 2) % 8, y, '#544c48'); for (let y = 4; y < 7; y++) px((v * 2 + 6) % 8, y, '#544c48');
        if (id === BRICK && r() < 0.4) speck(4, ['#5f8a3a', '#4f7a3a']);
        if (id !== BRICK) { const c = id === SHRINEB ? '#ffb04a' : '#5a5450', d = id === SHRINEB ? '#fff0b0' : '#6a645e'; [[3, 1], [4, 1], [2, 2], [5, 2], [1, 3], [6, 3], [1, 4], [6, 4], [2, 5], [5, 5], [3, 6], [4, 6]].forEach(p => px(p[0], p[1], c)); px(3, 3, d); px(4, 3, d); px(3, 4, d); px(4, 4, d); }
        break;
      case REED: for (let k = 0; k < 4; k++) { const x = 1 + k * 2 - (v & 1), h = 4 + Math.floor(r() * 4); for (let y = 0; y < h; y++) px(x, 7 - y, y > h - 3 && k % 2 ? '#7a4a2a' : '#6a8a3a'); } break;
      case STAL: for (let y = 0; y < 7 - v; y++) { const w = Math.max(1, Math.round(3 - y * 0.45)); for (let x = 0; x < w; x++) px(3 - (w >> 1) + x, y, x === 0 ? '#8a8d96' : '#5f616a'); } if (v > 1) for (let y = 0; y < 3; y++) px(6, y, '#6d6f78'); break;
      case LAMP: fill('#3a2a1c'); for (let y = 1; y < 7; y++) for (let x = 1; x < 7; x++) px(x, y, (x === 1 || x === 6 || y === 1 || y === 6) ? '#f2a030' : r() < 0.4 ? '#fff6cc' : '#ffe27a'); break;
      case CAVEFERN: for (let k = 0; k < 5; k++) { const a = -1 + k * 0.5, h = 5 - Math.abs(k - 2); for (let y = 0; y < h; y++) px(clamp(Math.round(3.5 + a * y), 0, 7), 7 - y, y === h - 1 ? '#8ae0a0' : '#2f8a5a'); } break;
      case SHARD: [[1, 4], [3, 7], [5, 5], [6, 3]].forEach(([x, h], i) => { h = Math.max(2, h - ((v + i) % 3)); for (let y = 0; y < h; y++) { px(x, 7 - y, y === h - 1 ? '#f0fdff' : '#9ae4ff'); if (y < h - 1) px(x + 1, 7 - y, '#3a8cc0'); } }); break;
    }
  },

  // ---------------------------------------------------------
  //  Weltbau: Seen, Höhlengebiete, Bauwerke
  // ---------------------------------------------------------
  lakes(w, R, ri, S, G) {
    const mid = WW >> 1; 
    for (let k = 0; k < 60; k++) {
      const wd = ri(16, 44), x0 = ri(30, WW - 80), x1 = x0 + wd;
      if (x1 > mid - 40 && x0 < mid + 40 || w.lakes.some(l => x0 < l[1] + 14 && x1 > l[0] - 14) || w.lakes.length >= 13) continue;
      if (w.biome[(x0 + x1) >> 1] === 6) continue;
      const lvl = Math.max(w.surf[x0], w.surf[x1]) + 1; let hi = 1e9; for (let x = x0; x <= x1; x++) hi = Math.min(hi, w.surf[x]);
      if (lvl - hi > 9) continue;
      const dp = ri(5, 13);
      for (let x = x0; x <= x1; x++) {
        const d = Math.round(Math.pow(Math.sin((x - x0) / wd * Math.PI), 0.7) * dp + (vnoise(x * 0.3, 1, w.seed + 88) - 0.5) * 2), bot = lvl + Math.max(0, d);
        for (let y = w.surf[x]; y < bot; y++) { S(x, y, y >= lvl ? POOL : AIR); w.walls[y * WW + x] = 0; }
        for (let y = bot; y < bot + 4; y++) if (y < bot + 2 || G(x, y) === AIR) S(x, y, w.biome[x] === 4 || w.biome[x] === 8 ? MUD : SANDT);
        w.surf[x] = Math.max(w.surf[x], bot); w.walls[bot * WW + x] = 0;
      }
      for (const [x, dir] of [[x0 - 1, -1], [x1 + 1, 1]]) for (let i = 0; i < 3; i++) for (let y = lvl; y < lvl + dp + 2; y++) if (G(x + dir * i, y) === AIR && y > w.surf[x + dir * i]) S(x + dir * i, y, DIRT);
      w.lakes.push([x0, x1, lvl]);
    }
  },
  caves(w, R, ri, S, G) {
    const tl = w.tiles, wl = w.walls, sd = w.seed;
    for (let x = 4; x < WW - 4; x++) for (let y = w.surf[x] + 26; y < WH - 7; y++) {
      const i = y * WW + x, mo = fbm(x * 0.013, y * 0.022, sd + 71, 2), cr = y > 225 ? fbm(x * 0.017, y * 0.026, sd + 83, 2) : 0;
      const zone = cr > 0.61 ? 2 : mo > 0.6 ? 1 : 0;
      if (zone && wl[i] && wl[i] !== 4) wl[i] = zone === 2 ? 6 : 5;
      const id = tl[i];
      if (id === AIR) {
        const up = tl[i - WW], dn = tl[i + WW], r = R();
        if (T[up].solid && up !== PLANK) {
          if (zone === 1 && r < 0.3) { const n = ri(2, 8); for (let k = 0; k < n && tl[i + k * WW] === AIR; k++) tl[i + k * WW] = VINE; }
          else if (zone !== 1 && r < 0.07) tl[i] = STAL;
        } else if (T[dn].solid && dn !== PLANK) {
          if (zone === 1) tl[i] = r < 0.13 ? GLOWSHROOM : r < 0.4 ? CAVEFERN : AIR;
          else if (zone === 2 && r < 0.22) tl[i] = SHARD;
        }
      } else if (zone === 1 && (id === STONE || id === DIRT || id === DEEPROCK) && (tl[i - WW] === AIR || tl[i + WW] === AIR || tl[i - 1] === AIR || tl[i + 1] === AIR || tl[i - WW] === CAVEFERN || tl[i - WW] === GLOWSHROOM)) tl[i] = MOSS;
      else if (zone === 2 && (id === STONE || id === DEEPROCK) && R() < 0.035) tl[i] = CRYSTAL;
    }
    // Höhlenteiche: nur in geschlossenen Mulden
    let made = 0;
    for (let k = 0; k < 500 && made < 60; k++) {
      const x = ri(8, WW - 8); let y = ri(w.surf[x] + 30, WH - 14);
      while (y < WH - 8 && !T[G(x, y + 1)].solid) y++;
      if (G(x, y) !== AIR) continue;
      const lvl = y - ri(1, 5), seen = new Set([y * WW + x]), q = [[x, y]]; let ok = true;
      while (q.length) {
        const [a, b] = q.pop();
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = a + dx, ny = b + dy, j = ny * WW + nx, id = G(nx, ny); if (ny < lvl || seen.has(j) || T[id].solid) continue; if (id === PLATFORM || id === TORCH) { ok = false; break; } seen.add(j); q.push([nx, ny]); }
        if (!ok || seen.size > 340) { ok = false; break; }
      }
      if (!ok || seen.size < 12) continue;
      for (const j of seen) tl[j] = POOL;
      made++;
    }
  },
  sites(w, R, ri, S, G) {
    const mid = WW >> 1; w.sites = [];
    const free = (x, r) => x > 40 && x < WW - 40 && Math.abs(x - mid) > r + 25 && !w.sites.some(s => Math.abs(s.x - x) < 90) && !w.lakes.some(l => x + r > l[0] - 3 && x - r < l[1] + 3);
    const clear = (x0, x1, y0, y1) => { for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) if (y > 0) S(x, y, AIR); };
    const base = (x0, x1, y, id) => { for (let x = x0; x <= x1; x++) { S(x, y, id); for (let k = 1; k < 26 && !T[G(x, y + k)].solid; k++) S(x, y + k, id); w.surf[x] = y; } };
    const wall = (x0, x1, y0, y1, t) => { for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) if (y > 0 && y < WH) w.walls[y * WW + x] = t; };
    const spots = (n, r, test) => { const o = []; for (let t = 0; t < 600 && o.length < n; t++) { const x = ri(50, WW - 50); if (free(x, r) && (!test || test(w.biome[x]))) { o.push(x); w.sites.push({ t: '?', x, y: w.surf[x] }); } } return o; };
    // Pyramiden im Dünenland, mit Kammer im Inneren
    for (const x of spots(3, 21, b => b === 6)) {
      const y = w.surf[x] + 1, h = 18; for (let k = 0; k <= h; k++) for (let dx = -(h - k) - 2; dx <= h - k + 2; dx++) S(x + dx, y - k, (dx + k) % 7 === 0 ? BRICK : SANDT); base(x - h - 2, x + h + 2, y, SANDT);
      clear(x - 7, x + 7, y - 7, y - 1); for (let dx = -8; dx <= 8; dx++) { S(x + dx, y - 8, BRICK); S(x + dx, y, BRICK); }
      wall(x - 16, x + 16, y - 7, y - 1, 7); clear(x - 21, x - 8, y - 3, y - 1);
      S(x, y - 1, BRICK); S(x, y - 2, SHRINEB); S(x - 5, y - 6, LAMP); S(x + 5, y - 6, LAMP); S(x + 4, y - 1, LOOTNEST); S(x + 6, y - 1, LOOTNEST); S(x - 4, y - 1, HEARTROOT);
      for (let dx = -20; dx <= 20; dx++) w.surf[x + dx] = Math.min(w.surf[x + dx], y - Math.max(0, h - Math.abs(dx)));
      Object.assign(w.sites.find(s => s.x === x), { t: 'pyramide', y: y - 4, sx: x, sy: y - 2 });
    }
    // Nestriesen: hohle Riesenbäume mit Böden, Nestern und weiter Krone
    for (const x of spots(3, 16, b => b !== 6 && b !== 3)) {
      const y = w.surf[x], H = ri(46, 58), b = w.biome[x], leaf = b === 2 ? AUTUMNLEAF : b === 7 ? CHERRYL : b === 8 ? GLOWL : b === 1 ? BIRCHLEAF : LEAVES, tr = b === 7 ? CHERRYT : b === 8 ? GLOWT : TRUNK, top = Math.max(12, y - H);
      const blob = (cx, cy, rx, ry) => { for (let dy = -ry; dy <= ry; dy++) for (let dx = -rx; dx <= rx; dx++) if (dx * dx / (rx * rx) + dy * dy / (ry * ry) < 1 - R() * 0.2 && G(cx + dx, cy + dy) === AIR) S(cx + dx, cy + dy, leaf); };
      clear(x - 7, x + 7, top - 2, y - 1); base(x - 8, x + 8, y, G(x, y) === GLOWG ? GLOWG : GRASS);
      for (let yy = top; yy < y; yy++) { const fl = yy > y - 5 ? 5 - (y - yy) + 1 : 0; for (let dx = -5 - Math.max(0, fl); dx <= 5 + Math.max(0, fl); dx++) S(x + dx, yy, Math.abs(dx) >= 4 ? tr : AIR); }
      wall(x - 4, x + 4, top + 1, y - 1, 4);
      for (let yy = y - 9; yy > top + 4; yy -= 8) { for (let dx = -3; dx <= 3; dx++) S(x + dx, yy, PLATFORM); if (R() < 0.75) S(x + ri(-2, 2), yy - 1, LOOTNEST); S(x + (R() < 0.5 ? -3 : 3), yy - 4, TORCH); }
      for (const sx of [-1, 1]) { for (let yy = y - 3; yy < y; yy++) for (let dx = 4; dx < 9; dx++) S(x + dx * sx, yy, AIR); S(x + 3 * sx, y - 4, TORCH); }
      for (let k = 0; k < 6; k++) { const sd = k % 2 ? 1 : -1, by = top + 6 + k * 5, L = ri(6, 12); if (by > y - 16) break; for (let i = 5; i < L + 5; i++) S(x + sd * i, by - (i - 5 >> 2), tr); blob(x + sd * (L + 5), by - (L >> 2) - 2, 6, 4); if (R() < 0.6) S(x + sd * (L + 2), by - (L - 3 >> 2) - 1, LOOTNEST); }
      blob(x, top - 1, 17, 9); blob(x - 9, top + 4, 8, 5); blob(x + 9, top + 4, 8, 5);
      S(x, top - 1, HEARTROOT); S(x, top, tr);
      Object.assign(w.sites.find(s => s.x === x), { t: 'riese', y: y - 6 });
    }
    // Ruinen mit Trommelstein
    for (const x of spots(5, 13)) {
      const y = w.surf[x]; clear(x - 12, x + 12, y - 12, y - 1); base(x - 12, x + 12, y, BRICK);
      for (const dx of [-10, -5, 5, 10]) { const h = ri(3, 8); for (let k = 1; k <= h; k++) S(x + dx, y - k, BRICK); if (h > 4) S(x + dx, y - h - 1, LAMP); }
      for (let dx = -10; dx <= -5; dx++) if (R() < 0.6) S(x + dx, y - 9, BRICK);
      wall(x - 10, x + 10, y - 5, y - 1, 7); for (let dx = -10; dx <= 10; dx++) for (let k = 1; k < 6; k++) if (R() < 0.35 + k * 0.08) w.walls[(y - k) * WW + x + dx] = 0;
      S(x - 1, y - 1, BRICK); S(x, y - 1, BRICK); S(x + 1, y - 1, BRICK); S(x, y - 2, SHRINEB); S(x + 7, y - 1, LOOTNEST);
      Object.assign(w.sites.find(s => s.x === x), { t: 'ruine', y: y - 3, sx: x, sy: y - 2 });
    }
    // Türme
    for (const x of spots(4, 8, b => b !== 6)) {
      const y = w.surf[x], h = ri(18, 28); clear(x - 6, x + 6, y - h - 3, y - 1); base(x - 6, x + 6, y, BRICK);
      for (let k = 1; k <= h; k++) for (const dx of [-5, 5]) if (k < h - 3 || R() < 0.6) S(x + dx, y - k, BRICK);
      wall(x - 4, x + 4, y - h + 1, y - 1, 7); for (let k = 7; k < h - 1; k += 7) { for (let dx = -4; dx <= 4; dx++) if (R() < 0.85) S(x + dx, y - k, PLATFORM); S(x + (k % 2 ? 3 : -3), y - k - 1, R() < 0.6 ? LOOTNEST : AIR); S(x + (k % 2 ? -4 : 4), y - k - 3, TORCH); }
      for (let k = 1; k < 4; k++) { S(x - 5, y - k, AIR); S(x + 5, y - k, AIR); } S(x, y - h + 1, LAMP); S(x, y - h + 2, VINE);
      Object.assign(w.sites.find(s => s.x === x), { t: 'turm', y: y - 5 });
    }
    w.sites = w.sites.filter(s => s.t !== '?');
  },
  treeCherry(x, h, R, S, G) {
    const H = 7 + Math.floor(R() * 5), side = R() < 0.5 ? -1 : 1; let cx = x;
    for (let k = 1; k <= H; k++) { if (k === 4 || k === 7) { S(cx, h - k, CHERRYT); cx += side; } S(cx, h - k, CHERRYT); }
    const blob = (bx, by, rx, ry) => { for (let dy = -ry; dy <= ry; dy++) for (let dx = -rx; dx <= rx; dx++) if (dx * dx / (rx * rx) + dy * dy / (ry * ry) < 1 - R() * 0.25 && G(bx + dx, by + dy) === AIR) S(bx + dx, by + dy, CHERRYL); };
    blob(cx, h - H - 1, 6, 3); blob(cx - 4, h - H + 1, 4, 2); blob(cx + 4, h - H + 1, 4, 2);
    for (let k = 0; k < 5; k++) { const vx = cx + Math.floor(R() * 13) - 6, n = 1 + Math.floor(R() * 3); for (let i = 0; i < n; i++) if (G(vx, h - H + 2 + i) === AIR && G(vx, h - H + 1 + i) === CHERRYL) S(vx, h - H + 2 + i, CHERRYL); }
    if (R() < 0.25) S(cx, h - H - 5, LOOTNEST);
  },
  treeGlow(x, h, R, S, G) {
    const H = 13 + Math.floor(R() * 12);
    for (let k = 1; k <= H; k++) S(x, h - k, GLOWT);
    for (const [k, r] of [[H, 6], [Math.floor(H * 0.62), 4]]) for (let dx = -r; dx <= r; dx++) { const lift = Math.round((1 - (dx * dx) / (r * r)) * 2); for (let y = h - k - lift - 1; y <= h - k + (Math.abs(dx) > r - 2 ? 1 : 0); y++) if (G(x + dx, y) === AIR && R() < 0.94) S(x + dx, y, GLOWL); }
    if (R() < 0.2) S(x + 1, h - H + 2, LOOTNEST);
  },

  // ---------------------------------------------------------
  //  Wasser: fließt nach unten und zur Seite, sobald sich etwas ändert
  // ---------------------------------------------------------
  wake(x, y) { for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, -1], [0, 1], [1, -1], [-1, -1]]) { const nx = x + dx, ny = y + dy; if (World.get(nx, ny) === POOL) this.flow.add(ny * WW + nx); } },
  flowTick() {
    if (!this.flow.size) return;
    const list = [...this.flow].sort((a, b) => b - a).slice(0, 400);
    for (const i of list) {
      this.flow.delete(i);
      const x = i % WW, y = (i / WW) | 0; if (World.tiles[i] !== POOL) continue;
      const open = (a, b) => { const id = World.get(a, b); return id === AIR || id === TALLGRASS || id === REED; };
      let to = null; const d = Math.random() < 0.5 ? 1 : -1;
      if (open(x, y + 1)) to = [x, y + 1];
      else if (open(x + d, y) && open(x + d, y + 1)) to = [x + d, y + 1];
      else if (open(x - d, y) && open(x - d, y + 1)) to = [x - d, y + 1];
      else if (World.get(x, y - 1) === POOL) { if (open(x + d, y)) to = [x + d, y]; else if (open(x - d, y)) to = [x - d, y]; }
      if (!to) continue;
      World.set(x, y, AIR); World.set(to[0], to[1], POOL);
    }
  },
  inWater(px, py) { return World.get(Math.floor(px / TS), Math.floor(py / TS)) === POOL; },
  // Wasser liegt über den Figuren: zusammenhängende Streifen, oben Wellen
  drawWater(cx, cy, frame, light) {
    const x0 = Math.max(0, Math.floor(cx / TS)), x1 = Math.min(WW - 1, Math.floor((cx + VW) / TS)), y0 = Math.max(0, Math.floor(cy / TS)), y1 = Math.min(WH - 1, Math.floor((cy + VH) / TS)), tl = World.tiles;
    for (let y = y0; y <= y1; y++) {
      const row = y * WW;
      for (let x = x0; x <= x1; x++) {
        if (tl[row + x] !== POOL) continue;
        const s = x, top = y > 0 && tl[row - WW + x] !== POOL && !T[tl[row - WW + x]].solid;
        while (x < x1 && tl[row + x + 1] === POOL && (y > 0 && tl[row - WW + x + 1] !== POOL && !T[tl[row - WW + x + 1]].solid) === top) x++;
        const px = s * TS - cx, w = (x - s + 1) * TS, py = y * TS - cy;
        ctx.fillStyle = 'rgba(38,98,170,0.5)';
        if (!top) { ctx.fillRect(px, py, w, TS); continue; }
        for (let k = 0; k < w; k += 2) {
          const wx = px + k + cx, h = Math.round(1.6 + Math.sin(wx * 0.09 + frame * 0.05) + Math.sin(wx * 0.23 - frame * 0.033) * 0.6);
          ctx.fillRect(px + k, py + h, 2, TS - h);
        }
        ctx.fillStyle = 'rgba(214,240,255,0.75)';
        for (let k = 0; k < w; k += 2) { const wx = px + k + cx, h = Math.round(1.6 + Math.sin(wx * 0.09 + frame * 0.05) + Math.sin(wx * 0.23 - frame * 0.033) * 0.6); ctx.fillRect(px + k, py + h, 2, 1); }
        ctx.fillStyle = 'rgba(200,232,255,' + (0.28 * light).toFixed(2) + ')';
        for (let k = 0; k < w; k += 5) if (hash2((s * TS + k) | 0, (frame >> 4), 5) < 0.16) ctx.fillRect(px + k, py + 4 + (k % 3), 4, 1);
      }
    }
  },

  // ---------------------------------------------------------
  //  Leuchten, Lichtstrahlen, Vignette
  // ---------------------------------------------------------
  glow(col) {
    let c = this.glowC[col]; if (c) return c;
    const [cv, g] = mkCanvas(64, 64), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, `rgba(${col},0.85)`); gr.addColorStop(0.25, `rgba(${col},0.32)`); gr.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return this.glowC[col] = cv;
  },
  GLOWT: { [TORCH]: ['255,170,80', 46, 0.5], [LAMP]: ['255,200,110', 56, 0.5], [GLOWSHROOM]: ['90,190,255', 34, 0.45], [CRYSTAL]: ['110,210,255', 26, 0.3], [HEARTROOT]: ['255,80,100', 34, 0.45], [SHRINEB]: ['255,176,74', 64, 0.6], [SHARD]: ['120,220,255', 28, 0.35], [GLOWL]: ['80,240,220', 26, 0.22] },
  drawGlow(cx, cy, frame, day) {
    const x0 = Math.max(0, Math.floor(cx / TS) - 3), x1 = Math.min(WW - 1, Math.floor((cx + VW) / TS) + 3), y0 = Math.max(0, Math.floor(cy / TS) - 3), y1 = Math.min(WH - 1, Math.floor((cy + VH) / TS) + 3), tl = World.tiles;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingEnabled = true;
    let n = 0;
    for (let y = y0; y <= y1 && n < 90; y++) for (let x = x0; x <= x1; x++) {
      const id = tl[y * WW + x], G = this.GLOWT[id]; if (!G) continue;
      if ((id === GLOWL && hash2(x, y, 6) > 0.05) || (id === CRYSTAL && hash2(x, y, 6) > 0.4)) continue;
      const under = y > World.surf[x] + 4, f = under ? 1 : 1 - day * 0.72, fl = id === TORCH || id === LAMP ? 0.9 + Math.sin(frame * 0.17 + x * 3) * 0.07 + Math.sin(frame * 0.41 + y) * 0.04 : 0.8 + Math.sin(frame * 0.035 + x) * 0.2, s = G[1] * 2 * (0.92 + fl * 0.08);
      ctx.globalAlpha = G[2] * f * fl; ctx.drawImage(this.glow(G[0]), x * TS + 4 - cx - s / 2, y * TS + 4 - cy - s / 2, s, s); if (++n >= 90) break;
    }
    ctx.restore(); ctx.globalAlpha = 1; ctx.imageSmoothingEnabled = false;
  },
  // schräge Sonnenstrahlen über Tage, morgens und abends kräftiger
  drawRays(cx, t, rain, under) {
    const sun = t > 0.24 && t < 0.76 ? Math.min(1, (t - 0.24) / 0.05, (0.76 - t) / 0.05) : 0; if (sun <= 0 || rain > 0.4 || under) return;
    const low = Math.abs(t - 0.5) * 3.4, a = sun * (0.05 + 0.07 * low), lean = (0.5 - t) * 260;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = low > 0.55 ? `rgba(255,190,120,${a.toFixed(3)})` : `rgba(255,244,205,${a.toFixed(3)})`;
    for (let i = 0; i < 6; i++) { const x = ((i * 173 - cx * 0.25) % (VW + 260) + VW + 260) % (VW + 260) - 130, w = 14 + (i * 37) % 34; ctx.beginPath(); ctx.moveTo(x, -4); ctx.lineTo(x + w, -4); ctx.lineTo(x + w * 1.8 - lean, VH); ctx.lineTo(x - lean, VH); ctx.fill(); }
    ctx.restore();
  },
  vignette() {
    if (!this.vig || this.vig.width !== VW || this.vig.height !== VH) { const [c, g] = mkCanvas(VW, VH), gr = g.createRadialGradient(VW / 2, VH / 2, VH * 0.45, VW / 2, VH / 2, Math.hypot(VW, VH) * 0.56); gr.addColorStop(0, 'rgba(10,4,14,0)'); gr.addColorStop(1, 'rgba(10,4,14,0.42)'); g.fillStyle = gr; g.fillRect(0, 0, VW, VH); this.vig = c; }
    ctx.drawImage(this.vig, 0, 0);
  },

  // ---------------------------------------------------------
  //  Friedliche Tiere: Falter, Hasen, Fische, Frösche, Vogelschwärme
  // ---------------------------------------------------------
  sprites() {
    const mk = (m, p) => { const c = spriteFromMap(m, Object.assign({}, PAL, p)); return [c, flipCanvas(c)]; };
    this.spr = {
      hase: [mk(['.....A.A.', '.....A.A.', '.....AAA.', '..AAAAeA.', 'WAAAAAAA.', 'AAAAAAA..', '.A.A..A..'], { A: '#a88a68', W: '#f4f1e8' }), mk(['.........', '....A.A..', '....AAAA.', 'WAAAAAeA.', '.AAAAAAA.', 'AA....AA.', '.........'], { A: '#a88a68', W: '#f4f1e8' })],
      frosch: [mk(['...GG.', '.GGGeG', 'GGGGGG', 'gG.gG.'], {}), mk(['...GG.', 'GGGGeG', 'gGGGG.', 'g...g.'], {})],
      fisch: [mk(['..AA....', 'A.AAAA..', 'AAAAAeA.', 'A.WWWA..', '...A....'], { A: '#e88a4a', W: '#ffd8a0' }), mk(['..AA....', '.AAAAA..', '.AAAAeA.', '.AWWWA..', '...A....'], { A: '#e88a4a', W: '#ffd8a0' })],
    };
  },
  critTick(P) {
    if (!this.spr) this.sprites();
    const night = Sky.isNight(Game.time);
    if (Game.frame % 25 === 0 && this.crit.length < 14) {
      const x = P.x + (Math.random() < 0.5 ? -1 : 1) * rnd(VW * 0.35, VW * 0.65), tx = Math.floor(x / TS);
      if (tx > 6 && tx < WW - 6) {
        const b = World.biome[tx], ty = World.top[tx], wat = World.get(tx, ty - 2) === POOL;
        if (wat) this.crit.push({ k: 'fisch', x, y: (ty - 2) * TS, vx: rnd(0.2, 0.5) * (Math.random() < 0.5 ? -1 : 1), vy: 0, t: irnd(0, 200) });
        else if (!night && [0, 1, 5, 7].includes(b) && Math.random() < 0.6 && Weather.rain < 0.3) this.crit.push({ k: 'falter', x, y: (ty - irnd(2, 7)) * TS, vx: 0, vy: 0, t: irnd(0, 200), col: pick(['#ffd76a', '#ff9ac8', '#9ad0ff', '#ffffff', '#ff8a4a']) });
        else if ([0, 1, 2, 5, 7].includes(b) && !night) this.crit.push({ k: 'hase', x, y: ty * TS - 7, w: 8, h: 6, vx: 0, vy: 0, t: irnd(0, 100), stepUp: true, stepAnim: 0, face: 1 });
        else if (b === 4 || b === 8) this.crit.push({ k: 'frosch', x, y: ty * TS - 4, w: 6, h: 4, vx: 0, vy: 0, t: irnd(0, 100), stepUp: true, stepAnim: 0, face: 1 });
      }
    }
    if (!night && Game.frame % 700 === 0 && Weather.rain < 0.3) { const d = Math.random() < 0.5 ? 1 : -1, y = rnd(20, VH * 0.35); for (let i = 0; i < irnd(3, 7); i++) this.birds.push({ x: d > 0 ? -20 - i * 9 : VW + 20 + i * 9, y: y + Math.abs(i - 2) * 6, d, t: i * 5 }); }
    for (const b of this.birds) { b.x += b.d * 0.7; b.t++; } this.birds = this.birds.filter(b => b.x > -90 && b.x < VW + 90);
    for (const c of this.crit) {
      c.t++; const dx = P.x - c.x, near = Math.abs(dx) < 60 && Math.abs(P.y - c.y) < 50;
      if (c.k === 'falter') { c.x += Math.sin(c.t * 0.045) * 0.6 + (near ? -Math.sign(dx) * 0.5 : 0); c.y += Math.sin(c.t * 0.11) * 0.45 + Math.cos(c.t * 0.017) * 0.2; if (World.solidPx(c.x, c.y + 3)) c.y -= 1; if (night) c.dead = true; }
      else if (c.k === 'fisch') {
        const ahead = this.inWater(c.x + Math.sign(c.vx) * 6, c.y + 2); if (!ahead) c.vx *= -1; else c.x += c.vx * (near ? 2.4 : 1);
        const ny = c.y + Math.sin(c.t * 0.03) * 0.15; if (this.inWater(c.x, ny - 2) && this.inWater(c.x, ny + 5)) c.y = ny; if (!this.inWater(c.x, c.y + 2)) { c.y += 1; if (c.t % 60 === 0) c.dead = true; }
        const tg = P.tongue; if (tg && tg.out && !tg.grab) { const hx = P.x + P.w / 2 + P.face * 5 + Math.cos(tg.ang) * tg.len, hy = P.y + 4 + Math.sin(tg.ang) * tg.len; if (dist(hx, hy, c.x, c.y) < 9) { c.dead = true; const d = spawnDrop('fisch', 1, hx - 3, hy - 3); d.held = true; tg.grab = d; tg.out = false; floatText(hx, hy - 6, 'Fisch!', '#ffd8a0'); Ach.stat('fish'); Prog.event('fish'); Prog.gain(4); Snd.play('splash'); } }
      } else {
        c.vy = Math.min(c.vy + 0.2, 4); if (c.onGround) { c.vx *= 0.6; if (near || c.t % 110 < 2) { c.face = near ? -Math.sign(dx) || 1 : Math.random() < 0.5 ? 1 : -1; c.vx = c.face * (near ? 1.9 : 1); c.vy = -2.1; if (c.k === 'frosch' && Math.random() < 0.2) Snd.playAt('croak', 0.4, clamp(-dx / 160, -1, 1)); } }
        physMove(c); if (c.hitX) c.face *= -1;
      }
      if (Math.abs(dx) > VW || Math.abs(P.y - c.y) > VH) c.dead = true;
    }
    this.crit = this.crit.filter(c => !c.dead);
  },
  drawBirds(night) { if (night) return; ctx.fillStyle = 'rgba(40,44,60,0.75)'; for (const b of this.birds) { const u = (b.t >> 3) & 1, x = Math.round(b.x), y = Math.round(b.y); ctx.fillRect(x - 1, y, 2, 1); ctx.fillRect(x - 3, y + (u ? -1 : 1), 2, 1); ctx.fillRect(x + 1, y + (u ? -1 : 1), 2, 1); } },
  drawCrit(cx, cy) {
    for (const c of this.crit) {
      const x = Math.round(c.x - cx), y = Math.round(c.y - cy);
      if (c.k === 'falter') { const o = (c.t >> 2) & 1; ctx.fillStyle = c.col; ctx.fillRect(x - (o ? 2 : 1), y - 1, o ? 2 : 1, 2); ctx.fillRect(x + 1, y - 1, o ? 2 : 1, 2); ctx.fillStyle = '#2a2030'; ctx.fillRect(x, y - 1, 1, 3); continue; }
      const S = this.spr[c.k], fr = c.k === 'fisch' ? (c.t >> 3) & 1 : c.onGround ? 0 : 1, face = c.k === 'fisch' ? c.vx : c.face; ctx.drawImage(S[fr][face >= 0 ? 0 : 1], x - 1, y - (c.k === 'fisch' ? 0 : S[fr][0].height - c.h));
    }
  },

  // ---------------------------------------------------------
  //  Gegner: Alpha-Tiere, Erfahrung, Gefahr nach Entfernung
  // ---------------------------------------------------------
  danger() { const P = Game.P; return Math.min(1, Math.abs(P.x / TS - World.spawnX) / 900 + Math.max(0, P.y / TS - World.surfaceAt(P.x / TS)) / 420 + (Game.day - 1) / 50); },
  elite(e) { e.elite = true; e.hp = e.maxhp = Math.round(e.maxhp * 2.6); e.dmg = Math.round(e.dmg * 1.3); e.n = 'Alpha-' + e.n; e.y -= e.h * 0.45; e.w = Math.round(e.w * 1.4); e.h = Math.round(e.h * 1.4); e.drops = e.drops.map(([i, a, b]) => [i, a + 1, b + 2, 1]).concat([['bernstein', 2, 4, 1], ['herzwurzel', 1, 1, 0.12]]); },
  credit(e) { const d = ETYPES[e.type]; Prog.kill((d.hp * 0.3 + d.dmg * 0.35) * (e.elite ? 3 : 1) + (e.type === 'goldbeetle' ? 30 : 0)); Prog.event('kill', e.type); if (e.elite) { Ach.stat('elites'); Prog.event('elite'); } this.hitStop = Math.max(this.hitStop, 4); shake(e.elite ? 5 : 2); },
  sound(n, x, y, v) { const P = Game.P, d = dist(x, y, P.x, P.y); Snd.playAt(n, (v || 1) * Math.max(0, 1 - d / 260), clamp((x - P.x) / 170, -0.9, 0.9)); },

  slam(P, h) {
    const cx = P.x + P.w / 2, cy = P.y + P.h, pow = Math.min(1, h / 150), R0 = 24 + pow * 26, dmg = Math.round(BEAKS[P.beak].dmg * Prog.dmg() * (0.8 + pow * 2.4) * Prog.dive()); let n = 0;
    Snd.play('slam'); shake(3 + pow * 6); P.vy = -2.6;
    part(cx, cy, 0, 0, '#ffe9b0', 14, { kind: 'ring', r: 3, grow: 2 + pow * 2, grav: 0 });
    for (let i = 0; i < 18; i++) part(cx + rnd(-4, 4), cy - 1, rnd(-2.6, 2.6), rnd(-2, -0.4), pick(['#c9b8a0', '#8a7a6a', '#f4f1e8']), irnd(18, 36));
    for (const e of Game.enemies.slice()) if (dist(e.x + e.w / 2, e.y + e.h / 2, cx, cy) < R0 + e.w / 2) { hurtEnemy(e, dmg, cx, 3); n++; }
    if (Game.boss) { const c = Bosses.center(Game.boss); if (Bosses.hitTest(Game.boss, cx, cy + 3) || dist(c[0], c[1], cx, cy) < R0 + 14) { Bosses.hurt(Game.boss, dmg, cx); n++; } }
    if (n) { P.dodge = 16; floatText(cx, P.y - 10, 'Sturzpick!', '#ffd76a', true); Ach.stat('slams'); Prog.event('slam'); }
  },

  // ---------- Prüfung am Trommelstein ----------
  startTrial(tx, ty) { if (this.trial) { toast('Die Prüfung läuft schon!', '#ffb070'); return; } if (Game.boss) return; this.trial = { x: tx * TS + 4, y: ty * TS, tx, ty, wave: 0, t: 90 }; Snd.play('trial'); shake(4); titleCard('Prüfung des Trommelsteins', 'Überstehe drei Wellen', '#ffb04a'); },
  trialTick(P) {
    const q = this.trial; if (!q) return;
    if (Game.frame % 4 === 0) part(q.x + rnd(-6, 6), q.y + 6, 0, -0.5, '#ffb04a', 40, { grav: -0.005, glow: true });
    const end = m => { Game.enemies = Game.enemies.filter(e => !e.trial); this.trial = null; toast(m, '#ff9c7a'); };
    if (P.dead) return end('Die Prüfung ist gescheitert. Der Stein wartet auf dich.');
    if (Math.abs(P.x - q.x) > 330 || Math.abs(P.y - q.y) > 260) return end('Du hast die Prüfung verlassen.');
    q.left = Game.enemies.filter(e => e.trial).length;
    if (q.t > 0) {
      if (--q.t) return;
      if (q.wave >= 3) { World.set(q.tx, q.ty, SHRINED); this.trial = null; for (const [id, n] of [['bernstein', irnd(6, 10)], ['kristall', irnd(1, 4)], ['larvenbrei', 2]].concat(Math.random() < 0.6 ? [['herzwurzel', 1]] : [])) spawnDrop(id, n, q.x, q.y - 10); titleCard('Prüfung bestanden', 'Der Trommelstein verstummt', '#9ee07a'); Snd.play('win'); Ach.stat('trials'); Prog.gain(140); Prog.event('trial'); return; }
      q.wave++; const b = World.biome[q.tx], deck = b === 6 ? ['scorpion', 'scorpion', 'snake'] : b === 4 ? ['toad', 'snake', 'beetle'] : b === 8 ? ['moth', 'moth', 'spider'] : ['beetle', 'minibeetle', 'wasp', 'snake'], n = 2 + q.wave + Math.floor(this.danger() * 3);
      for (let i = 0; i < n; i++) { const type = pick(q.wave === 3 ? deck.concat(['marten', 'spider']) : deck), d = ETYPES[type]; for (let k = 0; k < 16; k++) { const x = q.x + (i % 2 ? 1 : -1) * (30 + k * 5 + i * 6), y = q.y - 10 - (k % 4) * 8; if (rectSolid(x, y, d.w * 1.4, d.h * 1.4)) continue; const e = spawnEnemy(type, x, y, true); e.trial = true; e.minion = false; e.hp = e.maxhp = Math.round(e.maxhp * (1 + this.danger() * 0.8)); if (q.wave === 3 && !i) this.elite(e); burst(x, y, '#ffb04a', 10, 2, { glow: true }); break; } }
      Snd.play('trial'); toast('Welle ' + q.wave + ' von 3', '#ffb04a'); return;
    }
    if (!q.left) q.t = 80;
  },

  // ---------- jedes Bild ----------
  reset() { this.crit = []; this.flow.clear(); this.trial = null; this.hitStop = 0; this.birds = []; this.trk = ''; },
  tick(P) {
    Prog.tick(); this.critTick(P); this.trialTick(P); if (Game.frame % 3 === 0) this.flowTick();
    if (Prog.regen() && !P.dead && P.hp < P.maxhp) P.hp = Math.min(P.maxhp, P.hp + Prog.regen() / 60);
    const tx = clamp(Math.floor((P.x + P.w / 2) / TS), 0, WW - 1), ty = P.y / TS, depth = ty - World.surf[tx], b = World.biome[tx], night = Sky.isNight(Game.time);
    if (Game.frame % 30 === 0 && Game.playTime > 400 && !P.dead) {
      if (depth < 15 && !Prog.S.found['b' + b]) { if (this.bioT === b) { Prog.discover('b' + b, BIOMES[b].n, 25); Prog.event('find'); } this.bioT = b; }
      else {
        const w = World.wall(tx, Math.floor(ty)); if (depth > 20 && (w === 5 || w === 6) && Prog.discover('w' + w, w === 5 ? 'Mooshöhlen' : 'Kristallgrotte', 60)) Prog.event('find');
        for (const s of World.sites || []) if (Math.abs(s.x - tx) < 16 && Math.abs(s.y - ty) < 26 && Prog.discover('s:' + s.t + ':' + s.x, SITE_N[s.t], 60)) { Prog.event('find'); Ach.stat('structs'); break; }
      }
    }
    if (Game.frame % 15 === 0) {
      const cave = clamp((depth - 6) / 14, 0, 1), sees = Game.enemies.reduce((n, e) => n + (e.dmg > 0 && dist(e.x, e.y, P.x, P.y) < 130 ? (e.elite ? 0.8 : 0.34) : 0), 0); let wat = 0;
      for (let i = -12; i <= 12; i += 3) for (let j = -6; j <= 9; j += 3) if (World.get(tx + i, Math.floor(ty) + j) === POOL) wat++;
      Snd.env({ wind: (1 - cave) * (0.5 + clamp(-depth / 60, 0, 0.8) + (P.gliding ? 0.5 : 0) + (P.diving ? 1.4 : 0)), rain: Weather.rain * (1 - cave), water: Math.min(1, wat / 9), cave, night, birds: !night && Weather.rain < 0.3 && b !== 6 && depth < 8, fight: Math.min(1, sees) });
    }
    const trk = Game.boss && Game.boss.state !== 'flee' ? 'boss' : depth > 25 ? 'cave' : b === 8 ? 'glow' : night ? 'night' : DAYTRACK2[b] || 'day';
    if (trk !== this.trk) { if (++this.trkT > 200 || trk === 'boss' || this.trk === 'boss' || !this.trk) { this.trk = trk; this.trkT = 0; } } else this.trkT = 0;
    Snd.setTrack(this.trk);
  },
  bind(fresh) {
    Prog.flat = true;
    Prog.bind(Game.stats, { toast, title: titleCard, reward: (id, n) => { const l = addItem(Game.P.inv, id, n); if (l) spawnDrop(id, l, Game.P.x, Game.P.y); }, level: () => { const P = Game.P; P.sta = Prog.sta(WINGS[P.wings].sta); if (!P.dead) P.hp = P.maxhp; part(P.x + 4, P.y + 6, 0, 0, '#ffe27a', 30, { kind: 'ring', r: 4, grow: 2, grav: 0 }); burst(P.x + 4, P.y + 6, '#ffe27a', 30, 3, { glow: true }); } }, BOUNTY2);
    if (fresh) Prog.S.found['b' + World.biome[World.spawnX]] = 1;
  },
};
const BOUNTY2 = [
  { k: 'kill', n: 8, xp: 40, t: 'Besiege %n Gegner' }, { k: 'kill', id: 'beetle', n: 4, xp: 34, t: 'Besiege %n Borkenkäfer' }, { k: 'kill', id: 'wasp', n: 3, xp: 34, t: 'Besiege %n Wespen' }, { k: 'kill', id: 'marten', n: 2, xp: 50, am: 2, lvl: 3, t: 'Besiege %n Marder bei Nacht' }, { k: 'kill', id: 'spider', n: 3, xp: 50, am: 2, lvl: 3, t: 'Besiege %n Höhlenspinnen' }, { k: 'kill', id: 'scorpion', n: 3, xp: 55, am: 2, lvl: 4, t: 'Besiege %n Skorpione im Dünenland' }, { k: 'kill', id: 'moth', n: 3, xp: 55, am: 2, lvl: 4, t: 'Besiege %n Leuchtmotten im Leuchtwald' },
  { k: 'elite', n: 1, fix: 1, xp: 70, am: 3, lvl: 4, t: 'Besiege ein Alpha-Tier' }, { k: 'slam', n: 3, xp: 40, t: 'Triff %n Mal mit dem Sturzflug (C)' }, { k: 'dodge', n: 3, xp: 40, t: 'Weiche %n Treffern mit der Rolle (R) aus' }, { k: 'wood', n: 25, xp: 26, t: 'Picke %n Holzblöcke' }, { k: 'fell', n: 3, xp: 28, t: 'Fälle %n Bäume an der Wurzel' },
  { k: 'ore', id: AMBER, n: 6, xp: 40, t: 'Baue %n Bernstein ab' }, { k: 'ore', id: IRON, n: 6, xp: 50, am: 2, lvl: 3, t: 'Baue %n Eisen ab' }, { k: 'ore', id: CRYSTAL, n: 4, xp: 70, am: 3, lvl: 8, t: 'Baue %n Kristalle ab' }, { k: 'nest', n: 3, xp: 34, t: 'Plündere %n Nester' }, { k: 'fish', n: 3, xp: 40, t: 'Angle %n Fische mit der Zunge (Q)' }, { k: 'eat', n: 4, xp: 24, t: 'Iss %n Mal etwas' }, { k: 'place', n: 30, xp: 26, t: 'Setze %n Blöcke' }, { k: 'craft', n: 5, xp: 28, t: 'Stelle %n Dinge her' },
  { k: 'find', n: 1, fix: 1, xp: 60, am: 2, lvl: 2, t: 'Entdecke ein neues Gebiet oder Bauwerk' }, { k: 'trial', n: 1, fix: 1, xp: 120, am: 5, lvl: 5, t: 'Bestehe eine Prüfung am Trommelstein' },
];
