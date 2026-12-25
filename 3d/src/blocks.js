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

// ---------- Baublöcke (2.5) ----------
export const GLASS = 37, BRICK = 38, STONEBRICK = 39, MOSSBRICK = 40, LANTERN = 41, CHEST = 42, DARKPLANK = 43, LIGHTPLANK = 44, SANDSTONE = 45, SMOOTHSTONE = 46;
defT(GLASS, { n: 'Glas', solid: true, hard: 0.8, drop: 'glas', map: '#bfe0ee' });
defT(BRICK, { n: 'Ziegel', solid: true, hard: 5, drop: 'ziegel', map: '#a2482e' });
defT(STONEBRICK, { n: 'Steinziegel', solid: true, hard: 5, drop: 'steinziegel', map: '#7a7c84' });
defT(MOSSBRICK, { n: 'Moosziegel', solid: true, hard: 5, drop: 'moosziegel', map: '#5e7a52' });
defT(LANTERN, { n: 'Laterne', solid: true, hard: 1.5, drop: 'laterne', map: '#ffd070' });
defT(CHEST, { n: 'Truhe', solid: true, hard: 2.5, drop: 'truhe', map: '#8a5a30' });
defT(DARKPLANK, { n: 'Dunkle Bretter', solid: true, hard: 3, drop: 'dunklebretter', map: '#4e3220' });
defT(LIGHTPLANK, { n: 'Helle Bretter', solid: true, hard: 3, drop: 'hellebretter', map: '#d8c49a' });
defT(SANDSTONE, { n: 'Sandstein', solid: true, hard: 4, drop: 'sandstein', map: '#d4c084' });
defT(SMOOTHSTONE, { n: 'Glatter Stein', solid: true, hard: 5, drop: 'glattstein', map: '#8e9098' });
IT.glas = { id: 'glas', n: 'Glas', tile: GLASS, d: 'Durchsichtig. Lässt Licht durch.' };
IT.ziegel = { id: 'ziegel', n: 'Ziegel', tile: BRICK, d: 'Gebrannter Lehm für feste Mauern.' };
IT.steinziegel = { id: 'steinziegel', n: 'Steinziegel', tile: STONEBRICK };
IT.moosziegel = { id: 'moosziegel', n: 'Moosziegel', tile: MOSSBRICK, d: 'Sieht aus wie eine alte Ruine.' };
IT.laterne = { id: 'laterne', n: 'Laterne', tile: LANTERN, d: 'Leuchtet heller als eine Fackel.' };
IT.truhe = { id: 'truhe', n: 'Truhe', tile: CHEST, d: 'Rechtsklick öffnet sie. 27 Fächer zum Einlagern.' };
IT.dunklebretter = { id: 'dunklebretter', n: 'Dunkle Bretter', tile: DARKPLANK };
IT.hellebretter = { id: 'hellebretter', n: 'Helle Bretter', tile: LIGHTPLANK };
IT.sandstein = { id: 'sandstein', n: 'Sandstein', tile: SANDSTONE };
IT.glattstein = { id: 'glattstein', n: 'Glatter Stein', tile: SMOOTHSTONE };
/* global RECIPES */
RECIPES.push(
  { o: 'truhe', n: 1, i: { bretter: 8 } },
  { o: 'glas', n: 4, i: { sand: 4, fackel: 1 } },
  { o: 'ziegel', n: 4, i: { lehm: 4, fackel: 1 } },
  { o: 'steinziegel', n: 4, i: { stein: 4 } },
  { o: 'moosziegel', n: 2, i: { steinziegel: 2, laub: 2 } },
  { o: 'glattstein', n: 4, i: { stein: 4, sand: 1 } },
  { o: 'sandstein', n: 2, i: { sand: 4 } },
  { o: 'laterne', n: 2, i: { eisen: 1, glas: 1, fackel: 1 } },
  { o: 'dunklebretter', n: 4, i: { bretter: 4, schlamm: 1 } },
  { o: 'hellebretter', n: 4, i: { bretter: 4, sand: 1 } },
);

// ---------- Feuerstelle und Essen (2.6) ----------
export const CAMPFIRE = 47;
defT(CAMPFIRE, { n: 'Feuerstelle', hard: 1.2, drop: 'feuerstelle', map: '#e8702a', deco: true });
IT.feuerstelle = { id: 'feuerstelle', n: 'Feuerstelle', tile: CAMPFIRE, d: 'Zum Kochen. Rezepte mit Flamme brauchen sie in der Nähe.' };
// food = Sättigung (0..20), heal = Leben
const FOOD = {
  haselnuss: ['Haselnuss', 3, 2, 'Von Eichhörnchen und aus Eichenlaub.'],
  wachtelei: ['Wachtelei', 2, 2, 'Roh essbar, gebraten viel besser.'],
  schnecke: ['Schnecke', 2, 3, 'Ein Leckerbissen für Spechte.'],
  spiegelei: ['Spiegelei', 6, 10, 'Gebratenes Wachtelei.'],
  roestnuss: ['Röstnüsse', 6, 6, 'Knusprig über dem Feuer geröstet.'],
  schneckenragout: ['Schneckenragout', 8, 14, 'Schnecken mit Waldpilz.'],
  pilzsuppe: ['Pilzsuppe', 8, 16, 'Wärmt von innen.'],
  nusskuchen: ['Nusskuchen', 16, 30, 'Macht lange satt.'],
};
for (const id in FOOD) { const [n, food, heal, d] = FOOD[id]; IT[id] = { id, n, food, heal, d: d + ' Sättigung +' + food + ', Leben +' + heal + '.' }; }
for (const [id, f] of [['beere', 2], ['larve', 4], ['larvenbrei', 12], ['pilz', 3]]) if (IT[id]) IT[id].food = f;
/* global ICON_MAPS */
Object.assign(ICON_MAPS, {
  haselnuss: ['...g....', '..gGg...', '.bBBBb..', '.BTTTB..', '.BTTTB..', '.BTTBB..', '..BBB...', '........'],
  wachtelei: ['........', '...NN...', '..NNbN..', '.NbNNN..', '.NNNbN..', '.NbNNN..', '..NNN...', '........'],
  schnecke: ['........', '...bBb..', '..bTTTb.', '..BTbTB.', '..bTTTb.', 'IIIbBbI.', 'IIIIIII.', '........'],
  spiegelei: ['........', '.WWWWW..', 'WWWWWWW.', 'WWYYWWW.', 'WWYYyWW.', 'WWWWWWW.', '.WWWWW..', '........'],
  roestnuss: ['........', '.bB.bB..', 'bTTbTTb.', 'bTtbTtb.', '.bB.bB..', '..bBb...', '.bTTTb..', '..bbb...'],
  schneckenragout: ['........', '........', 'SSSSSSS.', 'SoTbToS.', 'SoGooTS.', '.SSSSS..', '..sss...', '........'],
  pilzsuppe: ['........', '........', 'SSSSSSS.', 'SRoRooS.', 'SooRWoS.', '.SSSSS..', '..sss...', '........'],
  nusskuchen: ['........', '..R.R...', '.NNNNNN.', 'NWNWNWNN', 'TTTTTTTT', 'TbTbTbTT', '.tttttt.', '........'],
});
RECIPES.push(
  { o: 'feuerstelle', n: 1, i: { holz: 3, stein: 3, fackel: 1 } },
  { o: 'spiegelei', n: 1, i: { wachtelei: 1 }, fire: true },
  { o: 'roestnuss', n: 1, i: { haselnuss: 3 }, fire: true },
  { o: 'schneckenragout', n: 1, i: { schnecke: 2, pilz: 1 }, fire: true },
  { o: 'pilzsuppe', n: 1, i: { pilz: 3 }, fire: true },
  { o: 'nusskuchen', n: 1, i: { haselnuss: 4, wachtelei: 1, beere: 2 }, fire: true },
);

// ---------- Neue Gebiete und Bauwerke (3.0) ----------
export const CHERRYLEAF = 48, CHERRYLOG = 49, GLOWLEAF = 50, GLOWLOG = 51, GLOWGRASS = 52, CACTUS = 53, DEADBUSH = 54, GLOWFERN = 55, SPIKE = 56, SHRINE = 57, SHRINEOFF = 58, MOSSSTONE = 59, BERRYBUSH = 60;
defT(CHERRYLEAF, { n: 'Kirschblüten', hard: 0.5, drop: 'kirschlaub', map: '#f0a0c0' });
defT(CHERRYLOG, { n: 'Kirschbaum', climb: true, hard: 3, drop: 'holz', map: '#6a3a3a', wood: true });
defT(GLOWLEAF, { n: 'Leuchtlaub', hard: 0.5, drop: 'leuchtlaub', map: '#3ac8b8' });
defT(GLOWLOG, { n: 'Leuchtstamm', climb: true, hard: 3.4, drop: 'holz', map: '#3a4a6a', wood: true });
defT(GLOWGRASS, { n: 'Leuchtmoos', solid: true, hard: 1.4, drop: 'erde', map: '#1f6a62' });
defT(CACTUS, { n: 'Kaktus', solid: true, hard: 1.5, drop: 'kaktusfeige', map: '#4a8a3a' });
defT(DEADBUSH, { n: 'Dornbusch', hard: 0.2, drop: null, map: null, deco: true });
defT(GLOWFERN, { n: 'Leuchtfarn', hard: 0.1, drop: 'leuchtfarn', map: null, deco: true });
defT(SPIKE, { n: 'Tropfstein', hard: 1, drop: 'stein', map: null, deco: true });
defT(SHRINE, { n: 'Trommelstein', solid: true, hard: 9999, map: '#ffb04a' });
defT(SHRINEOFF, { n: 'Stiller Trommelstein', solid: true, hard: 6, drop: 'moosziegel', map: '#7a7068' });
defT(MOSSSTONE, { n: 'Moosfels', solid: true, hard: 4, drop: 'moosfels', map: '#64745a' });
defT(BERRYBUSH, { n: 'Beerenstrauch', hard: 0.4, drop: 'beere', map: null, deco: true });
IT.kirschlaub = { id: 'kirschlaub', n: 'Kirschblüten', tile: CHERRYLEAF, d: 'Rosa Schmuck für jedes Nest.' };
IT.leuchtlaub = { id: 'leuchtlaub', n: 'Leuchtlaub', tile: GLOWLEAF, d: 'Schimmert auch im Dunkeln.' };
IT.leuchtfarn = { id: 'leuchtfarn', n: 'Leuchtfarn', tile: GLOWFERN };
IT.moosfels = { id: 'moosfels', n: 'Moosfels', tile: MOSSSTONE };
IT.kaktusfeige = { id: 'kaktusfeige', n: 'Kaktusfeige', heal: 8, food: 3, d: 'Süß und saftig. Sättigung +3, Leben +8.' };
Object.assign(ICON_MAPS, { kaktusfeige: ['...g....', '..gGg...', '.RRRRR..', 'RMRRYRr.', 'RRYRRRr.', 'RRRRRYr.', '.RYRRr..', '..rrr...'] });

export const NB = 61;
// Render-Arten: 0 Luft, 1 Würfel, 2 Laub (Alpha, nicht gegeneinander gekappt), 3 Kreuz (Pflanzen), 4 Fackel, 5 Wasser, 6 Flach (Plattform), 7 Glas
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
  SOLID[id] = (rt === 1 || rt === 6 || rt === 7 || (o && o.solid)) ? 1 : 0;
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
def(GLASS, 7, 'glass');
def(BRICK, 1, 'brick');
def(STONEBRICK, 1, 'stonebrick');
def(MOSSBRICK, 1, 'mossbrick');
def(LANTERN, 1, 'lantern', { emit: 15, glow: 1 });
def(CHEST, 1, ['chest_top', 'chest_side', 'chest_top']);
def(DARKPLANK, 1, 'darkplank');
def(LIGHTPLANK, 1, 'lightplank');
def(SANDSTONE, 1, ['sandstone_top', 'sandstone', 'sandstone_top']);
def(SMOOTHSTONE, 1, 'smoothstone');
def(CAMPFIRE, 3, 'campfire', { emit: 14, glow: 1 });
def(CHERRYLEAF, 2, 'cherryleaf', { dim: 1 });
def(CHERRYLOG, 1, ['cherry_top', 'cherry_side', 'cherry_top']);
def(GLOWLEAF, 2, 'glowleaf', { dim: 1, glow: 1 });
def(GLOWLOG, 1, ['glow_top', 'glow_side', 'glow_top']);
def(GLOWGRASS, 1, ['glowmoss_top', 'glowmoss_side', 'dirt']);
def(CACTUS, 1, ['cactus_top', 'cactus_side', 'cactus_top']);
def(DEADBUSH, 3, 'deadbush');
def(GLOWFERN, 3, 'glowfern', { emit: 6, glow: 1 });
def(SPIKE, 3, 'spike');
def(SHRINE, 1, ['shrine_top', 'shrine_side', 'stonebrick'], { emit: 12, glow: 1 });
def(SHRINEOFF, 1, ['smoothstone', 'shrineoff_side', 'stonebrick']);
def(MOSSSTONE, 1, 'mossstone');
def(BERRYBUSH, 3, 'berrybush');
// Schlafhöhle ist ein Würfel, aber man kann darin schlafen
SOLID[SLEEPNEST] = 1;

export const CLIMB = new Uint8Array(NB);
for (const id of [TRUNK, ROTWOOD, BIRCH, PINE, CHERRYLOG, GLOWLOG]) CLIMB[id] = 1;
export const isLeaf = id => RT[id] === 2;
