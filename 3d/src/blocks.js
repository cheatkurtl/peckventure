// ============================================================
//  PECKVENTURE 3D – Blöcke (baut auf den Kachel-Daten aus js/data.js auf)
// ============================================================
/* global T, defT, IT, AIR, DIRT, GRASS, STONE, TRUNK, LEAVES, PLANK, ROTWOOD, AMBER, IRON, CRYSTAL, TORCH, SNOW, MUD,
   DEEPROCK, PLATFORM, HEARTROOT, BUSH, TALLGRASS, LOOTNEST, GLOWSHROOM, BEDROCK, BIRCH, PINELEAF, BIRCHLEAF, AUTUMNLEAF,
   SLEEPNEST, SWAMPGRASS */

export const WATER = 28, SAND = 29, PINE = 30, FLOWER = 31, GRAVEL = 32, CLAY = 33, FERN = 34, MUSHROOM = 35, ICE = 36;

defT(WATER, { n: 'Wasser', hard: 9999, map: '#3a78c0' });
defT(SAND, { n: 'Sand', solid: true, hard: 1.5, drop: 'sand', map: '#d8c88a' });
defT(PINE, { n: 'Kiefer', climb: true, hard: 3.2, drop: 'holz', map: '#5a3c26', wood: true });
defT(FLOWER, { n: 'Blume', hard: 0.1, drop: 'blume', map: null, deco: true });
defT(GRAVEL, { n: 'Kies', solid: true, hard: 2.2, drop: 'stein', map: '#7d7a78' });
defT(CLAY, { n: 'Lehm', solid: true, hard: 2, drop: 'lehm', map: '#a88a76' });
defT(FERN, { n: 'Farn', hard: 0.1, drop: null, map: null, deco: true });
defT(MUSHROOM, { n: 'Pilz', hard: 0.2, drop: 'pilz', map: null, deco: true });
defT(ICE, { n: 'Eis', solid: true, hard: 2.5, drop: 'schnee', map: '#a8d8f0' });
IT.sand = { id: 'sand', n: 'Sand', tile: SAND };
IT.lehm = { id: 'lehm', n: 'Lehm', tile: CLAY, d: 'Kleiber verkleben damit ihre Höhlen.' };
IT.blume = { id: 'blume', n: 'Blume', tile: FLOWER, d: 'Hübsch. Lässt sich pflanzen.' };
IT.pilz = { id: 'pilz', n: 'Waldpilz', heal: 6, d: 'Essbar. Heilt 6 Leben.' };
IT.kies = { id: 'kies', n: 'Kies', tile: GRAVEL };

export const NB = 37;
// Render-Arten: 0 Luft, 1 Würfel, 2 Laub (Alpha, nicht gegeneinander gekappt), 3 Kreuz (Pflanzen), 4 Fackel, 5 Wasser, 6 Flach (Plattform)
export const RT = new Uint8Array(NB);
export const SOLID = new Uint8Array(NB);    // Kollision
export const OPAQ = new Uint8Array(NB);     // verdeckt Nachbarflächen & blockt Licht
export const LDIM = new Uint8Array(NB);     // Lichtabschwächung zusätzlich zu 1
export const EMIT = new Uint8Array(NB);     // Blocklicht 0..15
export const GLOW = new Uint8Array(NB);     // leuchtet selbst (Bloom)
export const TEX = [];                       // [oben, seite, unten] Texturnamen

function def(id, rt, tex, o) {
  RT[id] = rt; TEX[id] = Array.isArray(tex) ? tex : [tex, tex, tex];
  const t = T[id];
  SOLID[id] = (rt === 1 || rt === 6 || (o && o.solid)) ? 1 : 0;
  OPAQ[id] = rt === 1 ? 1 : 0;
  LDIM[id] = o && o.dim || 0;
  EMIT[id] = o && o.emit || 0;
  GLOW[id] = o && o.glow ? 1 : 0;
  t.solid3 = !!SOLID[id];
}
def(AIR, 0, 'none');
def(DIRT, 1, 'dirt');
def(GRASS, 1, ['grass_top', 'grass_side', 'dirt']);
def(STONE, 1, 'stone');
def(TRUNK, 1, ['oak_top', 'oak_side', 'oak_top']);
def(LEAVES, 2, 'leaves', { dim: 1 });
def(PLANK, 1, 'plank');
def(ROTWOOD, 1, ['rot_top', 'rot_side', 'rot_top']);
def(AMBER, 1, 'amber', { emit: 7, glow: 1 });
def(IRON, 1, 'iron');
def(CRYSTAL, 1, 'crystal', { emit: 10, glow: 1 });
def(TORCH, 4, 'torch', { emit: 15, glow: 1 });
def(SNOW, 1, ['snow', 'snow_side', 'dirt']);
def(MUD, 1, 'mud');
def(DEEPROCK, 1, 'deeprock');
def(PLATFORM, 6, 'platform');
def(HEARTROOT, 3, 'heartroot', { emit: 8, glow: 1 });
def(BUSH, 3, 'bush');
def(TALLGRASS, 3, 'tallgrass');
def(LOOTNEST, 3, 'lootnest');
def(GLOWSHROOM, 3, 'glowshroom', { emit: 11, glow: 1 });
def(BEDROCK, 1, 'bedrock');
def(BIRCH, 1, ['birch_top', 'birch_side', 'birch_top']);
def(PINELEAF, 2, 'pineleaf', { dim: 1 });
def(BIRCHLEAF, 2, 'birchleaf', { dim: 1 });
def(AUTUMNLEAF, 2, 'autumnleaf', { dim: 1 });
def(SLEEPNEST, 1, ['nest_top', 'nest_side', 'plank']);
def(SWAMPGRASS, 1, ['swamp_top', 'swamp_side', 'mud']);
def(WATER, 5, 'water', { dim: 2 });
def(SAND, 1, 'sand');
def(PINE, 1, ['pine_top', 'pine_side', 'pine_top']);
def(FLOWER, 3, 'flower');
def(GRAVEL, 1, 'gravel');
def(CLAY, 1, 'clay');
def(FERN, 3, 'fern');
def(MUSHROOM, 3, 'mushroom');
def(ICE, 1, 'ice');
// Schlafhöhle ist ein Würfel, aber man kann darin schlafen
SOLID[SLEEPNEST] = 1;

export const CLIMB = new Uint8Array(NB);
for (const id of [TRUNK, ROTWOOD, BIRCH, PINE]) CLIMB[id] = 1;
export const isLeaf = id => RT[id] === 2;
