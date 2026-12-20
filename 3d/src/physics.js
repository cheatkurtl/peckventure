// ============================================================
//  PECKVENTURE 3D – AABB-Physik gegen die Voxelwelt
// ============================================================
/* global PLATFORM */
import { World } from './world.js';
import { SOLID, WATER } from './blocks.js';

const EPS = 0.001;

export function boxHits(x0, y0, z0, x1, y1, z1, fromAboveY) {
  for (let y = Math.floor(y0); y <= Math.floor(y1 - EPS); y++)
    for (let z = Math.floor(z0); z <= Math.floor(z1 - EPS); z++)
      for (let x = Math.floor(x0); x <= Math.floor(x1 - EPS); x++) {
        const id = World.get(x, y, z);
        if (!SOLID[id]) continue;
        if (id === PLATFORM) { if (fromAboveY == null || fromAboveY < y + 1 - 0.05) continue; }
        return true;
      }
  return false;
}
export function freeAt(e, x, y, z) { return !boxHits(x - e.hw, y, z - e.hw, x + e.hw, y + e.h, z + e.hw, null); }

// e: {x,y,z, vx,vy,vz, hw, h, onGround, stepUp}
export function moveEntity(e, dt) {
  const wasGround = e.onGround;
  e.onGround = false; e.hitX = false; e.hitZ = false; e.hitY = false;
  let dx = e.vx * dt, dy = e.vy * dt, dz = e.vz * dt;
  const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy), Math.abs(dz)) / 0.3));
  dx /= steps; dy /= steps; dz /= steps;
  for (let s = 0; s < steps; s++) {
    // Y
    if (dy) {
      const ny = e.y + dy;
      if (boxHits(e.x - e.hw, ny, e.z - e.hw, e.x + e.hw, ny + e.h, e.z + e.hw, dy < 0 ? e.y : null)) {
        if (dy < 0) { e.y = Math.floor(ny) + 1 + EPS; while (boxHits(e.x - e.hw, e.y, e.z - e.hw, e.x + e.hw, e.y + e.h, e.z + e.hw, e.y + 0.1) && e.y < ny + 2) e.y = Math.floor(e.y) + 1 + EPS; e.onGround = true; }
        else { e.y = Math.ceil(ny + e.h) - 1 - e.h - EPS; }
        e.vy = 0; dy = 0; e.hitY = true;
      } else e.y = ny;
    }
    // X
    if (dx) {
      const nx = e.x + dx;
      if (boxHits(nx - e.hw, e.y, e.z - e.hw, nx + e.hw, e.y + e.h, e.z + e.hw, null)) {
        if (e.stepUp && (wasGround || e.onGround) && !boxHits(nx - e.hw, e.y + 1.02, e.z - e.hw, nx + e.hw, e.y + 1.02 + e.h, e.z + e.hw, null) && boxHits(nx - e.hw, e.y, e.z - e.hw, nx + e.hw, e.y + 1.0, e.z + e.hw, null)) {
          e.y = Math.floor(e.y) + 1 + EPS; e.x = nx; e.stepAnim = (e.stepAnim || 0) + 1;
        } else { e.x = dx > 0 ? Math.floor(nx + e.hw) - e.hw - EPS : Math.ceil(nx - e.hw) + e.hw + EPS; e.vx = 0; dx = 0; e.hitX = true; }
      } else e.x = nx;
    }
    // Z
    if (dz) {
      const nz = e.z + dz;
      if (boxHits(e.x - e.hw, e.y, nz - e.hw, e.x + e.hw, e.y + e.h, nz + e.hw, null)) {
        if (e.stepUp && (wasGround || e.onGround) && !boxHits(e.x - e.hw, e.y + 1.02, nz - e.hw, e.x + e.hw, e.y + 1.02 + e.h, nz + e.hw, null) && boxHits(e.x - e.hw, e.y, nz - e.hw, e.x + e.hw, e.y + 1.0, nz + e.hw, null)) {
          e.y = Math.floor(e.y) + 1 + EPS; e.z = nz; e.stepAnim = (e.stepAnim || 0) + 1;
        } else { e.z = dz > 0 ? Math.floor(nz + e.hw) - e.hw - EPS : Math.ceil(nz - e.hw) + e.hw + EPS; e.vz = 0; dz = 0; e.hitZ = true; }
      } else e.z = nz;
    }
  }
  // Bodenkontakt prüfen (für ruhiges Stehen)
  if (!e.onGround && e.vy <= 0 && boxHits(e.x - e.hw, e.y - 0.03, e.z - e.hw, e.x + e.hw, e.y, e.z + e.hw, e.y)) e.onGround = true;
  // Weltgrenzen
  if (e.y < -10) { e.y = 80; e.vy = 0; }
}

export function inWater(e) { return World.get(Math.floor(e.x), Math.floor(e.y + e.h * 0.4), Math.floor(e.z)) === WATER; }
export function headInWater(x, y, z) { return World.get(Math.floor(x), Math.floor(y), Math.floor(z)) === WATER; }
