'use strict';
// ============================================================
//  PECKVENTURE – Daten: Kacheln, Gegenstände, Rezepte, Sprites
// ============================================================

// ---------- Kachel-IDs ----------
const AIR = 0, DIRT = 1, GRASS = 2, STONE = 3, TRUNK = 4, LEAVES = 5, PLANK = 6, ROTWOOD = 7,
  AMBER = 8, IRON = 9, CRYSTAL = 10, TORCH = 11, SNOW = 12, MUD = 13, DEEPROCK = 14, PLATFORM = 15,
  HEARTROOT = 16, BUSH = 17, TALLGRASS = 18, LOOTNEST = 19, GLOWSHROOM = 20, BEDROCK = 21, BIRCH = 22,
  PINELEAF = 23, BIRCHLEAF = 24, AUTUMNLEAF = 25, SLEEPNEST = 26, SWAMPGRASS = 27;

// solid, climb (Specht kann sich festkrallen), hard (Pick-Treffer), tier (benötigter Schnabel), drop, map-Farbe
const T = [];
function defT(id, o) { T[id] = Object.assign({ solid: false, climb: false, hard: 1, tier: 0, drop: null, map: '#000', light: null, deco: false, leaf: false }, o); }
defT(AIR, { hard: 0, map: null });
defT(DIRT, { n: 'Erde', solid: true, hard: 2, drop: 'erde', map: '#7a4a2a' });
defT(GRASS, { n: 'Gras', solid: true, hard: 2, drop: 'erde', map: '#5fa83a' });
defT(STONE, { n: 'Stein', solid: true, hard: 5, drop: 'stein', map: '#6d6f78' });
defT(TRUNK, { n: 'Stamm', climb: true, hard: 3.5, drop: 'holz', map: '#6b4428', wood: true });
defT(LEAVES, { n: 'Laub', hard: 0.6, drop: 'laub', map: '#3f8a2e', leaf: true });
defT(PLANK, { n: 'Bretter', solid: true, hard: 3, drop: 'bretter', map: '#a0703f' });
defT(ROTWOOD, { n: 'Morschholz', climb: true, hard: 1.6, drop: 'morschholz', map: '#6e5a46', wood: true });
defT(AMBER, { n: 'Bernstein', solid: true, hard: 6, drop: 'bernstein', map: '#e8902c', light: [0.28, 0.16, 0.02] });
defT(IRON, { n: 'Eisenerz', solid: true, hard: 8, tier: 1, drop: 'eisen', map: '#b89a86' });
defT(CRYSTAL, { n: 'Kristall', solid: true, hard: 11, tier: 2, drop: 'kristall', map: '#7fe0ff', light: [0.18, 0.42, 0.55] });
defT(TORCH, { n: 'Fackel', hard: 0.2, drop: 'fackel', map: '#ffcc55', light: [1.05, 0.78, 0.45], deco: true });
defT(SNOW, { n: 'Schnee', solid: true, hard: 1.5, drop: 'schnee', map: '#e8f0f8' });
defT(MUD, { n: 'Schlamm', solid: true, hard: 2, drop: 'schlamm', map: '#4e3b2c' });
defT(DEEPROCK, { n: 'Tiefgestein', solid: true, hard: 10, tier: 2, drop: 'tiefgestein', map: '#3c3a4c' });
defT(PLATFORM, { n: 'Plattform', hard: 1.5, drop: 'plattform', map: '#a0703f', plat: true });
defT(HEARTROOT, { n: 'Herzwurzel', hard: 3, drop: 'herzwurzel', map: '#ff4a5a', light: [0.5, 0.1, 0.12], deco: true });
defT(BUSH, { n: 'Beerenstrauch', hard: 0.8, drop: 'beere', map: '#3f8a2e', deco: true });
defT(TALLGRASS, { n: 'Gras', hard: 0.1, drop: null, map: null, deco: true });
defT(LOOTNEST, { n: 'Vogelnest', hard: 1.2, drop: 'LOOT', map: '#c9a26a', deco: true });
defT(GLOWSHROOM, { n: 'Leuchtpilz', hard: 0.4, drop: 'leuchtpilz', map: '#5ac8ff', light: [0.2, 0.5, 0.95], deco: true });
defT(BEDROCK, { n: 'Urgestein', solid: true, hard: 9999, tier: 99, map: '#16141c' });
defT(BIRCH, { n: 'Birke', climb: true, hard: 3, drop: 'holz', map: '#d8d2c4', wood: true });
defT(PINELEAF, { n: 'Nadeln', hard: 0.6, drop: 'laub', map: '#2b5e48', leaf: true });
defT(BIRCHLEAF, { n: 'Birkenlaub', hard: 0.6, drop: 'laub', map: '#8cc04a', leaf: true });
defT(AUTUMNLEAF, { n: 'Herbstlaub', hard: 0.6, drop: 'laub', map: '#d8742a', leaf: true });
defT(SLEEPNEST, { n: 'Schlafhöhle', hard: 1.5, drop: 'nistplatz', map: '#c9a26a', deco: true });
defT(SWAMPGRASS, { n: 'Moosgras', solid: true, hard: 2, drop: 'schlamm', map: '#4f7a3a' });

// ---------- Ausrüstung ----------
const BEAKS = [
  { n: 'Holzschnabel', pow: 1, dmg: 10, rate: 16, tier: 0, col: '#9b8f7a' },
  { n: 'Bernsteinschnabel', pow: 1.7, dmg: 17, rate: 13, tier: 1, col: '#e8902c' },
  { n: 'Eisenschnabel', pow: 2.6, dmg: 26, rate: 11, tier: 2, col: '#c9b8a8' },
  { n: 'Kristallschnabel', pow: 3.8, dmg: 38, rate: 9, tier: 3, col: '#7fe0ff' },
  { n: 'Sternschnabel', pow: 5.5, dmg: 56, rate: 7, tier: 4, col: '#ffe27a' },
];
const ARMORS = [
  { n: 'Federkleid', def: 0, col: '#f4f1e8' },
  { n: 'Chitingefieder', def: 4, col: '#8b5a30' },
  { n: 'Eisengefieder', def: 9, col: '#c9b8a8' },
  { n: 'Kristallgefieder', def: 15, col: '#7fe0ff' },
];
const WINGS = [
  { n: 'Spechtflügel', sta: 100, flap: 22, glide: 1.0, col: '#1c1a22' },
  { n: 'Flughautschwingen', sta: 140, flap: 17, glide: 0.8, col: '#6b5878' },
  { n: 'Uhuschwingen', sta: 200, flap: 12, glide: 0.55, col: '#b48a5a' },
];
const UPG = { beak: BEAKS, armor: ARMORS, wings: WINGS };

// ---------- Gegenstände ----------
const IT = {
  erde: { n: 'Erde', tile: DIRT }, stein: { n: 'Stein', tile: STONE }, holz: { n: 'Holz', tile: TRUNK, d: 'Kann als kletterbarer Stamm gesetzt werden.' },
  bretter: { n: 'Bretter', tile: PLANK }, plattform: { n: 'Plattform', tile: PLATFORM, d: 'Mit S fällst du hindurch.' },
  morschholz: { n: 'Morschholz', tile: ROTWOOD, d: 'Weich und voller Larven.' }, laub: { n: 'Laub', tile: LEAVES },
  schnee: { n: 'Schnee', tile: SNOW }, schlamm: { n: 'Schlamm', tile: MUD }, tiefgestein: { n: 'Tiefgestein', tile: DEEPROCK },
  fackel: { n: 'Fackel', tile: TORCH, d: 'Licht für dunkle Höhlen.' },
  nistplatz: { n: 'Schlafhöhle', tile: SLEEPNEST, d: 'Setzen: Hier wachst du wieder auf. Nachts Rechtsklick zum Schlafen.' },
  leuchtpilz: { n: 'Leuchtpilz', tile: GLOWSHROOM, d: 'Leuchtet sanft blau.' },
  harz: { n: 'Harz', d: 'Klebriger Baumsaft. Mit der Zunge leckbar.' },
  bernstein: { n: 'Bernstein', d: 'Versteinertes Harz. Glänzt warm.' },
  eisen: { n: 'Eisen', d: 'Schweres Erz aus der Tiefe.' },
  kristall: { n: 'Kristall', d: 'Kühl schimmernder Kristall.' },
  chitin: { n: 'Chitin', d: 'Panzerplatte eines Käfers.' },
  stachel: { n: 'Wespenstachel', d: 'Spitz. Vorsicht!' },
  flughaut: { n: 'Flughaut', d: 'Dünne Haut einer Fledermaus.' },
  schuppe: { n: 'Schlangenschuppe', d: 'Glatt und zäh.' },
  marderzahn: { n: 'Marderzahn', d: 'Von einem nächtlichen Jäger.' },
  seide: { n: 'Spinnenseide', d: 'Reißfest wie nichts sonst.' },
  eulenfeder: { n: 'Eulenfeder', d: 'Lautlos. Von Nachtschwinge.' },
  wurmherz: { n: 'Wurmherz', d: 'Pocht noch immer.' },
  kaeferkrone: { n: 'Käferkrone', d: 'Trophäe der Borkenkäfer-Königin.' },
  krone: { n: 'Krone der Lüfte', d: 'Der Himmel gehört wieder den Spechten.' },
  larve: { n: 'Larve', heal: 15, d: 'Saftig! Heilt 15 Leben.' },
  beere: { n: 'Beere', heal: 8, d: 'Süß. Heilt 8 Leben.' },
  larvenbrei: { n: 'Larvenbrei', heal: 60, d: 'Ein Festmahl. Heilt 60 Leben.' },
  herzwurzel: { n: 'Herzwurzel', use: 'maxhp', d: 'Benutzen: +20 maximales Leben.' },
  borkenkoeder: { n: 'Borkenköder', summon: 'queen', d: 'Lockt die Borkenkäfer-Königin. Nur an der Oberfläche.' },
  mondfeder: { n: 'Mondfeder', summon: 'owl', d: 'Ruft Nachtschwinge, den Uhu. Nur nachts.' },
  wurmkoeder: { n: 'Wurmköder', summon: 'worm', d: 'Weckt den Erdwurm-Koloss. Nur tief unter der Erde.' },
  sturmfeder: { n: 'Sturmfeder', summon: 'hawk', d: 'Fordert den Habichtkönig heraus. Nur am Tag, unter freiem Himmel.' },
};
for (const k in IT) IT[k].id = k;

const RECIPES = [
  { o: 'bretter', n: 4, i: { holz: 1 } },
  { o: 'plattform', n: 4, i: { bretter: 2 } },
  { o: 'fackel', n: 4, i: { holz: 1, harz: 1 } },
  { o: 'nistplatz', n: 1, i: { holz: 10, laub: 10 } },
  { o: 'larvenbrei', n: 1, i: { larve: 3, beere: 3 } },
  { u: 'beak', t: 1, i: { bernstein: 8, harz: 4 } },
  { u: 'beak', t: 2, i: { eisen: 12, marderzahn: 3, bernstein: 4 } },
  { u: 'beak', t: 3, i: { kristall: 10, eisen: 6, eulenfeder: 4 } },
  { u: 'beak', t: 4, i: { wurmherz: 1, kristall: 15 } },
  { u: 'armor', t: 1, i: { chitin: 14 } },
  { u: 'armor', t: 2, i: { eisen: 14, schuppe: 6 } },
  { u: 'armor', t: 3, i: { kristall: 14, seide: 8, eulenfeder: 4 } },
  { u: 'wings', t: 1, i: { flughaut: 8, stachel: 6 } },
  { u: 'wings', t: 2, i: { eulenfeder: 8, flughaut: 10 } },
  { o: 'borkenkoeder', n: 1, i: { morschholz: 10, larve: 5, harz: 3 } },
  { o: 'mondfeder', n: 1, i: { flughaut: 6, bernstein: 6, chitin: 5 } },
  { o: 'wurmkoeder', n: 1, i: { eisen: 12, seide: 6, larve: 8 } },
  { o: 'sturmfeder', n: 1, i: { eulenfeder: 5, wurmherz: 1, kristall: 10 } },
];

// ---------- Paletten ----------
const PAL = {
  K: '#1c1a22', k: '#3a3644', W: '#f4f1e8', R: '#d33a2c', r: '#8e2a20', O: '#e8902c', o: '#b5601a',
  Y: '#f2d16b', y: '#c9a23a', G: '#5fa83a', g: '#3a6e2a', B: '#7a4a2a', b: '#4e2e1a', T: '#a0703f',
  t: '#6b4428', S: '#8a8d96', s: '#5a5c66', C: '#7fe0ff', c: '#3a8cc0', P: '#9a6bd0', p: '#5c3a8a',
  I: '#d9cbbd', i: '#8d7a6e', N: '#e6d6b4', M: '#ff9ad0', D: '#2a2030', L: '#b9e86b', e: '#0b0a10',
  n: '#c4b08a', w: '#cfe8ff', x: '#4a3a52', X: '#6b5878', E: '#ff5a4a', Z: '#9ad0ff',
};

// ---------- Specht-Sprites (Buntspecht, Blick nach rechts) ----------
const PECK_BASE = [
  '..................',
  '..................',
  '........KKKK......',
  '.......RKkKKK.....',
  '.......KWWWeKccc..',
  '.......KWWWWKbb...',
  '......KKKKWWW.....',
  '.....KKKKKWNN.....',
  '....KKWWKKNNN.....',
  '...KKKWWKKNNN.....',
  '..KKWKKKKKNNN.....',
  '.KKKKWKKKRNN......',
  'KKK.KKKKRRR.......',
  'KK......gg........',
  '.......g..g.......',
  '..................',
];
const PECK_CLING = [
  '..................',
  '.....KKK..........',
  '....RKkKK.........',
  '....KKWeKccc......',
  '....KWWWKbb.......',
  '....KKKWW.........',
  '...KKKKNN.........',
  '...KWKKNN.........',
  '...KKWKNNg........',
  '...KWKKNN.........',
  '...KKKKNN.........',
  '...KKKRRg.........',
  '....KKRR..........',
  '....KKK...........',
  '....KK............',
  '.....K............',
];
const PECK_PAL = Object.assign({}, PAL, { c: '#5a5560', b: '#3d3a44', g: '#6b6b70', N: '#e9dcc0' });

function mapOverlay(base, over, ox, oy) {
  const out = base.map(r => r.split(''));
  over.forEach((row, y) => { for (let x = 0; x < row.length; x++) if (row[x] !== '.' && out[y + oy]) out[y + oy][x + ox] = row[x]; });
  return out.map(r => r.join(''));
}
function shiftRows(base, r0, r1, dx) {
  return base.map((row, y) => {
    if (y < r0 || y > r1) return row;
    const arr = row.split('');
    if (dx > 0) { for (let i = 0; i < dx; i++) { arr.pop(); arr.unshift('.'); } }
    return arr.join('');
  });
}
function legsTucked(base) { const m = base.slice(); m[13] = 'KK.......gg.......'; m[14] = '..................'; return m; }
const WING_UP = ['..KK', '..KWK', '...KWK', '...KKWK', '....KKWK', '.....KKK'];
const WING_DOWN = ['.....KKK', '....KWKK', '...KWKK', '..KWKK', '..KK'];
const WING_GLIDE = ['KWKWKWK', '.KKKKKK'];

const SPR = {};
function buildPecker(armorCol) {
  const pal = Object.assign({}, PECK_PAL);
  if (armorCol && armorCol !== '#f4f1e8') { pal.W = mixHex('#f4f1e8', armorCol, 0.55); }
  const frames = {
    stand: PECK_BASE,
    hop: legsTucked(PECK_BASE),
    peck: shiftRows(PECK_BASE, 2, 6, 1),
    flyup: mapOverlay(legsTucked(PECK_BASE), WING_UP, 0, 1),
    flydown: mapOverlay(legsTucked(PECK_BASE), WING_DOWN, 0, 8),
    glide: mapOverlay(legsTucked(PECK_BASE), WING_GLIDE, 0, 7),
    cling: PECK_CLING,
    clingpeck: shiftRows(PECK_CLING, 1, 4, 1),
  };
  const out = {};
  for (const k in frames) { const c = spriteFromMap(frames[k], pal); out[k] = [c, flipCanvas(c)]; }
  return out;
}

// ---------- Gegner ----------
const ENEMY_MAPS = {
  beetle: [[
    '....ssss....', '..sSSSSSSs..', '.sSSSsSSSSs.', 'KSSSSsSSSSSK', 'KKSSSsSSSSKE', '.KKKKKKKKKK.', '..L.L..L.L..', '.L.L..L.L...'], [
    '....ssss....', '..sSSSSSSs..', '.sSSSsSSSSs.', 'KSSSSsSSSSSK', 'KKSSSsSSSSKE', '.KKKKKKKKKK.', '..L..L..L.L.', '...L..L...L.']],
  wasp: [[
    '..ww..ww..', '...wwwww..', '.YKYKYYK..', 'KYKYKYYKKE', '.YKYKYYK..', '..K....K..'], [
    '..........', '..wwwwww..', '.YKYKYYKw.', 'KYKYKYYKKE', '.YKYKYYK..', '...K..K...']],
  bat: [[
    'P..........P', 'PP........PP', '.PPX.PP.XPP.', '..PPPEEPPP..', '...PPPPPP...', '....P..P....'], [
    '............', '....P..P....', '...XPPPPX...', '.PPPPEEPPPP.', 'PP..PPPP..PP', 'P....PP....P']],
  snake: [[
    '..........GGG...', '.........GGeGG..', '..GG.....GG..RR.', '.GggG...GgG.....', 'GgNNgG.GgNG.....', 'GNNNNGGGNNG.....'], [
    '..........GGG...', '.........GGeGG..', '...GG....GG.....', '..GggG..GgG.....', '.GgNNgGGgNG.....', 'GGNNNNNNNNG.....']],
  marten: [[
    '..........B.B...', '.........BBBBB..', '.........BNeBBK.', 'BB......BBNNBB..', '.BBBBBBBBBNN....', '..BBBBBBBBBN....', '..BBBBBBBBB.....', '..b.b...b.b.....', '.b...b..b..b....'], [
    '..........B.B...', '.........BBBBB..', '.........BNeBBK.', '.BB.....BBNNBB..', '..BBBBBBBBNN....', '..BBBBBBBBBN....', '..BBBBBBBBB.....', '...b.b.b.b......', '...b.b.b.b......']],
  spider: [[
    '....pppp....', '..pPPPPPPp..', '.pPPpPPpPPp.', 'pPPPPPPPEEPp', '.pppPPPPpp..', 'p..p.pp.p..p', 'p.p..pp..p.p', '..p......p..'], [
    '....pppp....', '..pPPPPPPp..', '.pPPpPPpPPp.', 'pPPPPPPPEEPp', '.pppPPPPpp..', '.p.p.pp.p.p.', 'p..p.pp.p..p', '.p........p.']],
  hawklet: [[
    'S..........', 'SS.........', '.SSs.......', '..SSSSSSY..', '.sSNsNSSSyY', '..SSSSSS...', '...SS......'], [
    '...........', '...........', '.....SS....', 'sSSSSSSSY..', '.sSNsNSSSyY', '..SSSSSS...', '..SS.......']],
};
const ENEMY_PAL = {
  beetle: Object.assign({}, PAL, { s: '#8b5a30', S: '#5a3418', K: '#2b1d14', L: '#2a1a10', E: '#f2d16b' }),
  minibeetle: Object.assign({}, PAL, { s: '#b58a50', S: '#7a4a20', K: '#2b1d14', L: '#2a1a10', E: '#ff6a40' }),
  wasp: Object.assign({}, PAL, { Y: '#f2c230', K: '#1d1a12', w: '#d8ecff', E: '#3a2a10' }),
  bat: Object.assign({}, PAL, { P: '#4a3a52', X: '#7b6888', E: '#ff5a4a' }),
  snake: Object.assign({}, PAL, { G: '#5a9a3a', g: '#3a6a2a', N: '#d9d27a', e: '#f2d16b', R: '#e23a4a' }),
  marten: Object.assign({}, PAL, { B: '#6b4a2e', b: '#3d2a1a', N: '#ecd39a', e: '#0b0a10', K: '#111' }),
  spider: Object.assign({}, PAL, { p: '#2a1838', P: '#4a2a62', E: '#ff3a6a' }),
  hawklet: Object.assign({}, PAL, { S: '#7d8794', s: '#4e5660', N: '#e9e2d0', Y: '#f2c230', y: '#3a3030' }),
};
function buildEnemySprites() {
  const out = {};
  for (const k in ENEMY_MAPS) {
    out[k] = ENEMY_MAPS[k].map(f => { const c = spriteFromMap(f, ENEMY_PAL[k]); return [c, flipCanvas(c)]; });
  }
  out.goldbeetle = ENEMY_MAPS.beetle.map(f => { const c = spriteFromMap(f, Object.assign({}, PAL, { s: '#fff3a0', S: '#e8b830', K: '#8a6010', L: '#6a4a10', E: '#ffffff' })); return [c, flipCanvas(c)]; });
  out.minibeetle = ENEMY_MAPS.beetle.map(f => { const c = spriteFromMap(f, ENEMY_PAL.minibeetle); return [c, flipCanvas(c)]; });
  return out;
}

// ---------- Item-Icons (8x8) ----------
const ICON_MAPS = {
  harz: ['...O....', '...OO...', '..OYO...', '..OYOO..', '.OYYOOo.', '.OYOOoo.', '..OOoo..', '........'],
  bernstein: ['........', '..OOOO..', '.OYYOOo.', '.OYOOoo.', '.OOOOoo.', '..oooo..', '...oo...', '........'],
  eisen: ['........', '...II...', '..IWIi..', '.IIIiii.', '.IiIiii.', '..iiii..', '........', '........'],
  kristall: ['....C...', '...CW...', '..CCWC..', '.cCCWCC.', '.cCCCCc.', '..cCCc..', '...cc...', '........'],
  chitin: ['........', '..bBBb..', '.bBTTBb.', '.BTBBTB.', '.BBTTBB.', '..BBBB..', '...bb...', '........'],
  stachel: ['.......K', '......KK', '.....KY.', '....KY..', '...YK...', '..YK....', '.YK.....', '........'],
  flughaut: ['........', 'p......p', 'pP....Pp', 'pPP..PPp', 'pPPPPPPp', '.pPPPPp.', '..p..p..', '........'],
  schuppe: ['........', '..gGG...', '.gGLGG..', '.GLGGGg.', '.GGGGgg.', '..gGgg..', '...gg...', '........'],
  marderzahn: ['........', '..WWWW..', '..WWWN..', '..WWNN..', '...WN...', '...WN...', '....N...', '........'],
  seide: ['........', '..WWWW..', '.WSWWSW.', '.WWWWWW.', '.WSWWSW.', '..WWWW..', '........', '........'],
  eulenfeder: ['......B.', '.....BN.', '....BNB.', '...BNB..', '..BNB...', '.BNB....', '.b......', 'b.......'],
  wurmherz: ['........', '.RR.RR..', 'RMRRRRR.', 'RRRRRRR.', '.RRRRr..', '..RRr...', '...r....', '........'],
  herzwurzel: ['.RR.RR..', 'RMRRRRR.', 'RRRRRRR.', '.RRRRr..', '..RRr...', '...B....', '..B.B...', '.B...B..'],
  kaeferkrone: ['........', 'Y..Y..Y.', 'YY.Y.YY.', 'YYYYYYY.', 'YRYPYRY.', 'yyyyyyy.', '........', '........'],
  krone: ['...C....', 'Y..Y..Y.', 'YY.Y.YY.', 'YYYYYYY.', 'YCYWYCY.', 'yyyyyyy.', '........', '........'],
  larve: ['........', '...NNN..', '..NWNWN.', '.NWNN.Nb', '.NWN....', '.NWNN...', '..NNNNN.', '........'],
  beere: ['....G...', '...Gg...', '.RR.RR..', 'RMRrRMR.', 'RRRrRRR.', '.rR.Rr..', '..RRR...', '...r....'],
  larvenbrei: ['........', '........', '.NNNNNN.', 'TNWNNWNT', 'TTTTTTTT', '.tTTTTt.', '..tttt..', '........'],
  borkenkoeder: ['........', '..NNN...', '.tBtBt..', 'tBNBtBt.', 'tBtBNBt.', '.tBtBt..', '..ttt...', '........'],
  mondfeder: ['......W.', '.....WZ.', '....WZW.', '...WZW..', '..WZW...', '.WZW....', '.S......', 'S.......'],
  wurmkoeder: ['...SS...', '..S..S..', '.....S..', '..R..S..', '.RMR.S..', '.R.RSS..', '..RR....', '........'],
  sturmfeder: ['......C.', '.....CW.', '....CWY.', '...CWYc.', '..CYWc..', '.CWc....', '.c......', 'c.......'],
  fackel: ['...Y....', '..YOY...', '..OYO...', '...O....', '...T....', '...T....', '...t....', '...t....'],
  nistplatz: ['........', '........', '...WW...', '..WNNW..', 'BTBTBTB.', 'TBTBTBT.', '.bBbBb..', '........'],
  leuchtpilz: ['........', '..CCCC..', '.CWCCWC.', '.cCCCCc.', '...WW...', '...WN...', '..WWNN..', '........'],
  beak: ['........', '........', '.KK.....', '.KXXX...', '.KXXXXX.', '.KXXX...', '.KK.....', '........'],
  feather: ['......X.', '.....XW.', '....XWX.', '...XWX..', '..XWX...', '.XWX....', '.k......', 'k.......'],
  wing: ['........', 'X.......', 'XX......', 'XWX.....', 'XXWX....', '.XXWXX..', '..XXXXXX', '........'],
};
