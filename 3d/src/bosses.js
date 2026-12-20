// ============================================================
//  PECKVENTURE 3D – Bosse
// ============================================================
/* global Snd, rnd, pick, clamp, AIR, BEDROCK */
import * as THREE from 'three';
import { World, WX, WZ, WY } from './world.js';
import { SOLID } from './blocks.js';
import { moveEntity, freeAt } from './physics.js';
import { G, toast, titleCard, floatText, Parts, shake, stat } from './state.js';
import { buildBoss } from './models.js';
import { hurtPlayer } from './player.js';
import { spawnEnemy, spawnDrop, spawnProj } from './enemies.js';

export const BOSS_INFO = {
  queen: { name: 'Borkenkäfer-Königin', sub: 'Herrscherin der morschen Stämme', hp: 900 },
  owl: { name: 'Nachtschwinge', sub: 'Der Uhu, der nie schläft', hp: 1400 },
  worm: { name: 'Erdwurm-Koloss', sub: 'Er frisst sich durch Stein', hp: 2000 },
  hawk: { name: 'Der Habichtkönig', sub: 'Herr über den Himmel', hp: 2800 },
};

const isNight = t => t < 0.22 || t > 0.79;

export function trySummon(kind, P) {
  if (G.boss) { toast('Ein Boss ist bereits erwacht!', '#ffb070'); return false; }
  const depth = World.surfaceY(P.x, P.z) - P.y;
  const night = isNight(G.time);
  if (kind === 'queen' && depth > 12) { toast('Die Königin kommt nur an die Oberfläche.', '#ffb070'); return false; }
  if (kind === 'owl' && !night) { toast('Nachtschwinge erscheint nur bei Nacht.', '#ffb070'); return false; }
  if (kind === 'worm' && P.y > 26) { toast('Der Koloss lauert tief unter der Erde. Grab dich tiefer (unter Höhe 26)!', '#ffb070'); return false; }
  if (kind === 'hawk' && (night || depth > 6)) { toast('Der Habichtkönig erscheint nur am Taghimmel.', '#ffb070'); return false; }
  G.boss = new Boss(kind, P);
  return true;
}

class Boss {
  constructor(kind, P) {
    this.kind = kind; this.alive = true; this.t = 0; this.st = 0; this.flash = 0; this.phase2 = false;
    this.maxhp = this.hp = BOSS_INFO[kind].hp; this.state = 'enter';
    this.model = buildBoss(kind); G.scene.add(this.model.root);
    const a = Math.random() * Math.PI * 2;
    this.vx = this.vy = this.vz = 0; this.yaw = 0;
    if (kind === 'queen') {
      this.x = P.x + Math.cos(a) * 14; this.z = P.z + Math.sin(a) * 14; this.y = World.surfaceY(this.x, this.z) + 1;
      this.hw = 1.0; this.h = 1.6; this.stepUp = true; this.dmg = 18; this.state = 'walk';
      for (let k = 0; k < 30 && !freeAt(this, this.x, this.y, this.z); k++) this.y += 1;
    } else if (kind === 'owl') {
      this.x = P.x + Math.cos(a) * 20; this.z = P.z + Math.sin(a) * 20; this.y = P.y + 14; this.dmg = 22; this.state = 'circle';
    } else if (kind === 'worm') {
      this.dmg = 26; this.state = 'burrow';
      this.x = P.x + Math.cos(a) * 10; this.y = P.y - 6; this.z = P.z + Math.sin(a) * 10;
      this.segs = []; for (let i = 0; i < 14; i++) this.segs.push([this.x, this.y - i, this.z]);
      this.dir = new THREE.Vector3(0, 1, 0);
    } else {
      this.x = P.x + Math.cos(a) * 30; this.z = P.z + Math.sin(a) * 30; this.y = P.y + 22; this.dmg = 28; this.state = 'circle';
    }
    titleCard(BOSS_INFO[kind].name, BOSS_INFO[kind].sub, '#ff8a5a');
    Snd.play(kind === 'owl' ? 'hoot' : kind === 'hawk' ? 'screech' : 'roar'); shake(0.6);
  }
  center() {
    if (this.kind === 'worm') return this.segs[0];
    if (this.kind === 'queen') return [this.x, this.y + 0.9, this.z];
    return [this.x, this.y + 1, this.z];
  }
  hitboxes() {
    if (this.kind === 'worm') return this.segs.slice(0, 8).map((s, i) => [s[0], s[1], s[2], i === 0 ? 1.0 : 0.85]);
    const c = this.center();
    if (this.kind === 'queen') return [[c[0], c[1], c[2], 1.4]];
    if (this.kind === 'owl') return [[c[0], c[1] + 0.4, c[2], 1.3]];
    return [[c[0], c[1], c[2], 1.5]];
  }
  hurt(dmg, src) {
    if (!this.alive || this.state === 'flee') return;
    let mult = 1;
    if (this.kind === 'worm' && this.state === 'burrow') mult = 0.5;
    dmg = Math.round(dmg * mult);
    this.hp -= dmg; this.flash = 6;
    const c = this.center();
    floatText(c[0], c[1] + 1.5, c[2], dmg, '#ffffff');
    Parts.burst(c[0], c[1], c[2], this.kind === 'worm' ? '#c87a6a' : this.kind === 'queen' ? '#6b4a2a' : '#8a6a48', 6, 3);
    Snd.play('hit');
    if (!this.phase2 && this.hp < this.maxhp / 2) {
      this.phase2 = true; Snd.play('roar'); shake(0.5);
      toast(BOSS_INFO[this.kind].name + ' wird wütend!', '#ff8a5a');
    }
    if (this.hp <= 0) this.defeat();
    void src;
  }
  defeat() {
    const c = this.center();
    this.alive = false;
    G.bosses[this.kind] = 1;
    for (let i = 0; i < 5; i++) setTimeout(() => { Parts.burst(c[0] + rnd(-1, 1), c[1] + rnd(-1, 1), c[2] + rnd(-1, 1), pick(['#ffe08a', '#ff9a6a', '#f4f1e8']), 22, 5, { glow: true }); Snd.play('kill'); }, i * 160);
    shake(1); Snd.play('lvl');
    const D = {
      queen: [['kaeferkrone', 1], ['chitin', 16], ['bernstein', 8], ['larve', 6]],
      owl: [['eulenfeder', 14], ['flughaut', 6], ['herzwurzel', 1]],
      worm: [['wurmherz', 2], ['kristall', 16], ['eisen', 10]],
      hawk: [['krone', 1], ['kristall', 10], ['herzwurzel', 2]],
    }[this.kind];
    for (const [id, n] of D) spawnDrop(id, n, c[0], c[1] + 0.5, c[2]);
    for (const e of G.enemies.slice()) if (e.minion) { G.scene.remove(e.model.root); G.enemies.splice(G.enemies.indexOf(e), 1); }
    titleCard(BOSS_INFO[this.kind].name, 'BESIEGT!', '#ffe08a');
    stat('bossKills');
    if (this.kind === 'hawk') { G.won = true; setTimeout(() => { G.winShown = true; Snd.play('win'); }, 2400); }
    this.remove();
  }
  remove() { G.scene.remove(this.model.root); this.model.dispose(); G.boss = null; }
  flee() { this.state = 'flee'; this.st = 0; toast(BOSS_INFO[this.kind].name + ' zieht sich zurück...', '#c9b8a0'); }

  update(dt, P) {
    this.t++; this.st++; if (this.flash > 0) this.flash--;
    const c = this.center();
    const dx = P.x - c[0], dz = P.z - c[2], dl = Math.hypot(dx, dz) || 1, dist = Math.hypot(dx, P.y - c[1], dz);
    if (this.state !== 'flee' && (P.dead || dist > 80)) this.flee();
    if (this.kind === 'owl' && this.state !== 'flee' && !isNight(G.time)) { toast('Nachtschwinge flieht vor dem Morgenlicht.', '#c9b8a0'); this.flee(); }
    const sp = this.phase2 ? 1.35 : 1;
    const M = this.model, p = M.p;
    if (this.state === 'flee') {
      this.y += 0.15; if (this.kind === 'worm') for (const s of this.segs) s[1] -= 0.2;
      if (this.st > 120) { this.remove(); return; }
    } else if (this.kind === 'queen') {
      // Laufen, Sturmangriff, Brut rufen
      if (this.state === 'walk') {
        this.vx = dx / dl * 2.0 * sp; this.vz = dz / dl * 2.0 * sp; this.yaw = Math.atan2(dx, dz);
        if (this.st > 160 && dist < 16) { this.state = 'charge'; this.st = 0; this.cdx = dx / dl; this.cdz = dz / dl; Snd.play('roar'); }
        if (this.t % Math.round(360 / sp) === 0 && G.enemies.filter(e => e.minion).length < 6) {
          for (let i = 0; i < (this.phase2 ? 3 : 2); i++) spawnEnemy('minibeetle', this.x + rnd(-1, 1), this.y + 0.5, this.z + rnd(-1, 1), true);
          floatText(this.x, this.y + 2.5, this.z, 'Brut!', '#ffb070');
        }
      } else if (this.state === 'charge') {
        if (this.st < 30) { this.vx = this.vz = 0; Parts.burst(this.x, this.y + 0.2, this.z, '#7a4a2a', 1, 2); }
        else { this.vx = this.cdx * 9 * sp; this.vz = this.cdz * 9 * sp; this.yaw = Math.atan2(this.cdx, this.cdz); if (this.st % 6 === 0) Snd.play('dig'); }
        if (this.st > 75 || ((this.hitX || this.hitZ) && this.st > 32)) { this.state = 'walk'; this.st = 0; if (this.hitX || this.hitZ) { shake(0.5); Snd.play('boom'); this.stunT = 50; } }
      }
      this.vy -= 21 * dt;
      if (this.onGround && (this.hitX || this.hitZ) && this.state === 'walk') this.vy = 7;
      moveEntity(this, dt);
      const walk = Math.hypot(this.vx, this.vz) > 0.3;
      for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const lg = p['leg' + i + s]; if (lg) lg.rotation.x = walk ? Math.sin(this.t * 0.4 + i * 2) * 0.4 : 0; }
      if (dist < 2.2 && Math.abs(P.y - this.y) < 1.8) hurtPlayer(P, this.dmg * (this.state === 'charge' ? 1.4 : 1), { x: this.x, z: this.z }, { kind: 'boss', name: BOSS_INFO[this.kind].name });
    } else if (this.kind === 'owl' || this.kind === 'hawk') {
      const hawk = this.kind === 'hawk';
      if (this.state === 'circle') {
        const a = this.t * (hawk ? 0.016 : 0.012) * sp, r = hawk ? 14 : 10;
        const tx = P.x + Math.cos(a) * r, tz = P.z + Math.sin(a) * r, ty = P.y + (hawk ? 9 : 6) + Math.sin(this.t * 0.03) * 1.5;
        this.vx += ((tx - this.x) * 0.8 - this.vx) * 0.05; this.vy += ((ty - this.y) * 0.8 - this.vy) * 0.05; this.vz += ((tz - this.z) * 0.8 - this.vz) * 0.05;
        this.yaw = Math.atan2(this.vx, this.vz);
        // Federn / Windstöße
        const rate = Math.round((hawk ? 70 : 95) / sp);
        if (this.st % rate === rate - 1) {
          const n = hawk ? (this.phase2 ? 5 : 3) : (this.phase2 ? 4 : 3);
          for (let i = 0; i < n; i++) {
            const ox = (i - (n - 1) / 2) * 0.25;
            const tx2 = P.x - this.x + ox * 4, ty2 = P.y + 0.3 - (this.y + 1), tz2 = P.z - this.z, l = Math.hypot(tx2, ty2, tz2) || 1, v = hawk ? 11 : 9;
            spawnProj(hawk ? 'wind' : 'feather', this.x, this.y + 1, this.z, tx2 / l * v, ty2 / l * v, tz2 / l * v, hawk ? 16 : 14, hawk ? 0xd8e8ff : 0xc9b08a);
          }
          Snd.play(hawk ? 'shot' : 'hoot');
        }
        if (this.st > (hawk ? 320 : 400) / sp) { this.state = 'dive'; this.st = 0; Snd.play('screech'); }
      } else if (this.state === 'dive') {
        if (this.st < 25) { this.vx *= 0.9; this.vy = 1.5; this.vz *= 0.9; }
        else {
          if (this.st === 25) { const tx = P.x - this.x, ty = P.y + 0.3 - this.y - 1, tz = P.z - this.z, l = Math.hypot(tx, ty, tz) || 1, v = (hawk ? 20 : 15) * sp; this.vx = tx / l * v; this.vy = ty / l * v; this.vz = tz / l * v; }
          this.yaw = Math.atan2(this.vx, this.vz);
        }
        if (this.st > 70 || this.y < World.topSolid(this.x, this.z) + 1.2) { this.state = 'circle'; this.st = 0; this.vy = 6; }
      }
      this.x += this.vx * dt; this.y += this.vy * dt; this.z += this.vz * dt;
      const ground = World.topSolid(this.x, this.z) + 1;
      if (this.y < ground) { this.y = ground; this.vy = Math.abs(this.vy) * 0.3; }
      const flapA = this.state === 'dive' && this.st > 25 ? 0.2 : Math.sin(this.t * (hawk ? 0.18 : 0.14)) * 0.7;
      p.wingL.rotation.z = flapA; p.wingR.rotation.z = -flapA;
      p.body.rotation.x = this.state === 'dive' && this.st > 25 ? 0.6 : 0;
      if (dist < 2.3) hurtPlayer(P, this.dmg, { x: this.x, z: this.z }, { kind: 'boss', name: BOSS_INFO[this.kind].name });
    } else if (this.kind === 'worm') {
      // Kopf bewegt sich durch Erde, auftauchen und zuschnappen
      const head = this.segs[0];
      const tx = P.x - head[0], ty = P.y + 0.3 - head[1], tz = P.z - head[2], l = Math.hypot(tx, ty, tz) || 1;
      const want = new THREE.Vector3(tx / l, ty / l, tz / l);
      if (this.state === 'burrow') {
        // unter dem Spieler kreisen, dann hochschießen
        want.set(Math.cos(this.t * 0.03), (P.y - 5 - head[1]) * 0.2, Math.sin(this.t * 0.03)).normalize();
        if (this.st > 200 / sp) { this.state = 'lunge'; this.st = 0; Snd.play('roar'); shake(0.6); }
      } else if (this.state === 'lunge') {
        if (this.st > 90) { this.state = 'burrow'; this.st = 0; }
      }
      this.dir.lerp(want, this.state === 'lunge' ? 0.08 : 0.05).normalize();
      const v = (this.state === 'lunge' ? 0.22 : 0.12) * sp;
      head[0] += this.dir.x * v; head[1] += this.dir.y * v; head[2] += this.dir.z * v;
      head[1] = clamp(head[1], 2, WY - 4); head[0] = clamp(head[0], 2, WX - 3); head[2] = clamp(head[2], 2, WZ - 3);
      // Blöcke fressen
      if (this.t % 3 === 0) {
        const hx = Math.floor(head[0]), hy = Math.floor(head[1]), hz = Math.floor(head[2]);
        let ate = 0;
        for (let oy = -1; oy <= 1; oy++) for (let oz = -1; oz <= 1; oz++) for (let ox = -1; ox <= 1; ox++) {
          const id = World.get(hx + ox, hy + oy, hz + oz);
          if (id !== AIR && id !== BEDROCK && (SOLID[id] || id === 28) && World.inside(hx + ox, hy + oy, hz + oz)) { World.b[World.idx(hx + ox, hy + oy, hz + oz)] = AIR; ate++; }
        }
        if (ate) { World.relight(hx, hy, hz); if (this.t % 9 === 0) Snd.play('dig'); Parts.burst(head[0], head[1], head[2], '#7a4f30', 3, 3); }
      }
      // Segmente folgen
      for (let i = 1; i < this.segs.length; i++) {
        const a = this.segs[i - 1], b = this.segs[i];
        const ddx = a[0] - b[0], ddy = a[1] - b[1], ddz = a[2] - b[2], d = Math.hypot(ddx, ddy, ddz) || 1;
        const want2 = 1.0;
        if (d > want2) { b[0] = a[0] - ddx / d * want2; b[1] = a[1] - ddy / d * want2; b[2] = a[2] - ddz / d * want2; }
      }
      for (let i = 0; i < this.segs.length; i++) {
        const s = this.segs[i], g = p['seg' + i];
        g.position.set(s[0] - this.segs[0][0], s[1] - this.segs[0][1], s[2] - this.segs[0][2]);
        if (i === 0) g.lookAt(g.position.x + this.dir.x, g.position.y + this.dir.y, g.position.z + this.dir.z);
      }
      this.x = head[0]; this.y = head[1]; this.z = head[2];
      for (const s of this.segs.slice(0, 6)) if (Math.hypot(P.x - s[0], P.y + 0.25 - s[1], P.z - s[2]) < 1.2) { hurtPlayer(P, this.dmg, { x: s[0], z: s[2] }, { kind: 'boss', name: BOSS_INFO[this.kind].name }); break; }
    }
    M.root.position.set(this.x, this.kind === 'worm' ? this.segs[0][1] : this.y, this.z);
    if (this.kind === 'worm') M.root.position.set(this.segs[0][0], this.segs[0][1], this.segs[0][2]);
    else { let d = this.yaw - M.root.rotation.y; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; M.root.rotation.y += d * 0.12; }
    const cc = this.center();
    M.shade(cc[0], cc[1] + 1, cc[2], this.flash > 0 ? 0.7 : (this.phase2 ? 0.08 + Math.sin(this.t * 0.2) * 0.05 : 0));
  }
}
