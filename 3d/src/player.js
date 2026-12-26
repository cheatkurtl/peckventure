// ============================================================
//  PECKVENTURE 3D – Der Specht: Steuerung, Kamera, Fähigkeiten
// ============================================================
/* global STONE, DEEPROCK, PLANK, mixHex, keys, kp, mouse, Snd, T, IT, BEAKS, ARMORS, WINGS, opts, clamp, lerp,
   TRUNK, ROTWOOD, BIRCH, AIR, LEAVES, TALLGRASS, LOOTNEST, SLEEPNEST, PLATFORM, TORCH, HEARTROOT, AMBER, IRON, CRYSTAL, Prog */
import * as THREE from 'three';
import { World, WY } from './world.js';
import { SOLID, CLIMB, RT, WATER, PINE, OPAQ, CHEST, SHRINE, BERRYBUSH, CACTUS, FLOWER } from './blocks.js';
import { moveEntity, freeAt, boxHits, inWater, headInWater } from './physics.js';
import { G, addItem, removeItem, countItem, toast, floatText, shake, stat, Parts, titleCard } from './state.js';
import { buildWoodpecker } from './models.js';
import { R } from './render.js';
import { MP } from './mp.js';

export const REACH = 3.4;
export const look = { dx: 0, dy: 0 };
export const cam = { yaw: 0, pitch: -0.25, dist: 3.4, fp: false, front: false, fovAdd: 0, cx: 0, cy: 0, cz: 0, bob: 0 };

export function newPlayer() {
  const s = World.spawn;
  const P = {
    x: s[0] + 0.5, y: s[1] + 0.05, z: s[2] + 0.5, vx: 0, vy: 0, vz: 0, hw: 0.2, h: 0.5, stepUp: true, onGround: false,
    yaw: 0, hp: 100, maxhp: 100, sta: 300, food: 20, inv: new Array(40).fill(null), sel: 0,
    beak: 0, armor: 0, wings: 0, cling: null, peckT: 0, peckCd: 0, tongue: null, tongueCd: 0, drumT: 0, drumCd: 0,
    iframes: 0, dead: false, deadT: 0, spawn: s.slice(), gliding: false, flapT: 0, hopT: 0, target: null, swim: false,
  };
  addItem(P.inv, 'larve', 4); addItem(P.inv, 'fackel', 12);
  return P;
}

export function attachModel(P) {
  if (P.model) { G.scene.remove(P.model.root); P.model.dispose(); }
  P.model = buildWoodpecker(P.armor ? mixHex('#1c1a22', ARMORS[P.armor].col, 0.5) : null, BEAKS[P.beak].col);
  if (P.armor) P.model.armorGlow = ARMORS[P.armor].col;
  G.scene.add(P.model.root);
}

const _dir = new THREE.Vector3();
// F5 / V: Ich-Perspektive → hinter dem Specht → von vorn
export function cyclePerspective() {
  if (cam.fp) { cam.fp = false; cam.front = false; }
  else if (!cam.front) cam.front = true;
  else { cam.front = false; cam.fp = true; }
  toast(cam.fp ? 'Ich-Perspektive' : cam.front ? 'Ansicht von vorn' : 'Ansicht von hinten', '#c9e88a');
}
const creative = () => G.mode === 'creative';
export function camDir() { return _dir.set(-Math.sin(cam.yaw) * Math.cos(cam.pitch), Math.sin(cam.pitch), -Math.cos(cam.yaw) * Math.cos(cam.pitch)); }

// Strahl von der Kamera durch das Fadenkreuz → Block / Gegner
export function aim(P) {
  const d = camDir();
  const c = cam.front && !cam.fp ? { x: cam.cx, y: cam.cy, z: cam.cz } : R.camera.position;
  const head = [P.x, P.y + 0.42, P.z];
  const maxD = (cam.fp || cam.front ? 0 : cam.curDist || cam.dist) + REACH + 0.5 + (creative() ? 2 : 0);
  const px0 = Math.floor(P.x), py0 = Math.floor(P.y + 0.1), pz0 = Math.floor(P.z);
  const solid = (id, x, y, z) => id !== AIR && id !== WATER && (SOLID[id] || CLIMB[id] || cam.fp || x !== px0 || z !== pz0 || y !== py0);
  // Was zwischen Kamera und Specht liegt, zählt nicht als Ziel
  const t0 = cam.fp || cam.front ? 0 : Math.max(0, (head[0] - c.x) * d.x + (head[1] - c.y) * d.y + (head[2] - c.z) * d.z - 0.3);
  let hit = World.raycast(c.x + d.x * t0, c.y + d.y * t0, c.z + d.z * t0, d.x, d.y, d.z, maxD - t0, solid);
  if (hit && !hit.face[0] && !hit.face[1] && !hit.face[2]) hit = World.raycast(c.x, c.y, c.z, d.x, d.y, d.z, maxD, solid);
  else if (hit) hit.t += t0;
  let best = null;
  if (hit) {
    const bx = hit.x + 0.5, by = hit.y + 0.5, bz = hit.z + 0.5;
    if (Math.hypot(bx - head[0], by - head[1], bz - head[2]) <= REACH + 0.75 + (creative() ? 2 : 0)) best = { kind: 'block', ...hit };
  }
  // Gegner/Boss
  let bestT = best ? best.t : maxD;
  const tryEnt = (e, cx, cy, cz, rad) => {
    const ox = cx - c.x, oy = cy - c.y, oz = cz - c.z;
    const t = ox * d.x + oy * d.y + oz * d.z;
    if (t < 0 || t > bestT) return;
    const px = c.x + d.x * t - cx, py = c.y + d.y * t - cy, pz = c.z + d.z * t - cz;
    if (px * px + py * py + pz * pz > rad * rad) return;
    if (Math.hypot(cx - head[0], cy - head[1], cz - head[2]) > REACH + rad + 0.3) return;
    bestT = t; best = { kind: 'ent', e, t, x: cx, y: cy, z: cz };
  };
  for (const e of G.enemies) tryEnt(e, e.x, e.y + e.h / 2, e.z, Math.max(e.hw, e.h / 2) + 0.15);
  if (G.boss && G.boss.alive) for (const hb of G.boss.hitboxes()) tryEnt(G.boss, hb[0], hb[1], hb[2], hb[3]);
  return best;
}

// ---------------------------------------------------------
export function playerUpdate(P, dt, uiBlock, hooks) {
  const m = P.model;
  if (P.dead) {
    P.deadT++;
    if (m) m.root.visible = false;
    return;
  }
  const W0 = WINGS[P.wings], BK0 = BEAKS[P.beak];
  const W = { sta: Prog.sta(W0.sta), flap: W0.flap, glide: W0.glide * Prog.glide() };
  const BK = { dmg: Math.round(BK0.dmg * Prog.dmg()), rate: Prog.rate(BK0.rate) };
  const k = keys;
  // Blick
  if (!uiBlock) {
    const sens = (opts.sens3 || 1) * 0.0024;
    cam.yaw -= look.dx * sens; cam.pitch = clamp(cam.pitch - look.dy * sens * (opts.invY3 ? -1 : 1), -1.45, 1.35);
  }
  look.dx = look.dy = 0;
  if (kp.KeyV || kp.F5) cyclePerspective();
  // Doppeltipp-Erkennung (Sprinten mit 2x W, Fliegen mit 2x Leertaste im Kreativmodus)
  const now = performance.now();
  if (!uiBlock && kp.KeyW) { if (now - (P.wTapT || 0) < 300) P.sprint = true; P.wTapT = now; }
  if (!uiBlock && (keys.ControlLeft || keys.ControlRight) && k.KeyW) P.sprint = true;
  if (!k.KeyW || uiBlock || P.cling || P.swim) P.sprint = false;
  if (creative()) {
    if (!uiBlock && kp.Space) { if (now - (P.spaceTapT || 0) < 300) { P.fly = !P.fly; P.spaceTapT = 0; if (P.fly) { P.cling = null; P.vy = Math.max(P.vy, 2); } } else P.spaceTapT = now; }
    P.sta = W.sta;
  } else P.fly = false;
  cam.fovAdd += ((P.sprint ? 8 : 0) + (P.dashT > 0 ? 10 : 0) + (P.diving ? 14 : 0) + (P.fly && P.sprint ? 4 : 0) - cam.fovAdd) * 0.15;
  if (mouse.wheel && keys.ShiftLeft) { cam.dist = clamp(cam.dist + mouse.wheel * 0.4, 1.6, 7); mouse.wheel = 0; }
  // Eingabe relativ zur Kamera
  let ix = 0, iz = 0;
  if (!uiBlock) { if (k.KeyW) iz -= 1; if (k.KeyS) iz += 1; if (k.KeyA) ix -= 1; if (k.KeyD) ix += 1; }
  const fx = -Math.sin(cam.yaw), fz = -Math.cos(cam.yaw), rx = Math.cos(cam.yaw), rz = -Math.sin(cam.yaw);
  let mx = fx * -iz + rx * ix, mz = fz * -iz + rz * ix;
  const ml = Math.hypot(mx, mz); if (ml > 0) { mx /= ml; mz /= ml; }
  P.swim = inWater(P);
  const jumpP = !uiBlock && kp.Space, jumpH = !uiBlock && k.Space;

  // ---------- Ausweichrolle (R) und Sturzflug (C) ----------
  if (P.dodge > 0) P.dodge--;
  if (P.dashCd > 0) P.dashCd--;
  if (!uiBlock && kp.KeyR && !P.cling && !P.fly && !(P.dashCd > 0)) {
    const cost = Prog.dashCost();
    if (P.sta >= cost) {
      const dx = ml > 0 ? mx : Math.sin(P.yaw), dz = ml > 0 ? mz : Math.cos(P.yaw);
      P.sta -= cost; P.dashT = 11; P.dodge = 20; P.dashCd = 34; P.dashX = dx; P.dashZ = dz; P.yaw = Math.atan2(dx, dz); P.diving = false;
      if (!P.onGround) P.vy = Math.max(P.vy, 1.2);
      Snd.play('dash'); stat('dashes'); Parts.burst(P.x, P.y + 0.2, P.z, '#f4f1e8', 8, 2, { grav: 2 });
    } else if (!P.failT) { toast('Zu erschöpft für eine Rolle.', '#ffb070'); P.failT = 60; }
  }
  if (!uiBlock && kp.KeyC && !P.onGround && !P.swim && !P.fly && !P.cling && !P.diving && P.drumT <= 0) { P.diving = true; P.diveY = P.y; P.vy = Math.min(P.vy, -13); P.dashT = 0; Snd.play('dive'); }
  if (P.diving && (P.swim || P.fly || P.cling)) P.diving = false;

  // ---------- Festkrallen am Stamm ----------
  if (P.fly) { /* fliegt */ }
  else if (!P.cling && !P.onGround && P.drumT <= 0 && !P.diving && !(P.dashT > 0)) tryCling(P, mx, mz, k.KeyW && !uiBlock);
  else if (!P.cling && P.onGround && ml > 0 && !uiBlock && k.KeyW) tryCling(P, mx, mz, true, true);
  if (P.cling) {
    const C = P.cling;
    const tx = -C.nz, tz = C.nx; // Tangente
    let up = 0, side = 0;
    if (!uiBlock) { if (k.KeyW) up += 1; if (k.KeyS) up -= 1; if (k.KeyD) side += 1; if (k.KeyA) side -= 1; }
    // Rechts/links relativ zur Blickrichtung auf den Stamm
    P.vx = 0; P.vz = 0;
    P.vy = up > 0 ? 2.4 : up < 0 ? -1.8 : 0;
    if (P.drumT > 0) P.vy = 0;
    const sideSpd = 1.6 * side;
    P.vx = tx * sideSpd; P.vz = tz * sideSpd;
    moveEntity(P, dt);
    P.sta = Math.min(W.sta, P.sta + W.sta * 0.008);
    // noch am Stamm? Prüfen auf Brusthöhe
    const bx = Math.floor(P.x - C.nx * 0.5), bz = Math.floor(P.z - C.nz * 0.5);
    const yy = Math.floor(P.y + 0.25);
    const still = CLIMB[World.get(bx, yy, bz)] || CLIMB[World.get(bx, yy - 1, bz)] || CLIMB[World.get(bx, Math.floor(P.y + 0.45), bz)];
    // um die Ecke klettern
    if (!still && side !== 0) {
      const nbx = Math.floor(P.x - C.nx * 0.5 - tx * side * 0.6), nbz = Math.floor(P.z - C.nz * 0.5 - tz * side * 0.6);
      if (CLIMB[World.get(nbx, yy, nbz)]) { /* weiter entlang */ }
    }
    if (!still) {
      if (up > 0) { // oben drüber
        P.vy = 5.5; P.vx = -C.nx * 1.5; P.vz = -C.nz * 1.5; P.cling = null; Snd.play('jump');
      } else if (side !== 0) {
        // um den Stamm herum: neue Fläche ist die Seite in Laufrichtung
        const nnx = tx * side, nnz = tz * side;
        const cx0 = Math.floor(P.x - C.nx * 0.5 - nnx * 0.0), cz0 = Math.floor(P.z - C.nz * 0.5 - nnz * 0.0);
        void cx0; void cz0;
        const obx = C.bx, obz = C.bz;
        if (CLIMB[World.get(obx, yy, obz)]) {
          C.nx = nnx; C.nz = nnz;
          P.x = obx + 0.5 + C.nx * (0.5 + P.hw + 0.02); P.z = obz + 0.5 + C.nz * (0.5 + P.hw + 0.02);
        } else P.cling = null;
      } else P.cling = null;
    } else { C.bx = bx; C.bz = bz; }
    if (P.cling) {
      if (P.onGround && up < 0) P.cling = null;
      P.yaw = Math.atan2(-C.nx, -C.nz);
      if (jumpP) { // abspringen
        P.cling = null; P.vy = 5.2; P.vx = C.nx * 3.5; P.vz = C.nz * 3.5; P.yaw = Math.atan2(C.nx, C.nz); Snd.play('flap');
      }
    }
    if (P.cling && P.drumCd <= 0 && kp.KeyF && !uiBlock) startDrum(P, hooks);
  } else {
    // ---------- Laufen, Springen, Flattern, Gleiten ----------
    const spd = (P.onGround ? 3.4 : (P.gliding ? 4.6 * (2 - Prog.glide()) : 3.0)) * (P.sprint ? 1.4 : 1) * Prog.speed();
    const acc = P.onGround ? 0.25 : 0.08;
    P.vx = lerp(P.vx, mx * spd, acc); P.vz = lerp(P.vz, mz * spd, acc);
    if (P.dashT > 0) { P.dashT--; const v = 5 + P.dashT * 0.75; P.vx = P.dashX * v; P.vz = P.dashZ * v; if (G.frame % 2) Parts.add(P.x, P.y + 0.2, P.z, 0, 0.3, 0, '#ffffff', 0.05, 16, { grav: 0 }); }
    if (P.fly) {
      // Kreativ: freies Fliegen, Leertaste hoch, Shift runter
      const fs = P.sprint ? 12 : 6.5;
      P.vx = lerp(P.vx, mx * fs, 0.2); P.vz = lerp(P.vz, mz * fs, 0.2);
      const up = (!uiBlock && jumpH ? 1 : 0) - (!uiBlock && (keys.ShiftLeft || keys.ShiftRight) ? 1 : 0);
      P.vy = lerp(P.vy, up * 6.5, 0.3);
    } else if (P.swim) {
      // Vögel schwimmen oben: Auftrieb bis der Kopf über Wasser ist; Shift taucht
      const dive = keys.ShiftLeft || keys.ShiftRight || keys.KeyC;
      const under = World.get(Math.floor(P.x), Math.floor(P.y + 0.32), Math.floor(P.z)) === WATER;
      if (dive) P.vy -= 10 * dt; else P.vy += (under ? 16 : -8) * dt;
      P.vy *= 0.9; P.vy = clamp(P.vy, -2.6, 3);
      if (jumpP && !under) { P.vy = 6.2; Snd.play('flap'); Parts.burst(P.x, P.y + 0.2, P.z, '#cfe8ff', 8, 1.6, { grav: 6 }); }
      P.vx *= 0.95; P.vz *= 0.95;
    } else if (P.diving) {
      P.vy = Math.max(-26, P.vy - 46 * dt);
      if (G.frame % 2) Parts.add(P.x + (Math.random() - 0.5) * 0.3, P.y + 0.5, P.z + (Math.random() - 0.5) * 0.3, 0, 1, 0, '#e8f4ff', 0.04, 14, { grav: 0 });
    } else {
      P.vy -= 21 * dt;
    }
    if (jumpP && !P.swim && !P.fly) {
      if (P.diving) { /* im Sturzflug kein Flattern */ }
      else if (P.onGround) { P.vy = 6.6 * Prog.jump(); Snd.play('jump'); P.hopT = 0; }
      else if (P.sta >= W.flap) { P.vy = Math.max(P.vy, 5.8); P.sta -= W.flap; P.flapT = 14; Snd.play('flap'); stat('flaps'); Parts.burst(P.x, P.y + 0.3, P.z, '#ffffff', 3, 1.2, { grav: 2, size: 0.04 }); }
      else { if (!P.failT) { toast('Zu erschöpft zum Flattern.', '#ffb070'); P.failT = 60; } }
    }
    P.gliding = !P.fly && !P.onGround && !P.swim && !P.diving && jumpH && P.vy < 0 && P.flapT <= 0;
    if (P.gliding) { P.vy = Math.max(P.vy, -1.5 * W.glide); P.sta = Math.min(W.sta, P.sta + 0.15); }   // Gleiten erholt
    P.vy = Math.max(P.vy, -26);
    const vyBefore = P.vy;
    moveEntity(P, dt);
    if (P.fly && P.onGround && !jumpH) P.fly = false;
    if (P.diving && P.onGround) { P.diving = false; hooks.slam(P, Math.max(0, P.diveY - P.y), BK.dmg); }
    else if (P.onGround && vyBefore < -15) { hurtPlayer(P, Math.max(1, Math.round((-vyBefore - 15) * 4 * Prog.fall())), null); }
    if (P.onGround || P.swim) P.sta = Math.min(W.sta, P.sta + W.sta * 0.009);
    if (ml > 0.1) P.yaw = Math.atan2(mx, mz);
    if (ml > 0.1 && P.onGround) {
      P.hopT++;
      if (P.hopT % 9 === 4) { const g = World.get(Math.floor(P.x), Math.floor(P.y - 0.05), Math.floor(P.z)); Snd.play('step', g === STONE || g === DEEPROCK || g === PLANK ? 1 : 0); }
    }
  }
  if (P.flapT > 0) P.flapT--;
  if (P.failT > 0) P.failT--;
  if (P.iframes > 0) P.iframes--;
  if (P.peckCd > 0) P.peckCd--;
  if (P.peckT > 0) P.peckT--;
  if (P.tongueCd > 0) P.tongueCd--;
  if (P.drumCd > 0) P.drumCd--;
  if (P.drumT > 0) { P.drumT--; if (P.drumT % 4 === 0) { Snd.play('peckWood'); P.peckT = 3; } }

  // Hotbar
  if (!uiBlock || hooks.invOpen) {
    for (let i = 0; i < 10; i++) if (kp['Digit' + ((i + 1) % 10)]) P.sel = i;
    if (mouse.wheel && !keys.ShiftLeft && !hooks.invOpen) { P.sel = (P.sel + (mouse.wheel > 0 ? 1 : 9)) % 10; }
  }

  // ---------- Zielen, Picken, Setzen ----------
  P.target = uiBlock ? null : aim(P);
  const tg = P.target;
  if (!uiBlock && mouse.l && P.peckCd <= 0 && P.drumT <= 0) {
    P.peckCd = BK.rate; P.peckT = 6;
    if (tg && tg.kind === 'ent') {
      // vier Treffer in Folge: der vierte ist ein Wuchtpick
      P.hitN = G.frame - (P.hitF || 0) < 70 ? (P.hitN || 0) + 1 : 1; P.hitF = G.frame;
      const heavy = P.hitN % 4 === 0;
      hooks.hitEnemy(tg.e, heavy ? Math.round(BK.dmg * 1.8) : BK.dmg, P);
      Snd.play(heavy ? 'crit' : 'peck');
      if (heavy) { shake(0.18); G.hitStop = Math.max(G.hitStop || 0, 3); Parts.burst(tg.x, tg.y, tg.z, '#ffe27a', 10, 4, { glow: true }); }
    } else if (tg && tg.kind === 'block' && creative()) {
      if (tg.id !== WATER && !(tg.y <= 0)) { P.peckCd = 6; breakBlock(P, tg.x, tg.y, tg.z, Object.assign({}, hooks, { spawnDrop() {}, lootNest() {} })); }
    } else if (tg && tg.kind === 'block') {
      peckBlock(P, tg, hooks);
    } else Snd.play('peck');
  }
  const slot = P.inv[P.sel], it = slot && IT[slot.id];
  if (!uiBlock && mouse.rp) {
    if (tg && tg.kind === 'block' && tg.id === SLEEPNEST) hooks.sleep(tg);
    else if (tg && tg.kind === 'block' && tg.id === CHEST && !(keys.ShiftLeft || keys.ShiftRight) && hooks.openChest) hooks.openChest(tg);
    else if (tg && tg.kind === 'block' && tg.id === SHRINE) hooks.shrine(tg);
    else if (tg && tg.kind === 'block' && tg.id === LOOTNEST) { breakBlock(P, tg.x, tg.y, tg.z, hooks); }
    else if (it && it.tile != null && tg && tg.kind === 'block') {
      const px = tg.x + tg.face[0], py = tg.y + tg.face[1], pz = tg.z + tg.face[2];
      if (tryPlace(P, px, py, pz, it.tile) && !creative()) { slot.n--; if (!slot.n) P.inv[P.sel] = null; }
    } else if (it && it.tile == null) hooks.useItem(P, slot, it);
  }
  // ---------- Zunge ----------
  if (!uiBlock && (kp.KeyQ || mouse.mp) && !P.tongue && P.tongueCd <= 0) {
    const d = camDir();
    P.tongue = { dx: d.x, dy: d.y, dz: d.z, len: 0, out: true, grab: null, done: false };
    P.tongueCd = 30; Snd.play('tongue');
  }
  if (P.tongue) tongueUpdate(P, hooks);

  // Licht unter Wasser
  R.uniforms.uUnder.value = headInWater(cam.cx, cam.cy, cam.cz) ? 1 : 0;
}

function tryCling(P, mx, mz, wantW, fromGround) {
  // nächste kletterbare Fläche in Bewegungs-/Blickrichtung
  const yy = Math.floor(P.y + 0.25);
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let best = null, bd = 1e9;
  for (const [dx, dz] of dirs) {
    const bx = Math.floor(P.x) + dx, bz = Math.floor(P.z) + dz;
    if (!CLIMB[World.get(bx, yy, bz)] && !CLIMB[World.get(bx, yy + 1, bz)]) continue;
    // Abstand von Spieler zur Fläche
    const face = dx ? (dx > 0 ? bx - P.x : P.x - (bx + 1)) : (dz > 0 ? bz - P.z : P.z - (bz + 1));
    if (face > P.hw + 0.12) continue;
    const toward = (mx * dx + mz * dz);
    const f = Math.sin(P.yaw) * dx + Math.cos(P.yaw) * dz;
    if (!(toward > 0.3 || (wantW && f > 0.4) || (!fromGround && toward > 0.1))) continue;
    if (face < bd) { bd = face; best = [dx, dz, bx, bz]; }
  }
  if (!best) return;
  const [dx, dz, bx, bz] = best;
  P.cling = { nx: -dx, nz: -dz, bx, bz };
  if (dx) P.x = dx > 0 ? bx - P.hw - 0.02 : bx + 1 + P.hw + 0.02;
  if (dz) P.z = dz > 0 ? bz - P.hw - 0.02 : bz + 1 + P.hw + 0.02;
  // mittig auf die Fläche rutschen
  if (dx) P.z = lerp(P.z, bz + 0.5, 0.5); else P.x = lerp(P.x, bx + 0.5, 0.5);
  P.vx = P.vz = 0; P.vy = 0; P.gliding = false;
  stat('climbed'); G.stats.climbedOnce = 1;
}

function startDrum(P, hooks) {
  P.drumT = 44; P.drumCd = 300; shake(0.25);
  hooks.drumShock(P);
}

// ---------- Blöcke ----------
export function peckBlock(P, tg, hooks) {
  const BK = BEAKS[P.beak];
  const t = T[tg.id];
  if (tg.id === WATER) return;
  if (t.tier > BK.tier) { Snd.play('clank'); if (!P.failT) { toast('Zu hart! Du brauchst einen besseren Schnabel.', '#ff9c7a'); P.failT = 90; } Parts.burst(tg.x + 0.5 + tg.face[0] * 0.5, tg.y + 0.5 + tg.face[1] * 0.5, tg.z + 0.5 + tg.face[2] * 0.5, '#ffe9a0', 4, 2, { glow: true, size: 0.03 }); return; }
  const i = World.idx(tg.x, tg.y, tg.z);
  const d = (World.dmg.get(i) || 0) + BK.pow;
  const wood = t.wood || CLIMB[tg.id];
  Snd.play(wood ? 'peckWood' : (t.hard >= 5 ? 'clank' : 'dig'));
  const col = t.map || '#8a7a6a';
  Parts.burst(tg.x + 0.5 + tg.face[0] * 0.52, tg.y + 0.5 + tg.face[1] * 0.52, tg.z + 0.5 + tg.face[2] * 0.52, col, 4, 2.2);
  if (d >= t.hard) { World.dmg.delete(i); breakBlock(P, tg.x, tg.y, tg.z, hooks); }
  else World.dmg.set(i, d);
  G.dmgDirty = true;
}

export function breakBlock(P, x, y, z, hooks, silent) {
  const id = World.get(x, y, z);
  if (!id || id === WATER) return;
  const t = T[id];
  World.set(x, y, z, AIR);
  stat('broke');
  if (t.wood || CLIMB[id]) { stat('wood'); Prog.event('wood'); }
  const ore = id === AMBER ? 4 : id === IRON ? 6 : id === CRYSTAL ? 9 : 0;
  if (ore && !creative()) { Prog.gain(ore); Prog.event('ore', id); }
  if (id === FLOWER) Prog.event('flower');
  if (!silent) {
    Snd.play(RT[id] === 2 ? 'leaves' : 'break');
    Parts.burst(x + 0.5, y + 0.5, z + 0.5, t.map || '#8a7a6a', 14, 3.5);
  }
  if (id === CHEST) {
    // Inhalt fällt heraus
    const k = World.chestKey(x, y, z), inv = World.chests[k];
    if (inv) for (const s of inv) if (s) hooks.spawnDrop(s.id, s.n, x + 0.5, y + 0.5, z + 0.5);
    delete World.chests[k];
    if (hooks.chestChanged) hooks.chestChanged(k);
  }
  if (t.drop === 'LOOT') hooks.lootNest(x, y, z);
  else if (t.drop) hooks.spawnDrop(t.drop, id === BERRYBUSH ? 3 : id === CACTUS ? 1 : ore && Prog.dbl(true) ? 2 : 1, x + 0.5, y + 0.5, z + 0.5);
  else if (RT[id] === 3 && id === TALLGRASS && Math.random() < 0.08) hooks.spawnDrop('beere', 1, x + 0.5, y + 0.5, z + 0.5);
  if (id === LEAVES && Math.random() < 0.07) hooks.spawnDrop('haselnuss', 1, x + 0.5, y + 0.5, z + 0.5);
  // Pflanzen über dem Block fallen mit
  const above = World.get(x, y + 1, z);
  if (RT[above] === 3 || above === TORCH) breakBlock(P, x, y + 1, z, hooks, true);
  // Baum fällen: Stamm an der Wurzel gepickt
  if (CLIMB[id] && !World.structsNear(x, z, 7).some(s => s.type === 'riese' || s.type === 'dorf') && SOLID[World.get(x, y - 1, z)] && !CLIMB[World.get(x, y - 1, z)]) fellTree(x, y + 1, z, hooks);
}

function fellTree(x, y, z, hooks) {
  const seen = new Set();
  let wood = 0, leaves = 0, n = 0;
  const key = (a, b, c) => (a * 1024 + c) * 128 + b;
  const N6 = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  // 1) Stamm und Äste (nur Holz), Breitensuche
  const woodCells = [], seenW = new Set();
  let q = [[x, y, z]];
  for (let qi = 0; qi < q.length && woodCells.length < 400; qi++) {
    const [cx, cy, cz] = q[qi];
    const k = key(cx, cy, cz);
    if (seenW.has(k)) continue; seenW.add(k);
    if (Math.abs(cx - x) > 7 || Math.abs(cz - z) > 7 || cy < y - 1) continue;
    const id = World.get(cx, cy, cz);
    if (id === LOOTNEST) { hooks.lootNest(cx, cy, cz); continue; }
    if (!CLIMB[id]) continue;
    woodCells.push([cx, cy, cz]);
    for (const [dx, dy, dz] of N6) q.push([cx + dx, cy + dy, cz + dz]);
    // diagonale Äste mitnehmen
    for (const dx of [-1, 0, 1]) for (const dz of [-1, 0, 1]) if (dx || dz) q.push([cx + dx, cy + 1, cz + dz]);
  }
  for (const [cx, cy, cz] of woodCells) { World.raw(cx, cy, cz, AIR); wood++; n++; seen.add(key(cx, cy, cz)); }
  MP.queueCells(woodCells, AIR);
  // 2) Laub in der Nähe des Holzes (bis 4 Schritte)
  q = woodCells.map(c => [c[0], c[1], c[2], 0]);
  for (let qi = 0; qi < q.length && leaves < 700; qi++) {
    const [cx, cy, cz, d] = q[qi];
    for (const [dx, dy, dz] of N6) {
      const nx = cx + dx, ny = cy + dy, nz = cz + dz, k = key(nx, ny, nz);
      if (seen.has(k)) continue; seen.add(k);
      const id = World.get(nx, ny, nz);
      if (id === LOOTNEST) { hooks.lootNest(nx, ny, nz); continue; }
      if (RT[id] !== 2 || d >= 4) continue;
      World.raw(nx, ny, nz, AIR); leaves++; n++; MP.queueBlock(nx, ny, nz, AIR);
      if (Math.random() < 0.06) Parts.burst(nx + 0.5, ny + 0.5, nz + 0.5, T[id].map, 2, 1.5, { grav: 1.2, drag: 0.95, life: 80 });
      q.push([nx, ny, nz, d + 1]);
    }
  }
  if (!n) return;
  // Licht und Meshes in der Umgebung erneuern
  World.relight(x, y + 6, z);
  for (let dy = -1; dy < 26; dy += 8) for (let dz = -8; dz <= 8; dz += 8) for (let dx = -8; dx <= 8; dx += 8) World.markDirty(x + dx, y + dy, z + dz);
  if (wood) hooks.spawnDrop('holz', wood, x + 0.5, y + 0.5, z + 0.5);
  if (leaves > 4) hooks.spawnDrop('laub', Math.min(24, Math.ceil(leaves / 12)), x + 0.5, y + 1.5, z + 0.5);
  if (Math.random() < 0.3) hooks.spawnDrop('harz', 1 + (Math.random() * 2 | 0), x + 0.5, y + 0.5, z + 0.5);
  Snd.play('break'); shake(0.3);
  floatText(x + 0.5, y + 1.5, z + 0.5, 'Baum gefällt! +' + wood + ' Holz', '#ffe08a');
  stat('felled'); Prog.event('fell'); Prog.gain(4);
}

export function tryPlace(P, x, y, z, tile) {
  if (!World.inside(x, y, z)) return false;
  const cur = World.get(x, y, z);
  if (cur !== AIR && cur !== WATER && cur !== TALLGRASS) return false;
  if (SOLID[tile] && boxHits(x, y, z, x + 1, y + 1, z + 1) === false) {
    // Spieler darf nicht im Block stehen
    if (P.x + P.hw > x && P.x - P.hw < x + 1 && P.y + P.h > y && P.y < y + 1 && P.z + P.hw > z && P.z - P.hw < z + 1) return false;
  }
  if (RT[tile] === 3 || tile === TORCH) { if (!SOLID[World.get(x, y - 1, z)]) return false; }
  if (Math.hypot(x + 0.5 - P.x, y + 0.5 - P.y, z + 0.5 - P.z) > REACH + 1.2) return false;
  World.set(x, y, z, tile);
  Snd.play('place'); stat('placed'); Prog.event('place');
  if (tile === SLEEPNEST) { P.spawn = [x, y + 1, z]; G.stats.nest = 1; toast('Schlafhöhle gebaut: Hier wachst du künftig auf.', '#ffe08a'); }
  return true;
}

// ---------- Zunge ----------
function tongueUpdate(P, hooks) {
  const tg = P.tongue, max = 6 * Prog.tongue();
  const hx = P.x + Math.sin(P.yaw) * 0.3, hy = P.y + 0.45, hz = P.z + Math.cos(P.yaw) * 0.3;
  if (tg.out) {
    tg.len += 0.75;
    const ex = hx + tg.dx * tg.len, ey = hy + tg.dy * tg.len, ez = hz + tg.dz * tg.len;
    // Gegenstände greifen
    for (const d of G.drops) if (!d.held && Math.hypot(d.x - ex, d.y - ey, d.z - ez) < 0.7) { d.held = true; tg.grab = d; tg.out = false; break; }
    // Gegner treffen
    if (!tg.grab) for (const e of G.enemies) if (Math.hypot(e.x - ex, e.y + e.h / 2 - ey, e.z - ez) < Math.max(0.5, e.hw + 0.2)) { hooks.hitEnemy(e, Math.round((6 + P.beak * 3) * Prog.tongueDmg()), P, true); stat('tongue'); tg.out = false; break; }
    // Blöcke lecken
    const id = World.get(Math.floor(ex), Math.floor(ey), Math.floor(ez));
    if (tg.out && (SOLID[id] || CLIMB[id])) {
      tg.out = false;
      let got = null;
      if (id === ROTWOOD && Math.random() < 0.45) got = 'larve';
      else if ((id === TRUNK || id === BIRCH || id === PINE) && Math.random() < 0.22) got = 'harz';
      if (got) {
        stat('tongue'); if (got === 'larve') G.stats.licked = 1;
        const d = hooks.spawnDrop(got, 1, ex - tg.dx * 0.3, ey - tg.dy * 0.3, ez - tg.dz * 0.3);
        d.held = true; tg.grab = d;
        floatText(ex, ey + 0.3, ez, got === 'larve' ? 'Larve!' : 'Harz!', '#ffe08a');
      }
    }
    if (tg.len >= max) tg.out = false;
  } else {
    tg.len -= 0.9;
    if (tg.grab) { const ex = hx + tg.dx * tg.len, ey = hy + tg.dy * tg.len, ez = hz + tg.dz * tg.len; tg.grab.x = ex; tg.grab.y = ey; tg.grab.z = ez; }
    if (tg.len <= 0) { if (tg.grab) { tg.grab.held = false; tg.grab.x = P.x; tg.grab.y = P.y + 0.3; tg.grab.z = P.z; tg.grab.magnet = true; } P.tongue = null; }
  }
  tg.hx = hx; tg.hy = hy; tg.hz = hz;
}

// ---------- Hunger ----------
// Sättigung 0..20: sinkt langsam (schneller beim Sprinten, Fliegen und Picken).
// Satt (über 14) heilt man von selbst, bei 0 verliert man Leben, aber höchstens bis 10.
export function hungerUpdate(P, dt) {
  if (P.food == null) P.food = 20;
  if (P.dead || creative() || G.sleepT > 0) return;
  if (Prog.regen() && P.hp < P.maxhp && P.food > 0) P.hp = Math.min(P.maxhp, P.hp + Prog.regen() * dt);
  let rate = 1 / 55;
  if (P.sprint) rate += 1 / 30;
  if (!P.onGround && !P.cling && !P.swim) rate += 1 / 70;
  if (P.peckT > 0) rate += 1 / 90;
  P.food = Math.max(0, P.food - rate * dt);
  if (P.food > 14 && P.hp < P.maxhp) { P.hp = Math.min(P.maxhp, P.hp + 1.5 * dt); P.food = Math.max(0, P.food - 0.05 * dt); }
  if (P.food <= 0) {
    P.starveT = (P.starveT || 0) + dt;
    if (P.starveT > 4) { P.starveT = 0; if (P.hp > 10) { P.hp = Math.max(10, P.hp - 3); floatText(P.x, P.y + 0.9, P.z, '-3', '#ff6a5a'); G.flash = 0.25; Snd.play('hurt'); } }
  }
  const warn = P.food < 5;
  if (warn && !P.hungerWarned) { P.hungerWarned = true; toast('Du hast Hunger! Iss etwas (Rechtsklick mit Essen).', '#ffb070'); }
  if (P.food > 8) P.hungerWarned = false;
}

// ---------- Schaden ----------
// Todesursachen – die Meldung beim Sterben richtet sich danach
const FALL_MSG = ['Du bist vom Ast gefallen...', 'Zu tief gestürzt. Flügel auf (Leertaste) bremst!', 'Der Waldboden war härter als gedacht.', 'Ein Specht fliegt besser, als er fällt.'];
const ENEMY_MSG = ['%s hat dich erwischt.', 'Von %s besiegt.', '%s war diesmal schneller.', 'Bei %s hattest du keine Chance.'];
const ART = { 'Borkenkäfer': 'einem Borkenkäfer', 'Käferbrut': 'der Käferbrut', 'Wespe': 'einer Wespe', 'Fledermaus': 'einer Fledermaus', 'Natter': 'einer Natter', 'Marder': 'einem Marder', 'Höhlenspinne': 'einer Höhlenspinne', 'Sperber': 'einem Sperber' };
const NOM = { 'Borkenkäfer': 'Ein Borkenkäfer', 'Käferbrut': 'Die Käferbrut', 'Wespe': 'Eine Wespe', 'Fledermaus': 'Eine Fledermaus', 'Natter': 'Eine Natter', 'Marder': 'Ein Marder', 'Höhlenspinne': 'Eine Höhlenspinne', 'Sperber': 'Ein Sperber' };
// Chat-Zeile für Mitspieler: "<Name> wurde von einem Marder besiegt."
export function deathChat(cause) {
  if (!cause || cause.kind === 'fall') return 'ist abgestürzt.';
  if (cause.kind === 'boss') return 'wurde von ' + cause.name + ' besiegt.';
  if (cause.kind === 'enemy') return 'wurde von ' + (ART[cause.name] || cause.name) + ' besiegt.';
  if (cause.kind === 'proj') return 'wurde getroffen und ist gestorben.';
  return 'ist gestorben.';
}
function deathMessage(cause) {
  const pickOne = a => a[Math.floor(Math.random() * a.length)];
  if (!cause || cause.kind === 'fall') return pickOne(FALL_MSG);
  if (cause.kind === 'boss') return pickOne([cause.name + ' hat dich besiegt.', 'Besiegt von ' + cause.name + '. Versuch es nochmal!', cause.name + ' war zu stark – rüste dich besser aus.']);
  if (cause.kind === 'proj') return cause.name ? 'Getroffen von ' + cause.name + '.' : 'Ein Geschoss hat dich erwischt.';
  if (cause.kind === 'enemy') {
    const t = pickOne(ENEMY_MSG), n = cause.name;
    return t.startsWith('%s') ? t.replace('%s', NOM[n] || n) : t.replace('%s', ART[n] || n);
  }
  if (cause.kind === 'player') return cause.name + ' hat dich gepickt.';
  if (cause.kind === 'cmd') return 'Du hast dich aus der Welt verabschiedet.';
  return 'Du bist ohnmächtig geworden...';
}
export function hurtPlayer(P, dmg, src, cause) {
  if (P.dead || P.iframes > 0 || G.sleepT > 0 || creative()) return;
  if (P.dodge > 0 && src) { if (!(P.dodgeMsg > G.frame)) { P.dodgeMsg = G.frame + 40; floatText(P.x, P.y + 0.9, P.z, 'Ausgewichen!', '#a8e8ff'); stat('dodged'); Prog.event('dodge'); } return; }
  if (!cause) cause = src && src.n && src.type ? { kind: 'enemy', name: src.n } : src ? { kind: 'proj' } : { kind: 'fall' };
  P.lastCause = cause;
  const def = ARMORS[P.armor].def;
  dmg = Math.max(1, Math.round(dmg * (1 - def / (def + 25)) * Prog.taken()));
  P.hp -= dmg; P.iframes = 45;
  floatText(P.x, P.y + 0.9, P.z, '-' + dmg, '#ff6a5a');
  Snd.play('hurt'); shake(0.35); G.flash = 0.35;
  if (src) { const dx = P.x - src.x, dz = P.z - src.z, l = Math.hypot(dx, dz) || 1; P.vx = dx / l * 5; P.vz = dz / l * 5; P.vy = 3.5; P.cling = null; }
  Parts.burst(P.x, P.y + 0.3, P.z, '#d33a2c', 8, 2.5);
  if (P.hp <= 0) killPlayer(P);
}
export function killPlayer(P) {
  P.deathMsg = deathMessage(P.lastCause);
  P.hp = 0; P.dead = true; P.deadT = 0; P.cling = null; P.tongue = null; P.diving = false; P.dashT = 0;
  Snd.play('fail'); stat('deaths');
  Parts.burst(P.x, P.y + 0.3, P.z, '#1c1a22', 20, 3); Parts.burst(P.x, P.y + 0.3, P.z, '#f4f1e8', 10, 3);
}
export function respawn(P) {
  let s = P.spawn;
  if (World.get(s[0], s[1] - 1, s[2]) !== SLEEPNEST || !freeAt(P, s[0] + 0.5, s[1], s[2] + 0.5)) {
    if (World.get(s[0], s[1] - 1, s[2]) !== SLEEPNEST && (s[0] !== World.spawn[0] || s[2] !== World.spawn[2])) toast('Deine Schlafhöhle ist verschwunden.', '#ffb070');
    s = World.spawn;
    s = [s[0], World.topSolid(s[0], s[2]) + 1, s[2]];
  }
  P.x = s[0] + 0.5; P.y = s[1] + 0.05; P.z = s[2] + 0.5; P.vx = P.vy = P.vz = 0;
  P.hp = P.maxhp; P.sta = Prog.sta(WINGS[P.wings].sta); P.dead = false; P.iframes = 120; P.food = 20;
  if (P.model) P.model.root.visible = true;
  titleCard('Neuer Versuch', 'Du wachst auf, etwas zerzaust.', '#f3e3c3');
}

// ---------------------------------------------------------
//  Modell animieren & Kamera
// ---------------------------------------------------------
export function playerVisual(P, dt, remote) {
  const M = P.model; if (!M) return;
  const r = M.root, p = M.p;
  r.visible = remote ? !P.dead : !P.dead && !(cam.fp && !P.cling) && !(P.iframes > 0 && P.iframes < 44 && (P.iframes >> 2) % 2 === 0);
  r.position.set(P.x, P.y, P.z);
  // Kamera sehr nah (Wand dahinter): Specht durchsichtig machen
  const fade = remote || cam.fp ? 1 : clamp((cam.curDist - 0.55) / 0.9, 0.12, 1);
  if (fade !== M.fade) {
    M.fade = fade;
    for (const m of M.mats) { m.transparent = fade < 1; m.opacity = fade; m.depthWrite = fade >= 1; m.needsUpdate = true; }
  }
  // weiche Drehung
  let dy = P.yaw - r.rotation.y; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
  r.rotation.y += dy * (P.cling ? 0.5 : 0.22);
  const t = G.frame;
  // Grundpose
  p.body.rotation.set(0, 0, 0); p.body.position.set(0, 0.18, 0);
  p.head.rotation.set(0, 0, 0); p.head.position.set(0, 0.26, 0.2);
  p.tail.rotation.set(0.25, 0, 0);
  p.wingL.rotation.set(0, 0, 0); p.wingR.rotation.set(0, 0, 0);
  p.legL.visible = p.legR.visible = true; p.legL.rotation.set(0, 0, 0); p.legR.rotation.set(0, 0, 0);
  const peck = P.peckT > 0 ? Math.sin((P.peckT / 6) * Math.PI) : 0;
  if (P.cling) {
    // aufrecht am Stamm, Schwanz stützt
    p.body.rotation.x = -1.25; p.body.position.set(0, 0.24, -0.02);
    p.head.rotation.x = 1.15 - peck * 0.5; p.head.position.z = 0.2 + peck * 0.06;
    p.tail.rotation.x = 0.35;
    p.legL.rotation.x = -1.3; p.legR.rotation.x = -1.3;
    p.wingL.rotation.z = 0.05; p.wingR.rotation.z = -0.05;
    const climb = Math.abs(P.vy) > 0.1 ? Math.sin(t * 0.5) : 0;
    p.body.position.y += climb * 0.02;
  } else if (!P.onGround && !P.swim) {
    const flap = P.flapT > 0 ? Math.sin((14 - P.flapT) / 14 * Math.PI * 3) : 0;
    if (P.gliding) { p.wingL.rotation.z = -1.35; p.wingR.rotation.z = 1.35; p.wingL.rotation.y = 0.15; p.wingR.rotation.y = -0.15; }
    else { const a = 0.6 + flap * 0.9; p.wingL.rotation.z = -a; p.wingR.rotation.z = a; }
    p.body.rotation.x = P.gliding ? 0.15 : -0.15 + clamp(P.vy * 0.03, -0.3, 0.3);
    p.legL.rotation.x = 0.9; p.legR.rotation.x = 0.9;
  } else {
    const hop = P.hopT > 0 && Math.hypot(P.vx, P.vz) > 0.5 ? Math.abs(Math.sin(P.hopT * 0.35)) : 0;
    p.body.position.y = 0.18 + hop * 0.08;
    p.head.rotation.x = -peck * 0.7 + Math.sin(t * 0.05) * 0.03;
    p.head.position.z = 0.2 + peck * 0.08;
    if (P.swim) { p.wingL.rotation.z = -0.3 + Math.sin(t * 0.3) * 0.3; p.wingR.rotation.z = 0.3 - Math.sin(t * 0.3) * 0.3; }
  }
  if (P.diving) { p.body.rotation.x = 1.25; p.wingL.rotation.set(0, 0.5, -0.25); p.wingR.rotation.set(0, -0.5, 0.25); p.legL.visible = p.legR.visible = false; }
  if (P.dashT > 0) p.body.rotation.x = (11 - P.dashT) / 11 * Math.PI * 2;
  if (P.peckT > 0 && !P.cling && !P.onGround) p.head.rotation.x = -peck * 0.6;
  // Licht
  M.shade(P.x, P.y + 0.3, P.z);
  if (remote) return;
  // Zunge zeichnen
  if (!P.tongueMesh) {
    P.tongueMesh = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 1), new THREE.MeshBasicMaterial({ color: 0xff8fa8 }));
    G.scene.add(P.tongueMesh);
  }
  const tm = P.tongueMesh;
  if (P.tongue && P.tongue.len > 0.05 && P.tongue.hx != null) {
    const tg = P.tongue;
    tm.visible = true;
    tm.position.set(tg.hx + tg.dx * tg.len / 2, tg.hy + tg.dy * tg.len / 2, tg.hz + tg.dz * tg.len / 2);
    tm.scale.set(1, 1, tg.len);
    tm.lookAt(tg.hx + tg.dx * tg.len, tg.hy + tg.dy * tg.len, tg.hz + tg.dz * tg.len);
  } else tm.visible = false;
}

const _v = new THREE.Vector3();
export function updateCamera(P, dt) {
  const c = R.camera;
  const tx = P.x, ty = P.y + (P.cling ? 0.55 : 0.5), tz = P.z;
  // weich folgen (vertikal etwas träger, damit Stufen nicht ruckeln)
  cam.cx = cam.cx ? lerp(cam.cx, tx, 0.35) : tx;
  cam.cy = cam.cy ? lerp(cam.cy, ty, 0.2) : ty;
  cam.cz = cam.cz ? lerp(cam.cz, tz, 0.35) : tz;
  const d = camDir();
  const fov = (opts.fov3 || 72) + cam.fovAdd;
  if (Math.abs(c.fov - fov) > 0.05) { c.fov = fov; c.updateProjectionMatrix(); }
  if (cam.front && !cam.fp) {
    // von vorn: Kamera vor dem Specht, Blick zurück
    const hit = World.raycast(cam.cx, cam.cy, cam.cz, d.x, d.y, d.z, cam.dist + 0.3, id => OPAQ[id] === 1 || RT[id] === 2);
    const dist = hit ? Math.max(0.6, hit.t - 0.25) : cam.dist;
    cam.curDist = cam.curDist ? Math.min(dist, lerp(cam.curDist, dist, 0.15)) : dist;
    c.position.set(cam.cx + d.x * cam.curDist, cam.cy + d.y * cam.curDist + 0.12, cam.cz + d.z * cam.curDist);
    _v.set(cam.cx, cam.cy + 0.12, cam.cz);
    c.lookAt(_v);
    if (G.shake > 0) G.shake *= 0.86;
    return;
  }
  if (cam.fp) {
    c.position.set(cam.cx + Math.sin(P.yaw) * 0.15, cam.cy - 0.05, cam.cz + Math.cos(P.yaw) * 0.15);
    cam.curDist = 0;
  } else {
    // Kamera hinter dem Specht, Kollision mit Blöcken
    const want = cam.dist;
    const hit = World.raycast(cam.cx, cam.cy, cam.cz, -d.x, -d.y, -d.z, want + 0.3, id => OPAQ[id] === 1 || RT[id] === 2);
    let dist = want;
    if (hit) dist = Math.max(0.6, hit.t - 0.25);
    cam.curDist = cam.curDist ? Math.min(dist, lerp(cam.curDist, dist, 0.15)) : dist;
    c.position.set(cam.cx - d.x * cam.curDist, cam.cy - d.y * cam.curDist + 0.12, cam.cz - d.z * cam.curDist);
  }
  _v.set(c.position.x + d.x, c.position.y + d.y, c.position.z + d.z);
  c.lookAt(_v);
  if (G.shake > 0 && opts.shake !== false) {
    c.position.x += (Math.random() - 0.5) * G.shake * 0.3; c.position.y += (Math.random() - 0.5) * G.shake * 0.3;
    G.shake *= 0.86; if (G.shake < 0.01) G.shake = 0;
  }
  void dt; void WY; void LEAVES; void PLATFORM; void HEARTROOT; void countItem; void removeItem; void freeAt;
}
