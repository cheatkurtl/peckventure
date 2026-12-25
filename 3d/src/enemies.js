// ============================================================
//  PECKVENTURE 3D – Gegner, Drops, Geschosse, Kuno
// ============================================================
/* global Snd, IT, T, pick, irnd, rnd, clamp, BEAKS, AIR, Prog */
import * as THREE from 'three';
import { World, SEA } from './world.js';
import { SOLID } from './blocks.js';
import { moveEntity, freeAt } from './physics.js';
import { G, addItem, canAdd, toast, floatText, Parts, stat, shake, titleCard } from './state.js';
import { buildEnemy, buildKuno } from './models.js';
import { iconTexture } from './icons.js';
import { hurtPlayer } from './player.js';
import { BOSS_INFO } from './bosses.js';

export const ETYPES = {
  beetle: { n: 'Borkenkäfer', hp: 22, dmg: 8, hw: 0.24, h: 0.36, spd: 1.3, ai: 'walk', drops: [['chitin', 1, 2, 0.85], ['larve', 1, 1, 0.15]], blood: '#8b5a30' },
  minibeetle: { n: 'Käferbrut', hp: 14, dmg: 7, hw: 0.18, h: 0.26, spd: 2.2, ai: 'walk', drops: [['chitin', 1, 1, 0.3]], blood: '#b58a50' },
  wasp: { n: 'Wespe', hp: 16, dmg: 10, hw: 0.16, h: 0.3, spd: 3.0, ai: 'fly', drops: [['stachel', 1, 1, 0.75]], fly: true, blood: '#f2c230' },
  bat: { n: 'Fledermaus', hp: 20, dmg: 11, hw: 0.2, h: 0.3, spd: 3.4, ai: 'bat', drops: [['flughaut', 1, 2, 0.75]], fly: true, blood: '#6b5878' },
  snake: { n: 'Natter', hp: 36, dmg: 13, hw: 0.2, h: 0.16, spd: 1.4, ai: 'walk', drops: [['schuppe', 1, 2, 0.8]], blood: '#5a9a3a' },
  marten: { n: 'Marder', hp: 60, dmg: 18, hw: 0.28, h: 0.42, spd: 3.8, ai: 'leap', drops: [['marderzahn', 1, 1, 0.65]], blood: '#6b4a2e' },
  spider: { n: 'Höhlenspinne', hp: 52, dmg: 17, hw: 0.3, h: 0.4, spd: 2.6, ai: 'leap', drops: [['seide', 1, 2, 0.8]], blood: '#4a2a62' },
  goldbeetle: { n: 'Goldkäfer', hp: 30, dmg: 0, hw: 0.24, h: 0.36, spd: 3.2, ai: 'flee', drops: [['bernstein', 4, 7, 1], ['harz', 3, 5, 1], ['herzwurzel', 1, 1, 0.35], ['kristall', 1, 3, 0.4]], blood: '#ffd76a' },
  // friedliche Tiere (ai 'animal'): laufen herum, fliehen, wenn man ihnen zu nahe kommt oder sie pickt
  quail: { n: 'Wachtel', hp: 10, dmg: 0, hw: 0.16, h: 0.26, spd: 1.9, ai: 'animal', passive: true, scare: 3.5, drops: [['wachtelei', 1, 1, 0.6]], blood: '#c8a878' },
  squirrel: { n: 'Eichhörnchen', hp: 12, dmg: 0, hw: 0.15, h: 0.3, spd: 3.8, ai: 'animal', passive: true, scare: 6, drops: [['haselnuss', 1, 3, 1]], blood: '#c0602a' },
  hedgehog: { n: 'Igel', hp: 20, dmg: 0, hw: 0.2, h: 0.24, spd: 0.9, ai: 'animal', passive: true, scare: 0, drops: [['stachel', 1, 2, 0.7], ['schnecke', 1, 1, 0.3]], blood: '#8a6a50' },
  snail: { n: 'Schnecke', hp: 6, dmg: 0, hw: 0.12, h: 0.16, spd: 0.25, ai: 'animal', passive: true, scare: 0, drops: [['schnecke', 1, 1, 1]], blood: '#d8c8a0' },
  hawklet: { n: 'Sperber', hp: 45, dmg: 20, hw: 0.26, h: 0.4, spd: 5.2, ai: 'fly', drops: [['flughaut', 1, 1, 0.3]], fly: true, blood: '#7d8794' },
  // neue Gebiete (3.0)
  scorpion: { n: 'Skorpion', hp: 44, dmg: 16, hw: 0.28, h: 0.3, spd: 2.7, ai: 'walk', drops: [['chitin', 1, 3, 0.9], ['stachel', 1, 1, 0.6]], blood: '#c08a3a' },
  moth: { n: 'Leuchtmotte', hp: 26, dmg: 12, hw: 0.2, h: 0.3, spd: 3.3, ai: 'fly', drops: [['seide', 1, 1, 0.6], ['leuchtpilz', 1, 2, 0.5]], fly: true, blood: '#7af0e0' },
  toad: { n: 'Moorkröte', hp: 48, dmg: 14, hw: 0.28, h: 0.36, spd: 2.4, ai: 'leap', drops: [['schuppe', 1, 1, 0.5], ['larve', 1, 2, 0.6]], blood: '#6a7a3a' },
};

export function spawnEnemy(type, x, y, z, minion) {
  const d = ETYPES[type];
  const e = Object.assign({ type, x, y, z, vx: 0, vy: 0, vz: 0, yaw: Math.random() * 6, flash: 0, t: irnd(0, 300), cd: 60, onGround: false, minion: !!minion, stepUp: !d.fly, wander: 0, kb: 0 }, d);
  e.maxhp = e.hp;
  e.model = buildEnemy(type);
  G.scene.add(e.model.root);
  G.enemies.push(e);
  return e;
}
// Alpha-Tiere: größer, zäher, bessere Beute
export function makeElite(e) {
  e.elite = true; e.hp = e.maxhp = Math.round(e.maxhp * 2.6); e.dmg = Math.round(e.dmg * 1.35); e.n = 'Alpha-' + e.n; e.model.root.scale.setScalar(1.5); e.hw *= 1.2; e.h *= 1.35;
  e.drops = e.drops.map(([id, a, b, p]) => [id, a + 1, b + 2, 1]).concat([['bernstein', 2, 4, 1], ['herzwurzel', 1, 1, 0.12]]);
}
// Klang aus der Richtung der Quelle (relativ zum Blick)
export function sound3(n, x, y, z, vol) {
  const P = G.P; if (!P) return;
  const dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, y - P.y, dz), yaw = G.camYaw || 0;
  Snd.playAt(n, (vol || 1) * Math.max(0, 1 - d / 26), d < 0.5 ? 0 : (dx * Math.cos(yaw) - dz * Math.sin(yaw)) / Math.max(3, d) * 0.85);
}
export function removeEnemy(e) { const i = G.enemies.indexOf(e); if (i < 0) return; G.scene.remove(e.model.root); e.model.dispose(); G.enemies.splice(i, 1); if (e.netId && !e.remote && Net.gone) Net.gone(e); }
// Mehrspieler-Haken für Tiere (setzt animalsync.js)
export const Net = { hit: null, loot: null, gone: null, targets: null, hurtPeer: null };
// nächstes Ziel: der eigene Specht oder ein Mitspieler (im Mehrspieler)
function pickTarget(e, P) {
  if (!Net.targets) return P;
  let best = P, bd = P.dead ? 1e9 : (P.x - e.x) ** 2 + (P.y - e.y) ** 2 + (P.z - e.z) ** 2;
  for (const t of Net.targets()) { if (t.dead) continue; const d = (t.x - e.x) ** 2 + (t.y - e.y) ** 2 + (t.z - e.z) ** 2; if (d < bd) { bd = d; best = t; } }
  return best;
}

export function hurtEnemy(e, dmg, src, light) {
  // Treffer eines Mitspielers: der hat schon gewürfelt
  const crit = !e.killer && Math.random() < Prog.crit();
  if (crit) { dmg = Math.round(dmg * 1.6); G.hitStop = Math.max(G.hitStop || 0, 3); Snd.play('crit'); }
  if (e.remote) { e.flash = 8; Parts.burst(e.x, e.y + e.h / 2, e.z, e.blood, 6, 2.5); Snd.play('hit'); if (e.passive) Snd.play(e.type + 'Hurt', 0.9); if (Net.hit) Net.hit(e, dmg, src, light); return; }
  e.hp -= dmg; e.flash = 8; e.panic = 240;
  if (e.passive) Snd.play(e.type + 'Hurt', 0.9);
  floatText(e.x, e.y + e.h + 0.3, e.z, (crit ? '!' : '') + dmg, crit ? '#ffd76a' : '#ffffff', crit);
  if (src) { const dx = e.x - src.x, dz = e.z - src.z, l = Math.hypot(dx, dz) || 1; const k = light ? 2 : 5; e.vx = dx / l * k; e.vz = dz / l * k; if (!e.fly) e.vy = 3; e.kb = 12; }
  Parts.burst(e.x, e.y + e.h / 2, e.z, e.blood, 6, 2.5);
  Snd.play('hit');
  if (e.type === 'goldbeetle') Parts.burst(e.x, e.y + 0.3, e.z, '#ffe27a', 6, 2, { glow: true });
  if (e.hp <= 0) killEnemy(e, src && src.drumKill);
}
export function killEnemy(e, drum) {
  sound3('kill', e.x, e.y, e.z);
  Parts.burst(e.x, e.y + e.h / 2, e.z, e.blood, e.elite ? 40 : 18, e.elite ? 5 : 3.5);
  // von einem Mitspieler erlegt: Beute und Zählung gehen an ihn
  if (e.killer && Net.loot) {
    const l = [];
    for (const [id, a, b, p] of e.drops) if (Math.random() < p) l.push([id, irnd(a, b)]);
    if (!e.passive && Math.random() < 0.12) l.push(['larve', 1]);
    Net.loot(e, l);
    removeEnemy(e); return;
  }
  for (const [id, a, b, p] of e.drops) if (Math.random() < p) spawnDrop(id, irnd(a, b) * (Prog.dbl() ? 2 : 1), e.x, e.y + 0.3, e.z);
  if (e.passive) { stat('animal_' + e.type); Prog.gain(2); Prog.event('animal', e.type); removeEnemy(e); return; }
  creditKill(e.type, e.elite); G.hitStop = Math.max(G.hitStop || 0, 4); shake(e.elite ? 0.4 : 0.15);
  if (Math.random() < 0.12) spawnDrop('larve', 1, e.x, e.y + 0.3, e.z);
  if (e.type === 'goldbeetle') { toast('Goldkäfer erwischt! Was für ein Schatz.', '#ffd76a'); stat('gold'); }
  G.kills++; stat('kill_' + e.type);
  if (drum) stat('drumKills');
  removeEnemy(e);
}

// Erfahrung und Aufträge für einen besiegten Gegner
export function creditKill(type, elite) {
  const d = ETYPES[type]; if (!d) return;
  Prog.kill((d.hp * 0.3 + d.dmg * 0.35) * (elite ? 3 : 1) + (type === 'goldbeetle' ? 30 : 0));
  Prog.event('kill', type); if (elite) { stat('elites'); Prog.event('elite'); }
}
const near = (e, P) => Math.hypot(P.x - e.x, P.y - e.y, P.z - e.z);
// Gegner schieben sich gegenseitig leicht auseinander
function separate(e) {
  for (const o of G.enemies) {
    if (o === e) continue;
    const dx = e.x - o.x, dz = e.z - o.z, d = Math.hypot(dx, dz), m = e.hw + o.hw + 0.1;
    if (d < m && Math.abs(e.y - o.y) < 1) {
      const f = (m - d) / m * 1.5;
      if (d > 0.001) { e.vx += dx / d * f; e.vz += dz / d * f; } else { e.vx += Math.random() - 0.5; e.vz += Math.random() - 0.5; }
    }
  }
}

// Tiere eines Mitspielers: nur Position nachführen und animieren
function remoteUpdate(e, dt, P) {
  e.t++;
  if (e.flash > 0) e.flash--;
  if (!e.net || performance.now() - e.netSeen > 2500) { removeEnemy(e); return; }
  if ((e.net[4] & 4) && !e.elite) makeElite(e);
  const [tx, ty, tz, yaw, fl] = e.net, ox = e.x, oz = e.z;
  const far = Math.hypot(tx - e.x, ty - e.y, tz - e.z) > 6;
  e.x += (tx - e.x) * (far ? 1 : 0.2); e.y += (ty - e.y) * (far ? 1 : 0.2); e.z += (tz - e.z) * (far ? 1 : 0.2);
  e.vx = (e.x - ox) / dt; e.vz = (e.z - oz) / dt; e.vy = 0; e.onGround = true;
  let dy = yaw - e.yaw; dy -= Math.round(dy / (Math.PI * 2)) * Math.PI * 2;
  e.yaw += far ? dy : dy * 0.3; e.curl = !!(fl & 1);
  if (e.fly) e.vy = (ty - e.y) * 2;
  animalSound(e, P);
  poseModel(e);
}
// Tierlaute: ab und zu, lauter je näher
function animalSound(e, P, force) {
  if (!e.passive) return;
  e.callT = (e.callT ?? 300 + Math.random() * 900) - 1;
  if (e.callT > 0 && !force) return;
  e.callT = e.type === 'snail' ? 1500 + Math.random() * 2000 : 500 + Math.random() * 1100;
  sound3(e.type, e.x, e.y, e.z);
}
export function enemyUpdate(e, dt, P, night) {
  if (e.remote) { remoteUpdate(e, dt, P); return; }
  e.t++;
  animalSound(e, P);
  if (e.flash > 0) e.flash--;
  if (e.cd > 0) e.cd--;
  if (e.kb > 0) e.kb--;
  if (e.hitCd > 0) e.hitCd--;
  const me = P;
  P = pickTarget(e, me);
  const dist = P.dead ? 999 : near(e, P);
  const dx = P.x - e.x, dz = P.z - e.z, dl = Math.hypot(dx, dz) || 1;
  // Verschwinden, wenn weit weg (vom eigenen Specht und allen Mitspielern)
  if (dist > 90 && (P === me || me.dead || near(e, me) > 90)) { removeEnemy(e); return; }
  if (e.fly) {
    let tx = 0, ty = 0, tz = 0;
    if (e.ai === 'bat') {
      const chase = dist < 16 && (night || e.y < World.surfaceY(e.x, e.z) - 4);
      if (chase) { tx = dx / dl; tz = dz / dl; ty = (P.y + 0.3 - e.y) * 0.6 + Math.sin(e.t * 0.2) * 1.2; }
      else { tx = Math.sin(e.t * 0.03 + e.wander); tz = Math.cos(e.t * 0.027); ty = Math.sin(e.t * 0.05) * 0.6; }
    } else if (e.type === 'hawklet') {
      if (dist < 30) {
        if (e.cd <= 0 && dist < 14) { e.dive = 40; e.cd = 150; sound3('screech', e.x, e.y, e.z); }
        if (e.dive > 0) { e.dive--; tx = dx / dl * 1.5; tz = dz / dl * 1.5; ty = (P.y + 0.3 - e.y) * 1.5; }
        else { const a = e.t * 0.02; tx = Math.cos(a); tz = Math.sin(a); ty = (P.y + 6 - e.y) * 0.4; }
      } else { tx = Math.cos(e.t * 0.01); tz = Math.sin(e.t * 0.01); ty = 0; }
    } else { // Wespe
      if (dist < 14) { tx = dx / dl; tz = dz / dl; ty = (P.y + 0.4 - e.y) * 0.8 + Math.sin(e.t * 0.15) * 0.6; }
      else { tx = Math.sin(e.t * 0.02 + e.wander); tz = Math.cos(e.t * 0.023); ty = (World.surfaceY(e.x, e.z) + 3 - e.y) * 0.3; }
    }
    if (dl < e.hw + 0.5 && e.type !== 'hawklet') { tx *= 0.2; tz *= 0.2; }
    separate(e);
    if (e.kb <= 0) { e.vx += (tx * e.spd - e.vx) * 0.06; e.vy += (ty * e.spd * 0.6 - e.vy) * 0.06; e.vz += (tz * e.spd - e.vz) * 0.06; }
    else { e.vx *= 0.9; e.vz *= 0.9; e.vy *= 0.9; }
    moveEntity(e, dt);
    if (e.hitX || e.hitZ) e.vy += 0.5;
  } else {
    let want = 0, wx = 0, wz = 0;
    if (e.ai === 'animal') {
      if (e.panic > 0) e.panic--;
      const scared = e.panic > 0 || (e.scare && dist < e.scare && !P.dead);
      e.curl = e.type === 'hedgehog' && (e.panic > 0 || dist < 2.5);
      if (e.curl) want = 0;
      else if (scared) { wx = -dx / dl; wz = -dz / dl; want = e.panic > 0 ? 1.15 : 0.9; }
      else { if (e.t % 200 === 0) e.wander = Math.random() * 6.28; wx = Math.sin(e.wander); wz = Math.cos(e.wander); want = (e.t % 200) < 80 ? 0.4 : 0; }
      // Wachteln legen ab und zu ein Ei
      if (e.type === 'quail') { e.egg = (e.egg ?? 3000 + Math.random() * 4000) - 1; if (e.egg <= 0) { e.egg = 4000 + Math.random() * 4000; spawnDrop('wachtelei', 1, e.x, e.y + 0.1, e.z); } }
    } else if (e.ai === 'flee') {
      if (dist < 10) { wx = -dx / dl; wz = -dz / dl; want = 1; }
      else { wx = Math.sin(e.t * 0.01 + e.wander); wz = Math.cos(e.t * 0.013); want = 0.3; }
    } else if (dist < (e.ai === 'leap' ? 18 : 11) && !P.dead) { wx = dx / dl; wz = dz / dl; want = 1; }
    else { if (e.t % 180 === 0) e.wander = Math.random() * 6.28; wx = Math.sin(e.wander); wz = Math.cos(e.wander); want = (e.t % 180) < 90 ? 0.35 : 0; }
    if (dl < e.hw + 0.45 && e.ai !== 'flee' && e.ai !== 'animal') want = 0;
    separate(e);
    if (e.kb <= 0) { e.vx += (wx * e.spd * want - e.vx) * 0.15; e.vz += (wz * e.spd * want - e.vz) * 0.15; }
    else { e.vx *= 0.92; e.vz *= 0.92; }
    e.vy -= 21 * dt;
    if (e.ai === 'leap' && e.onGround && dist < 5 && e.cd <= 0 && !P.dead) { e.vy = 6.5; e.vx = dx / dl * e.spd * 1.6; e.vz = dz / dl * e.spd * 1.6; e.cd = 90; sound3(e.type === 'toad' ? 'croak' : 'jump', e.x, e.y, e.z); }
    if (e.onGround && (e.hitX || e.hitZ) && want > 0 && e.type !== 'snail') e.vy = 6.2;
    moveEntity(e, dt);
    if (World.get(Math.floor(e.x), Math.floor(e.y + 0.1), Math.floor(e.z)) === 28) { e.vy = Math.max(e.vy, 1.5); }
  }
  if (Math.hypot(e.vx, e.vz) > 0.2) e.yaw = Math.atan2(e.vx, e.vz);
  // Treffer am Spieler
  if (e.dmg > 0 && !P.dead && dist < e.hw + 0.45 && Math.abs(P.y + 0.25 - (e.y + e.h / 2)) < e.h / 2 + 0.45) {
    if (P === me) hurtPlayer(P, e.dmg, e);
    else if (!(e.hitCd > 0) && Net.hurtPeer) { e.hitCd = 45; Net.hurtPeer(P, e); }
  }
  poseModel(e);
}
function poseModel(e) {
  const M = e.model, r = M.root;
  r.position.set(e.x, e.y, e.z);
  let dy = e.yaw - r.rotation.y; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
  r.rotation.y += dy * 0.2;
  const p = M.p;
  if (p.wingL) { const a = Math.sin(e.t * (e.type === 'wasp' ? 1.6 : 0.5)) * 0.8;
    if (e.elite && e.t % 6 === 0) Parts.add(e.x + (Math.random() - 0.5) * 0.6, e.y + e.h, e.z + (Math.random() - 0.5) * 0.6, 0, 0.8, 0, '#ffb03a', 0.05, 26, { grav: 0, glow: true }); p.wingL.rotation.z = a; p.wingR.rotation.z = -a; }
  if (e.type === 'snake') for (let i = 0; i < 6; i++) p['seg' + i].position.x = Math.sin(e.t * 0.2 - i * 0.9) * 0.08 * (Math.hypot(e.vx, e.vz) > 0.2 ? 1 : 0.3);
  for (let i = 0; i < 4; i++) for (const s of [-1, 1, '']) { const lg = p['leg' + i + s]; if (lg) lg.rotation.x = Math.sin(e.t * 0.5 + i) * 0.5 * (Math.hypot(e.vx, e.vz) > 0.2 ? 1 : 0); }
  if (e.elite && !e.fly && e.t % 6 === 0) Parts.add(e.x + (Math.random() - 0.5) * 0.6, e.y + e.h, e.z + (Math.random() - 0.5) * 0.6, 0, 0.8, 0, '#ffb03a', 0.05, 26, { grav: 0, glow: true });
  if (p.sting) p.sting.rotation.x = Math.sin(e.t * 0.12) * 0.2;
  if (p.tail) p.tail.rotation.x = -0.6 + Math.sin(e.t * 0.15) * 0.15;
  if (p.head && e.ai === 'animal' && e.type === 'quail') p.head.position.z = (p.head.userData.z0 ??= p.head.position.z) + (Math.hypot(e.vx, e.vz) > 0.2 ? Math.sin(e.t * 0.6) * 0.03 : 0);
  if (e.type === 'hedgehog' && p.body) { const k = e.curl ? 0.75 : 1; p.body.scale.set(k, e.curl ? 1.15 : 1, k); }
  if (p.body && !e.fly) p.body.position.y = (p.body.userData.y0 ??= p.body.position.y) + (e.ai === 'leap' && !e.onGround ? 0.05 : 0);
  M.shade(e.x, e.y + e.h, e.z, e.flash > 0 ? 0.8 : 0);
}

// ---------- Spawnen ----------
// friedliche Tiere: tagsüber an der Oberfläche, je nach Gebiet
function animalTick(P, night) {
  if (G.enemies.filter(e => e.passive && Math.hypot(e.x - P.x, e.z - P.z) < 48).length >= 7 || Math.random() < 0.5) return;
  const a = Math.random() * Math.PI * 2, r = rnd(16, 32);
  const x = Math.floor(P.x + Math.cos(a) * r), z = Math.floor(P.z + Math.sin(a) * r);
  if (!World.loadedAt(x, z)) return;
  const y = World.topSolid(x, z) + 1;
  if (y <= SEA || World.get(x, y - 1, z) === 28) return;
  const b = World.biomeAt(x, z);
  if (b === 6) return;
  let type;
  if (b === 3) type = pick(['snail', 'snail', 'hedgehog']);
  else if (night) type = pick(['hedgehog', 'hedgehog', 'snail']);
  else if (b === 2) type = pick(['squirrel', 'squirrel', 'quail']);
  else type = pick(['quail', 'quail', 'squirrel', 'squirrel', 'hedgehog', 'snail']);
  const d = ETYPES[type];
  if (!freeAt(d, x + 0.5, y, z + 0.5)) return;
  spawnEnemy(type, x + 0.5, y + 0.02, z + 0.5);
}
export function spawnTick(P, night) {
  if (G.frame % 40 || P.dead) return;
  const depth = World.surfaceY(P.x, P.z) - P.y;
  if (depth < 10) animalTick(P, night);
  const cap = G.boss ? 2 : depth > 12 ? 8 : night ? 10 : 6;
  if (G.enemies.filter(e => !e.minion && !e.passive).length >= cap || Math.random() < 0.3) return;
  if (G.playTime < 60 * 20) return;
  const a = Math.random() * Math.PI * 2, r = rnd(18, 34);
  const x = Math.floor(P.x + Math.cos(a) * r), z = Math.floor(P.z + Math.sin(a) * r);
  if (!World.loadedAt(x, z)) return;
  let type, y;
  if (depth < 10) {
    y = World.topSolid(x, z) + 1;
    if (y <= SEA) return;
    const b = World.biomeAt(x, z);
    if (b === 6) type = pick(['scorpion', 'scorpion', 'snake', night ? 'bat' : 'beetle']);
    else if (b === 8) type = pick(['moth', 'moth', 'moth', night ? 'spider' : 'beetle', night ? 'bat' : 'wasp']);
    else if (b === 3 && Math.random() < 0.45) type = 'toad';
    else if (night) type = pick(['marten', 'marten', 'bat', 'bat', 'beetle', 'spider']);
    else if (b === 3) type = pick(['snake', 'snake', 'wasp', 'beetle']);
    else if (b === 2) type = pick(['beetle', 'hawklet', 'wasp']);
    else type = pick(['beetle', 'beetle', 'wasp', 'wasp', 'snake']);
    if (!night && Math.random() < 0.05 && !G.enemies.some(e => e.type === 'goldbeetle')) { type = 'goldbeetle'; toast('Ein Goldkäfer! Schnapp ihn dir!', '#ffd76a'); }
    if (type === 'hawklet' && G.enemies.some(e => e.type === 'hawklet')) type = 'wasp';
    if (ETYPES[type].fly) y += irnd(2, 6);
  } else {
    const deep = P.y < 20;
    type = deep ? pick(['spider', 'spider', 'bat', 'beetle']) : pick(['beetle', 'beetle', 'bat', 'snake', 'spider']);
    y = -1;
    for (let k = 0; k < 16; k++) {
      const yy = Math.floor(P.y) + irnd(-8, 8);
      if (World.get(x, yy, z) === AIR && World.get(x, yy + 1, z) === AIR && SOLID[World.get(x, yy - 1, z)]) { y = yy; break; }
    }
    if (y < 0) return;
  }
  const d = ETYPES[type];
  if (!freeAt(d, x + 0.5, y, z + 0.5)) return;
  const e = spawnEnemy(type, x + 0.5, y + 0.02, z + 0.5);
  // weiter draußen und an späteren Tagen sind die Gegner zäher
  if (type !== 'goldbeetle') {
    e.hp = e.maxhp = Math.round(e.maxhp * (1 + 0.8 * danger(P)));
    if (G.day > 1 && Math.random() < 0.05 + 0.05 * danger(P)) makeElite(e);
  }
}
export function danger(P) { return Math.min(1, Math.hypot(P.x - World.spawn[0], P.z - World.spawn[2]) / 1600 + (G.day - 1) / 50); }

// ---------- Drops ----------
const spriteMats = {};
export function spawnDrop(id, n, x, y, z) {
  let mat = spriteMats[id];
  if (!mat) mat = spriteMats[id] = new THREE.SpriteMaterial({ map: iconTexture(id), transparent: true, alphaTest: 0.3 });
  const s = new THREE.Sprite(mat.clone());
  s.scale.set(0.42, 0.42, 1);
  G.scene.add(s);
  const d = { id, n, x, y, z, vx: rnd(-1.5, 1.5), vy: rnd(2, 4), vz: rnd(-1.5, 1.5), hw: 0.12, h: 0.24, age: 0, sprite: s, held: false, magnet: false };
  G.drops.push(d);
  return d;
}
export function dropsUpdate(dt, P) {
  for (const d of G.drops) {
    d.age++;
    if (!d.held) {
      const dist = Math.hypot(P.x - d.x, P.y + 0.25 - d.y, P.z - d.z);
      if (!P.dead && (d.magnet || (dist < 2.2 * Prog.pickup() && d.age > 25)) && canAdd(P.inv, d.id)) {
        d.magnet = true;
        const k = 9 / Math.max(0.4, dist);
        d.vx = (P.x - d.x) * k * 0.5; d.vy = (P.y + 0.3 - d.y) * k * 0.5; d.vz = (P.z - d.z) * k * 0.5;
        d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt;
        if (dist < 0.45) {
          const left = addItem(P.inv, d.id, d.n);
          if (left < d.n) { Snd.play('pickup'); floatText(P.x, P.y + 0.8, P.z, '+' + (d.n - left) + ' ' + IT[d.id].n, '#f3e3c3'); }
          d.n = left; if (!left) d.dead = true; else d.magnet = false;
        }
      } else {
        d.vy -= 18 * dt; d.vx *= 0.96; d.vz *= 0.96;
        moveEntity(d, dt);
        if (d.onGround) { d.vx *= 0.8; d.vz *= 0.8; }
      }
      if (d.age > 60 * 60 * 5) d.dead = true;
    }
    const s = d.sprite;
    s.position.set(d.x, d.y + 0.2 + Math.sin(d.age * 0.06) * 0.05, d.z);
    const li = World.light(Math.floor(d.x), Math.floor(d.y + 0.2), Math.floor(d.z));
    const f = Math.max(0.25, Math.max((li >> 4) / 15, (li & 15) / 15));
    s.material.color.setRGB(f, f, f);
  }
  for (const d of G.drops) if (d.dead) { G.scene.remove(d.sprite); d.sprite.material.dispose(); }
  G.drops = G.drops.filter(d => !d.dead);
}

export function lootNest(x, y, z) {
  const deep = y < World.surfaceY(x, z) - 10;
  const L = [['larve', 1, 3, 0.8], ['harz', 1, 3, 0.6], ['beere', 2, 4, 0.45], ['bernstein', 1, 3, 0.35], ['herzwurzel', 1, 1, 0.08]];
  const st = World.structsNear(x, z, 14)[0];
  if (st) L.push(['bernstein', 2, 5, 0.8], ['eisen', 1, 4, 0.5], ['kristall', 1, 2, 0.25], ['herzwurzel', 1, 1, 0.12], ['larvenbrei', 1, 2, 0.4]);
  if (deep) L.push(['eisen', 2, 5, 0.4], ['fackel', 3, 6, 0.4], ['kristall', 1, 3, 0.18], ['seide', 1, 2, 0.2]);
  let any = false;
  for (const [id, a, b, p] of L) if (Math.random() < p) { spawnDrop(id, irnd(a, b), x + 0.5, y + 0.5, z + 0.5); any = true; }
  if (!any) spawnDrop('larve', 1, x + 0.5, y + 0.5, z + 0.5);
  if (World.get(x, y, z) !== AIR) World.set(x, y, z, AIR);
  floatText(x + 0.5, y + 1, z + 0.5, 'Nest geplündert!', '#ffe08a');
  stat('nests'); Snd.play('pickup'); Prog.gain(st ? 12 : 6); Prog.event('nest');
}

// ---------- Geschosse (Federn, Windstöße, Stacheln) ----------
export function spawnProj(kind, x, y, z, vx, vy, vz, dmg, col) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(kind === 'wind' ? 0.5 : 0.12, kind === 'wind' ? 0.5 : 0.12, kind === 'wind' ? 0.5 : 0.45), new THREE.MeshBasicMaterial({ color: col || 0xffffff, transparent: true, opacity: kind === 'wind' ? 0.5 : 1 }));
  G.scene.add(m);
  G.projs.push({ kind, x, y, z, vx, vy, vz, dmg, life: 240, m });
}
export function projsUpdate(dt, P) {
  for (const p of G.projs) {
    p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.life--;
    if (p.kind === 'feather') p.vy -= 2 * dt;
    p.m.position.set(p.x, p.y, p.z);
    p.m.lookAt(p.x + p.vx, p.y + p.vy, p.z + p.vz);
    if (p.kind === 'wind') { p.m.rotation.z += 0.3; p.m.scale.setScalar(1 + Math.sin(p.life * 0.3) * 0.2); }
    if (World.solidAt(Math.floor(p.x), Math.floor(p.y), Math.floor(p.z)) && p.kind !== 'wind') { p.life = 0; Parts.burst(p.x, p.y, p.z, '#c9b08a', 4, 1.5); }
    if (!P.dead && Math.hypot(P.x - p.x, P.y + 0.25 - p.y, P.z - p.z) < 0.5) { hurtPlayer(P, p.dmg, { x: p.x - p.vx, z: p.z - p.vz }, G.boss && G.boss.alive ? { kind: 'boss', name: BOSS_INFO[G.boss.kind].name } : { kind: 'proj', name: p.kind === 'wind' ? 'einem Windstoß' : 'einer Feder' }); p.life = 0; }
  }
  for (const p of G.projs) if (p.life <= 0) { G.scene.remove(p.m); p.m.geometry.dispose(); p.m.material.dispose(); }
  G.projs = G.projs.filter(p => p.life > 0);
}

// ---------- Schockwelle beim Trommeln ----------
export function drumShock(P) {
  const R0 = 5.5, dmg = Math.round((14 + BEAKS[P.beak].dmg) * Prog.drumDmg());
  let hits = 0;
  for (const e of G.enemies.slice()) {
    const d = Math.hypot(e.x - P.x, e.y - P.y, e.z - P.z);
    if (d < R0) { hurtEnemy(e, dmg, { x: P.x, z: P.z, drumKill: true }); hits++; }
  }
  if (G.boss && G.boss.alive) { const c = G.boss.center(); if (Math.hypot(c[0] - P.x, c[1] - P.y, c[2] - P.z) < R0 + 2) G.boss.hurt(dmg, P); }
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; Parts.add(P.x, P.y + 0.3, P.z, Math.cos(a) * 7, 0.5, Math.sin(a) * 7, '#ffe9b0', 0.08, 26, { grav: 0, drag: 0.92, glow: true }); }
  Snd.play('boom'); shake(0.4);
  if (hits) floatText(P.x, P.y + 1.2, P.z, 'Trommelwirbel!', '#ffd76a', true);
  stat('drums');
}

// ---------- Aufprall nach dem Sturzflug ----------
export function slam(P, h, base) {
  const pow = Math.min(1, h / 14), R0 = 2.2 + pow * 2.2, dmg = Math.round(base * (0.8 + pow * 2.4) * Prog.dive());
  Snd.play('slam'); shake(0.25 + pow * 0.5);
  const id = World.get(Math.floor(P.x), Math.floor(P.y - 0.1), Math.floor(P.z)), col = (T[id] && T[id].map) || '#8a7a6a';
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; Parts.add(P.x + Math.cos(a) * 0.4, P.y + 0.1, P.z + Math.sin(a) * 0.4, Math.cos(a) * (3 + pow * 4), 1.5 + Math.random() * 2, Math.sin(a) * (3 + pow * 4), col, 0.07, 34); }
  P.vy = 4; let n = 0;
  for (const e of G.enemies.slice()) if (!e.passive && Math.hypot(e.x - P.x, e.y - P.y, e.z - P.z) < R0 + e.hw) { hurtEnemy(e, dmg, P); n++; }
  if (G.boss && G.boss.alive) for (const hb of G.boss.hitboxes()) if (Math.hypot(hb[0] - P.x, hb[1] - P.y, hb[2] - P.z) < R0 + hb[3]) { G.boss.hurt(dmg, P); n++; break; }
  if (n) { P.dodge = 16; floatText(P.x, P.y + 1.1, P.z, 'Sturzpick!', '#ffd76a', true); stat('slams'); Prog.event('slam'); }
}

// ---------- Prüfung am Trommelstein: drei Wellen ----------
export function startTrial(tg) {
  if (G.trial) { toast('Die Prüfung läuft schon!', '#ffb070'); return; }
  if (G.boss) return;
  G.trial = { x: tg.x + 0.5, y: tg.y, z: tg.z + 0.5, bx: tg.x, by: tg.y, bz: tg.z, wave: 0, t: 90 };
  Snd.play('trial'); shake(0.3); titleCard('Prüfung des Trommelsteins', 'Überstehe drei Wellen', '#ffb04a');
}
export function trialUpdate(P, dt) {
  const q = G.trial; if (!q) return;
  if (G.frame % 3 === 0) { const a = G.frame * 0.1; Parts.add(q.x + Math.cos(a) * 0.9, q.y + 0.2, q.z + Math.sin(a) * 0.9, 0, 1.4, 0, '#ffb04a', 0.06, 50, { grav: 0, glow: true }); }
  const end = msg => { for (const e of G.enemies.slice()) if (e.trial) removeEnemy(e); G.trial = null; if (msg) toast(msg, '#ff9c7a'); };
  if (P.dead) { end('Die Prüfung ist gescheitert. Der Stein wartet auf dich.'); return; }
  if (Math.hypot(P.x - q.x, P.y - q.y, P.z - q.z) > 34) { end('Du hast die Prüfung verlassen.'); return; }
  q.left = G.enemies.filter(e => e.trial).length;
  if (q.t > 0) { if (--q.t === 0) {
    if (q.wave >= 3) {
      World.set(q.bx, q.by, q.bz, 58); G.trial = null;
      for (const [id, n] of [['bernstein', irnd(6, 10)], ['kristall', irnd(1, 4)], ['larvenbrei', 2]].concat(Math.random() < 0.6 ? [['herzwurzel', 1]] : [])) spawnDrop(id, n, q.x, q.y + 1.3, q.z);
      titleCard('Prüfung bestanden', 'Der Trommelstein verstummt', '#9ee07a'); Snd.play('win'); stat('trials'); Prog.gain(140); Prog.event('trial'); return;
    }
    q.wave++;
    const b = World.biomeAt(q.x, q.z), deck = b === 6 ? ['scorpion', 'scorpion', 'snake'] : b === 3 ? ['toad', 'snake', 'beetle'] : b === 8 ? ['moth', 'moth', 'spider'] : ['beetle', 'minibeetle', 'wasp', 'snake'], late = ['marten', 'spider'].concat(deck);
    const n = 2 + q.wave + Math.floor(danger(P) * 3);
    for (let i = 0; i < n; i++) {
      const a = i / n * 6.283 + Math.random(), type = pick(q.wave === 3 ? late : deck);
      for (let k = 0; k < 12; k++) { const r = 4 + k * 0.5, x = q.x + Math.cos(a + k) * r, z = q.z + Math.sin(a + k) * r; let y = q.y - 2; while (y < q.y + 4 && !freeAt(ETYPES[type], x, y, z)) y++; if (!freeAt(ETYPES[type], x, y, z)) continue;
        const e = spawnEnemy(type, x, y + 0.02, z, true); e.trial = true; e.hp = e.maxhp = Math.round(e.maxhp * (1 + danger(P) * 0.8)); if (q.wave === 3 && i === 0) makeElite(e); Parts.burst(x, y + 0.3, z, '#ffb04a', 10, 2, { glow: true }); break; }
    }
    Snd.play('trial'); toast('Welle ' + q.wave + ' von 3', '#ffb04a');
  } return; }
  if (!q.left) q.t = 80;
}

// ---------- Kuno, der Kleiber-Händler ----------
export const TRADES = [
  { g: { chitin: 5 }, o: 'bernstein', n: 1 },
  { g: { stachel: 3 }, o: 'bernstein', n: 1 },
  { g: { harz: 6 }, o: 'bernstein', n: 1 },
  { g: { eisen: 2 }, o: 'bernstein', n: 1 },
  { g: { bernstein: 1 }, o: 'fackel', n: 8 },
  { g: { bernstein: 2 }, o: 'plattform', n: 12 },
  { g: { bernstein: 3 }, o: 'larvenbrei', n: 2 },
  { g: { bernstein: 3 }, o: 'nistplatz', n: 1 },
  { g: { bernstein: 10 }, o: 'herzwurzel', n: 1, daily: true },
];
export const KUNO_LINES = [
  'Bernstein gegen Fackeln - fairer geht es nicht!',
  'Ich laufe kopfüber den Stamm hinab. Du nicht, was?',
  'Nachts schlafe ich in meiner Höhle. Solltest du auch.',
  'Die Käferkönigin mag Borkenköder. Ganz sicher.',
  'Chitin, Stacheln, Harz - ich nehme alles!',
  'Tief unten soll ein Wurm so groß wie ein Baum hausen.',
  'Ein Kleiber verklebt sein Nest mit Lehm. Klug, oder?',
  'Herzwurzeln sind selten. Eine pro Tag, mehr gibt es nicht.',
  'Hast du die alten Spechthöhlen unter der Erde gesehen?',
  'Wenn du am Stamm trommelst, zittern alle Käfer!',
];
export const NPC = {
  k: null,
  init() {
    if (this.k && this.k.model) { G.scene.remove(this.k.model.root); }
    // freier Platz auf dem Boden nahe dem Startpunkt (nicht in einer Baumkrone)
    let sx = World.spawn[0] + 5, sz = World.spawn[2] - 3, y = World.surfaceY(sx, sz) + 1;
    search: for (let r = 3; r < 14; r++) for (let a = 0; a < 16; a++) {
      const x = Math.floor(World.spawn[0] + Math.cos(a / 16 * 6.283) * r), z = Math.floor(World.spawn[2] + Math.sin(a / 16 * 6.283) * r);
      const gy = World.surfaceY(x, z);
      if (World.get(x, gy + 1, z) === AIR && World.get(x, gy + 2, z) === AIR && World.get(x, gy, z) !== 28 && Math.abs(gy - World.spawn[1]) < 4) { sx = x; sz = z; y = gy + 1; break search; }
    }
    this.k = { home: [sx, sz], x: sx + 0.5, y, z: sz + 0.5, vx: 0, vy: 0, vz: 0, hw: 0.18, h: 0.4, stepUp: true, yaw: 0, t: 0, walk: 0, say: '', sayT: 0, model: buildKuno() };
    G.scene.add(this.k.model.root);
  },
  near(P) { const k = this.k; return k && Math.hypot(P.x - k.x, P.y - k.y, P.z - k.z) < 2.6; },
  update(P, dt, shopOpen) {
    const k = this.k; if (!k) return;
    k.t++;
    if (shopOpen) { k.walk = 0; k.yaw = Math.atan2(P.x - k.x, P.z - k.z); }
    else if (k.walk) {
      k.vx = Math.sin(k.dir) * 1.0; k.vz = Math.cos(k.dir) * 1.0; k.yaw = k.dir;
      if (Math.hypot(k.x - k.home[0], k.z - k.home[1]) > 6) k.dir = Math.atan2(k.home[0] - k.x, k.home[1] - k.z);
      if (Math.random() < 0.01) k.walk = 0;
    } else { k.vx = k.vz = 0; if (Math.random() < 0.008) { k.walk = 1; k.dir = Math.random() * 6.28; } if (this.near(P)) k.yaw = Math.atan2(P.x - k.x, P.z - k.z); }
    k.vy -= 21 * dt;
    moveEntity(k, dt);
    if (k.onGround && (k.hitX || k.hitZ)) k.vy = 6;
    if (k.sayT > 0) k.sayT--;
    if (this.near(P) && !k.sayT && Math.random() < 0.004) { k.say = pick(KUNO_LINES); k.sayT = 300; }
    const M = k.model, r = M.root;
    r.position.set(k.x, k.y, k.z);
    let d = k.yaw - r.rotation.y; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
    r.rotation.y += d * 0.2;
    const hop = k.walk ? Math.abs(Math.sin(k.t * 0.35)) * 0.06 : 0;
    M.p.body.position.y = 0.16 + hop;
    M.p.head.rotation.x = Math.sin(k.t * 0.04) * 0.1;
    M.shade(k.x, k.y + 0.3, k.z);
  },
};
void T; void clamp; void shake;
