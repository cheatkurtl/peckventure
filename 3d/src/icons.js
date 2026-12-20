// ============================================================
//  PECKVENTURE 3D – Item-Icons (Pixel-Icons aus 2D + Iso-Blöcke)
// ============================================================
/* global IT, ICON_MAPS, PAL, UPG, spriteFromMap, mixHex, mkCanvas */
import * as THREE from 'three';
import { TEX } from './blocks.js';
import { blockIcon } from './textures.js';

const cache = {}, texCache = {};
// nach einem Texturpaket-Wechsel: Block-Icons neu zeichnen
export function clearBlockIcons() {
  for (const id in cache) if (IT[id] && IT[id].tile != null) delete cache[id];
  for (const id in texCache) if (IT[id] && IT[id].tile != null) { texCache[id].dispose(); delete texCache[id]; }
}
export function icon(id) {
  if (cache[id]) return cache[id];
  let c;
  if (ICON_MAPS[id]) c = spriteFromMap(ICON_MAPS[id], PAL);
  else if (id.startsWith('upg_')) {
    const [, kind, t] = id.split('_'), U = UPG[kind][+t];
    const map = kind === 'beak' ? ICON_MAPS.beak : kind === 'armor' ? ICON_MAPS.feather : ICON_MAPS.wing;
    c = spriteFromMap(map, Object.assign({}, PAL, { X: U.col, W: mixHex(U.col, '#ffffff', 0.5) }));
  } else if (IT[id] && IT[id].tile != null && TEX[IT[id].tile]) {
    c = blockIcon(TEX[IT[id].tile]);
  } else if (id === 'pilz') {
    c = spriteFromMap(['..RRRR..', '.RWRRWR.', 'RRRRRRRR', '...NN...', '...NN...', '...NN...', '..NNNN..', '........'], Object.assign({}, PAL, { R: '#d8403a', N: '#efe4d0' }));
  } else { const [cc, g] = mkCanvas(8, 8); g.fillStyle = '#f0f'; g.fillRect(2, 2, 4, 4); c = cc; }
  cache[id] = c;
  return c;
}
// Größere, weich umrandete Version als Textur für 3D-Sprites (Drops)
export function iconTexture(id) {
  if (texCache[id]) return texCache[id];
  const src = icon(id);
  const s = 32, [c, g] = mkCanvas(s, s);
  const k = Math.floor((s - 4) / Math.max(src.width, src.height));
  const ox = (s - src.width * k) >> 1, oy = (s - src.height * k) >> 1;
  // dunkler Rand
  g.globalAlpha = 0.85;
  for (const [dx, dy] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) {
    g.drawImage(src, ox + dx, oy + dy, src.width * k, src.height * k);
  }
  g.globalCompositeOperation = 'source-in'; g.fillStyle = '#1a0c06'; g.fillRect(0, 0, s, s);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  g.drawImage(src, ox, oy, src.width * k, src.height * k);
  const t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace;
  texCache[id] = t;
  return t;
}
