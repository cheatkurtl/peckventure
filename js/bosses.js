'use strict';
// ============================================================
//  PECKVENTURE – Die vier Bosse
// ============================================================

function pxArt(w, h, fn) {
  const [c, g] = mkCanvas(w, h);
  const A = {
    r(x, y, ww, hh, col) { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), ww, hh); },
    p(x, y, col) { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), 1, 1); },
    e(cx, cy, rx, ry, col) {
      g.fillStyle = col;
      for (let dy = -ry; dy <= ry; dy++) { const w2 = Math.round(rx * Math.sqrt(Math.max(0, 1 - (dy * dy) / (ry * ry)))); g.fillRect(Math.round(cx - w2), Math.round(cy + dy), w2 * 2 + 1, 1); }
    },
    line(x0, y0, x1, y1, col) {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      g.fillStyle = col; for (let i = 0; i <= n; i++) g.fillRect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), 1, 1);
    },
  };
  fn(A, g);
  return outline(c, '#120a08');
}
function outline(src, col) {
  const [c, g] = mkCanvas(src.width + 2, src.height + 2);
  const dark = tintCanvas(src, col);
  for (const [dx, dy] of [[0, 1], [2, 1], [1, 0], [1, 2]]) g.drawImage(dark, dx, dy);
  g.drawImage(src, 1, 1);
  return c;
}

function buildBossSprites() {
  const S = {};
  // --- Borkenkäfer-Königin ---
  const queen = (legs, wings) => pxArt(44, 30, A => {
    if (wings) { A.e(12, 7, 10, 5, 'rgba(207,232,255,0.55)'); A.e(20, 5, 9, 4, 'rgba(230,244,255,0.5)'); A.line(4, 8, 20, 4, 'rgba(255,255,255,0.6)'); }
    const ly = 21;
    for (let i = 0; i < 3; i++) {
      const lx = 10 + i * 9, o = (legs + i) % 2 ? 2 : -1;
      A.line(lx, ly - 2, lx - 3 + o, ly + 3, '#2a1a10'); A.line(lx - 3 + o, ly + 3, lx - 1 + o, ly + 7, '#2a1a10');
      A.line(lx + 3, ly - 2, lx + 6 - o, ly + 3, '#2a1a10'); A.line(lx + 6 - o, ly + 3, lx + 8 - o, ly + 7, '#3a2414');
    }
    A.e(17, 15, 15, 9, '#5a3418');
    for (let x = 5; x < 31; x += 4) A.line(x, 8, x + 1, 22, '#3e220e');
    A.e(15, 11, 10, 4, '#8b5a30'); A.e(13, 10, 5, 2, '#b07a45');
    A.e(33, 15, 6, 6, '#4a2a14'); A.e(32, 12, 3, 2, '#6b4428');
    A.e(39, 16, 3, 4, '#2b1d14');
    A.p(40, 14, '#f2d16b'); A.p(41, 14, '#f2d16b'); A.p(40, 15, '#c9a23a');
    A.line(41, 19, 43, 21, '#1a100a'); A.line(41, 12, 43, 10, '#1a100a');
    // Krone
    A.r(29, 6, 8, 2, '#f2d16b'); A.p(29, 4, '#f2d16b'); A.p(29, 5, '#f2d16b'); A.p(32, 3, '#f2d16b'); A.p(32, 4, '#f2d16b'); A.p(32, 5, '#f2d16b'); A.p(36, 4, '#f2d16b'); A.p(36, 5, '#f2d16b'); A.p(32, 6, '#d33a2c'); A.r(29, 8, 8, 1, '#c9a23a');
  });
  S.queen = [queen(0, false), queen(1, false), queen(0, true), queen(1, true)].map(c => [c, flipCanvas(c)]);

  // --- Uhu Nachtschwinge ---
  const owl = (spread, blink) => pxArt(70, 40, A => {
    const cx = 35;
    if (spread) {
      for (let i = 0; i < 8; i++) { A.line(cx - 8, 16 + i, cx - 34 + i, 6 + i * 3, i % 2 ? '#6b4a2e' : '#8a6440'); A.line(cx + 8, 16 + i, cx + 34 - i, 6 + i * 3, i % 2 ? '#6b4a2e' : '#8a6440'); }
      for (let i = 0; i < 4; i++) { A.line(cx - 30 + i * 6, 10 + i * 4, cx - 26 + i * 6, 14 + i * 4, '#d8c49a'); A.line(cx + 30 - i * 6, 10 + i * 4, cx + 26 - i * 6, 14 + i * 4, '#d8c49a'); }
    } else {
      A.e(cx - 12, 23, 5, 11, '#6b4a2e'); A.e(cx + 12, 23, 5, 11, '#6b4a2e');
      for (let y = 15; y < 33; y += 3) { A.r(cx - 15, y, 5, 1, '#8a6440'); A.r(cx + 11, y, 5, 1, '#8a6440'); }
    }
    A.e(cx, 24, 12, 12, '#8a6440');
    A.e(cx, 27, 8, 9, '#d8c49a');
    for (let y = 20; y < 36; y += 3) for (let x = cx - 6; x < cx + 7; x += 3) A.r(x, y, 2, 1, '#8a6440');
    A.e(cx, 12, 11, 8, '#8a6440');
    A.line(cx - 10, 2, cx - 7, 7, '#5a3e24'); A.line(cx - 9, 2, cx - 6, 7, '#6b4a2e');
    A.line(cx + 10, 2, cx + 7, 7, '#5a3e24'); A.line(cx + 9, 2, cx + 6, 7, '#6b4a2e');
    A.e(cx - 5, 13, 5, 4, '#c9a878'); A.e(cx + 5, 13, 5, 4, '#c9a878');
    if (blink) { A.r(cx - 7, 13, 5, 1, '#3a2414'); A.r(cx + 3, 13, 5, 1, '#3a2414'); }
    else {
      A.e(cx - 5, 13, 2, 2, '#f29a1a'); A.e(cx + 5, 13, 2, 2, '#f29a1a');
      A.r(cx - 5, 12, 2, 2, '#111'); A.r(cx + 5, 12, 2, 2, '#111'); A.p(cx - 5, 12, '#fff'); A.p(cx + 5, 12, '#fff');
    }
    A.r(cx - 1, 16, 2, 3, '#3a3030'); A.p(cx, 19, '#3a3030');
    A.r(cx - 6, 36, 3, 2, '#f2c230'); A.r(cx + 4, 36, 3, 2, '#f2c230');
  });
  S.owl = [owl(false, false), owl(true, false), owl(false, true)];

  // --- Erdwurm-Koloss ---
  S.wormSeg = pxArt(16, 16, A => {
    A.e(8, 8, 7, 7, '#9a5a4a'); A.e(7, 6, 5, 4, '#b8766a'); A.e(6, 5, 2, 1, '#d8a090');
    A.r(1, 7, 14, 1, '#6a3a30'); A.r(2, 10, 12, 1, '#6a3a30');
  });
  S.wormHead = pxArt(20, 20, A => {
    A.e(10, 10, 9, 9, '#8a4a3c'); A.e(9, 7, 6, 5, '#a8645a');
    A.e(15, 10, 4, 6, '#2a1010');
    for (let i = 0; i < 4; i++) { A.p(13 + (i % 2), 5 + i * 3, '#f4f1e8'); A.p(18, 6 + i * 2.5, '#e8e0d0'); }
    A.r(7, 5, 2, 2, '#ff4a3a'); A.r(7, 13, 2, 2, '#ff4a3a');
  });
  S.wormTail = pxArt(12, 12, A => { A.e(6, 6, 5, 5, '#9a5a4a'); A.e(5, 5, 3, 2, '#b8766a'); });

  // --- Habichtkönig ---
  const hawk = (wingUp, angry) => pxArt(62, 36, A => {
    const wy = wingUp ? -1 : 1;
    // Schwanz
    for (let i = 0; i < 5; i++) A.line(16, 18, 2, 14 + i * 2, i % 2 ? '#4e5660' : '#6d7884');
    A.line(4, 15, 4, 22, '#e9e2d0'); A.line(8, 15, 8, 21, '#2e343c');
    // Flügel hinten
    for (let i = 0; i < 7; i++) A.line(22 + i * 2, 15, 12 + i * 3, 15 + wy * (14 - i), i % 2 ? '#4e5660' : '#5d6874');
    // Körper
    A.e(28, 19, 12, 6, '#6d7884');
    A.e(30, 21, 9, 3, '#e9e2d0');
    for (let x = 23; x < 38; x += 3) A.r(x, 21, 2, 1, '#6d7884');
    for (let x = 24; x < 37; x += 3) A.r(x, 23, 2, 1, '#6d7884');
    // Flügel vorne
    for (let i = 0; i < 8; i++) A.line(26 + i * 2, 16, 18 + i * 4, 17 + wy * (16 - i * 1.5), i % 2 ? '#5d6874' : '#7d8794');
    for (let i = 0; i < 4; i++) A.line(20 + i * 6, 17 + wy * 15, 22 + i * 6, 17 + wy * 13, '#2e343c');
    // Kopf
    A.e(42, 13, 6, 5, '#5a6470');
    A.r(37, 10, 10, 1, '#f4f1e8');
    A.r(43, 12, 2, 2, angry ? '#ff5a2a' : '#f2a030'); A.p(44, 12, '#111');
    A.r(47, 13, 3, 2, '#f2c230'); A.r(49, 14, 3, 2, '#2a2a30'); A.p(51, 16, '#2a2a30');
    // Krone
    A.r(38, 6, 8, 2, '#f2d16b'); A.p(38, 5, '#f2d16b'); A.p(41, 4, '#f2d16b'); A.p(41, 5, '#f2d16b'); A.p(45, 5, '#f2d16b'); A.p(41, 6, '#7fe0ff');
    // Fänge
    A.r(30, 25, 2, 3, '#f2c230'); A.r(34, 25, 2, 3, '#f2c230');
  });
  S.hawk = [hawk(true, false), hawk(false, false), hawk(true, true), hawk(false, true)].map(c => [c, flipCanvas(c)]);
  return S;
}

const BOSS_INFO = {
  queen: { name: 'Borkenkäfer-Königin', sub: 'Herrscherin der morschen Stämme' },
  owl: { name: 'Nachtschwinge', sub: 'Der Uhu, der nie schläft' },
  worm: { name: 'Erdwurm-Koloss', sub: 'Er frisst sich durch Stein' },
  hawk: { name: 'Der Habichtkönig', sub: 'Herr über den Himmel' },
};

const Bosses = {
  trySummon(kind) {
    const P = Game.P;
    if (Game.boss) { toast('Ein Boss ist bereits erwacht!', '#ffb070'); return false; }
    const tx = Math.floor((P.x + P.w / 2) / TS), ty = Math.floor(P.y / TS);
    const depth = ty - World.surfaceAt(tx);
    const night = Sky.isNight(Game.time);
    if (kind === 'queen' && depth > 30) { toast('Die Königin kommt nur an die Oberfläche.', '#ffb070'); return false; }
    if (kind === 'owl' && !night) { toast('Nachtschwinge erscheint nur bei Nacht.', '#ffb070'); return false; }
    if (kind === 'worm' && depth < 40) { toast('Der Koloss lauert tief unter der Erde. Grab dich tiefer!', '#ffb070'); return false; }
    if (kind === 'hawk' && (night || depth > 15)) { toast('Der Habichtkönig erscheint nur am Taghimmel.', '#ffb070'); return false; }
    this.spawn(kind);
    return true;
  },
  spawn(kind) {
    const P = Game.P, side = Math.random() < 0.5 ? -1 : 1;
    let b;
    const base = { kind, st: 0, vx: 0, vy: 0, face: -side, flash: 0, t: 0, phase2: false, onGround: false, minionT: 0 };
    if (kind === 'queen') {
      const x = P.x + side * 170, tx = clamp(Math.floor(x / TS), 5, WW - 6);
      b = Object.assign(base, { x: tx * TS, y: (World.top[tx] - 4) * TS, w: 36, h: 20, hp: 750, dmg: 18, state: 'walk', stepUp: true });
    } else if (kind === 'owl') {
      b = Object.assign(base, { x: P.x + side * 160, y: P.y - 140, w: 30, h: 30, hp: 1250, dmg: 22, state: 'hover', side });
    } else if (kind === 'worm') {
      b = Object.assign(base, { x: P.x + side * 60, y: P.y + 160, w: 18, h: 18, hp: 2100, dmg: 24, state: 'dig', ang: -Math.PI / 2, spd: 3, trail: [], segs: [], inSolid: true, sndT: 0 });
      for (let i = 0; i < 16; i++) b.segs.push({ x: b.x, y: b.y + i * 9 });
      for (let i = 0; i < 200; i++) b.trail.push({ x: b.x, y: b.y + i });
    } else if (kind === 'hawk') {
      b = Object.assign(base, { x: P.x - side * 200, y: P.y - 160, w: 40, h: 22, hp: 3400, dmg: 28, state: 'circle', ang: 0, tx: 0, ty: 0, dir: 1 });
    }
    b.maxhp = b.hp;
    Game.boss = b;
    const inf = BOSS_INFO[kind];
    titleCard(inf.name, inf.sub, '#ff9a6a');
    Snd.play(kind === 'owl' ? 'hoot' : kind === 'hawk' ? 'screech' : 'roar');
    shake(6);
  },
  center(b) {
    if (b.kind === 'worm') return [b.x, b.y];
    return [b.x + b.w / 2, b.y + b.h / 2];
  },
  hitTest(b, px, py) {
    if (b.kind === 'worm') {
      if (dist(px, py, b.x, b.y) < 10) return true;
      for (const s of b.segs) if (dist(px, py, s.x, s.y) < 8) return true;
      return false;
    }
    return px > b.x - 2 && px < b.x + b.w + 2 && py > b.y - 2 && py < b.y + b.h + 2;
  },
  touches(b, P) {
    const pcx = P.x + P.w / 2, pcy = P.y + P.h / 2;
    if (b.kind === 'worm') {
      if (dist(pcx, pcy, b.x, b.y) < 13) return true;
      for (const s of b.segs) if (dist(pcx, pcy, s.x, s.y) < 11) return true;
      return false;
    }
    return overlap(b, P);
  },
  hurt(b, dmg, fromX) {
    if (b.state === 'flee') return;
    const crit = Math.random() < Prog.crit(); if (crit) { dmg = Math.round(dmg * 1.6); Snd.play('crit'); }
    b.hp -= dmg; b.flash = 6;
    const c = this.center(b);
    floatText(c[0], c[1] - 14, dmg, crit ? '#ffe08a' : '#ffffff', crit);
    Snd.play('hit');
    burst(c[0], c[1], b.kind === 'worm' ? '#9a5a4a' : b.kind === 'queen' ? '#8b5a30' : '#b48a5a', 4, 1.5);
    if (!b.phase2 && b.hp < b.maxhp * 0.5) {
      b.phase2 = true;
      toast(BOSS_INFO[b.kind].name + ' wird wütend!', '#ff7a5a');
      Snd.play(b.kind === 'owl' ? 'hoot' : b.kind === 'hawk' ? 'screech' : 'roar'); shake(5);
      if (b.kind === 'hawk') { for (let i = 0; i < 2; i++) spawnEnemy('hawklet', b.x + i * 20, b.y - 20, true); }
    }
    if (b.hp <= 0) this.defeat(b);
  },
  defeat(b) {
    const c = this.center(b);
    Game.boss = null;
    Game.bosses[b.kind] = 1; Prog.gain(260); Prog.event('boss');
    for (let i = 0; i < 4; i++) setTimeout(() => { burst(c[0] + rnd(-20, 20), c[1] + rnd(-15, 15), pick(['#ffe08a', '#ff9a6a', '#f4f1e8']), 16, 3); Snd.play('kill'); }, i * 160);
    shake(10); Snd.play('lvl');
    const D = {
      queen: [['kaeferkrone', 1], ['chitin', 16], ['bernstein', 8], ['larve', 6]],
      owl: [['eulenfeder', 14], ['flughaut', 6], ['herzwurzel', 1]],
      worm: [['wurmherz', 2], ['kristall', 16], ['eisen', 10]],
      hawk: [['krone', 1], ['kristall', 10], ['herzwurzel', 2]],
    }[b.kind];
    for (const [id, n] of D) spawnDrop(id, n, c[0], c[1]);
    Game.enemies = Game.enemies.filter(e => !e.minion);
    if (b.kind === 'worm') for (const s of b.segs) burst(s.x, s.y, '#9a5a4a', 4, 2);
    titleCard(BOSS_INFO[b.kind].name, 'BESIEGT!', '#ffe08a');
    if (b.kind === 'hawk') { Game.won = true; setTimeout(() => { Game.winShown = true; Snd.play('win'); }, 2200); }
  },
  flee(b, silent) {
    b.state = 'flee'; b.st = 0;
    if (!silent || b.kind !== 'worm') toast(BOSS_INFO[b.kind].name + ' zieht sich zurück...', '#c9b8a0');
  },

  update(b) {
    const P = Game.P;
    b.t++; b.st++; if (b.flash > 0) b.flash--;
    const pcx = P.x + P.w / 2, pcy = P.y + P.h / 2;
    const c = this.center(b);
    if (b.state !== 'flee' && (dist(c[0], c[1], pcx, pcy) > 1400 || P.dead)) this.flee(b, P.dead);
    if (b.kind === 'owl' && b.state !== 'flee' && !Sky.isNight(Game.time)) { toast('Nachtschwinge flieht vor dem Morgenlicht.', '#c9b8a0'); b.state = 'flee'; b.st = 0; }
    if (b.state === 'flee') {
      if (b.kind === 'worm') { b.y += 3; this.wormSegs(b); } else if (b.kind === 'queen') { b.vy -= 0.3; b.y += b.vy; } else { b.y -= 4; b.x += b.face * 2; }
      if (b.st > 120) Game.boss = null;
      return;
    }
    this[b.kind](b, P, pcx, pcy);
    if (!P.dead && this.touches(b, P)) hurtPlayer(P, b.dmg, c[0]);
  },

  queen(b, P, pcx, pcy) {
    const bcx = b.x + b.w / 2;
    const spd = b.phase2 ? 1.35 : 1.0;
    const grav = () => { b.vy = Math.min(b.vy + 0.25, 7); };
    switch (b.state) {
      case 'walk':
        b.face = pcx < bcx ? -1 : 1;
        b.vx = b.face * spd; grav(); physMove(b);
        if (b.hitX && b.onGround) b.vy = -5;
        if (b.st > (b.phase2 ? 110 : 150)) {
          const r = Math.random(); b.st = 0;
          if (b.phase2 && r < 0.35) b.state = 'fly';
          else if (r < 0.7) { b.state = 'jump'; b.vy = -6.4; b.vx = clamp((pcx - bcx) / 38, -3.5, 3.5); Snd.play('jump'); }
          else b.state = 'summon';
        }
        break;
      case 'jump':
        grav(); physMove(b);
        if (b.onGround && b.st > 8) { this.slam(b, 55); b.state = 'walk'; b.st = 0; }
        break;
      case 'summon':
        b.vx = 0; grav(); physMove(b);
        if (b.st === 30) { for (let i = 0; i < (b.phase2 ? 3 : 2); i++) spawnEnemy('minibeetle', b.x + 8 + i * 8, b.y + b.h - 8, true); Snd.play('roar'); burst(bcx, b.y + b.h, '#6b4428', 10, 2); }
        if (b.st > 55) { b.state = 'walk'; b.st = 0; }
        break;
      case 'fly': {
        const tx = pcx - b.w / 2, ty = pcy - 80;
        b.vx += (tx - b.x) * 0.006; b.vy += (ty - b.y) * 0.006; b.vx *= 0.92; b.vy *= 0.92;
        b.x += b.vx; b.y += b.vy; b.face = pcx < bcx ? -1 : 1;
        if (b.st > 100) { b.state = 'dive'; b.st = 0; b.vx = 0; b.vy = 1; }
        break;
      }
      case 'dive':
        b.vy = Math.min(b.vy + 0.6, 8); b.vx = 0;
        physMove(b);
        if (b.onGround || b.st > 90) { this.slam(b, 80); b.state = 'walk'; b.st = 0; }
        break;
    }
  },
  slam(b, r) {
    const P = Game.P;
    Snd.play('boom'); shake(7);
    burst(b.x + b.w / 2, b.y + b.h, '#7a4a2a', 16, 2.5);
    part(b.x + b.w / 2, b.y + b.h, 0, 0, '#c9b8a0', 18, { kind: 'ring', r: 4, grow: 3.5, grav: 0 });
    if (!P.dead && P.onGround && Math.abs(P.x + P.w / 2 - b.x - b.w / 2) < r && Math.abs(P.y + P.h - b.y - b.h) < 20) hurtPlayer(P, Math.round(b.dmg * 0.8), b.x + b.w / 2);
  },

  owl(b, P, pcx, pcy) {
    const bcx = b.x + b.w / 2, bcy = b.y + b.h / 2;
    switch (b.state) {
      case 'hover': {
        const tx = pcx + b.side * 95 - b.w / 2, ty = pcy - 85 + Math.sin(b.t * 0.05) * 12;
        b.vx += (tx - b.x) * 0.005; b.vy += (ty - b.y) * 0.005; b.vx *= 0.92; b.vy *= 0.92;
        b.x += b.vx; b.y += b.vy;
        const every = b.phase2 ? 42 : 58;
        if (b.st % every === every - 1) {
          const n = b.phase2 ? 7 : 5, a0 = Math.atan2(pcy - bcy, pcx - bcx);
          for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * 0.17; shoot(bcx, bcy + 4, Math.cos(a) * 2.7, Math.sin(a) * 2.7, 'feather', 16); }
          Snd.play('shot');
        }
        if (b.phase2 && b.st === 120) {
          for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; shoot(bcx, bcy, Math.cos(a) * 2, Math.sin(a) * 2, 'feather', 15); }
          Snd.play('hoot');
        }
        if (b.st > 210) { b.state = 'tele'; b.st = 0; }
        break;
      }
      case 'tele':
        b.x += Math.sin(b.st) * 0.8; b.vx = 0; b.vy = 0;
        if (b.st > 30) {
          const a = Math.atan2(pcy - bcy, pcx - bcx), sp = b.phase2 ? 7 : 6;
          b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp; b.state = 'swoop'; b.st = 0; Snd.play('hoot');
        }
        break;
      case 'swoop':
        b.x += b.vx; b.y += b.vy; b.vy -= 0.06;
        if (b.st > 50) { b.state = 'rise'; b.st = 0; }
        break;
      case 'rise':
        b.vx *= 0.95; b.vy = b.vy * 0.9 - 0.25; b.x += b.vx; b.y += b.vy;
        if (b.st > 35) { b.state = 'hover'; b.st = 0; b.side = pcx < bcx ? 1 : -1; }
        break;
    }
  },

  worm(b, P, pcx, pcy) {
    const tx = Math.floor(b.x / TS), ty = Math.floor(b.y / TS);
    const solidHere = T[World.get(tx, ty)].solid || World.wall(tx, ty) > 0 && b.y > World.surfaceAt(tx) * TS + 40;
    const want = Math.atan2(pcy - b.y, pcx - b.x);
    let da = want - b.ang; while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2;
    const spd = b.phase2 ? 3.8 : 3.1;
    if (solidHere) {
      b.ang += clamp(da, -0.055, 0.055);
      b.vx = Math.cos(b.ang) * spd; b.vy = Math.sin(b.ang) * spd;
      if (!b.inSolid) { b.inSolid = true; Snd.play('dig'); burst(b.x, b.y, '#7a4a2a', 10, 2); shake(2); }
      if (b.t % 4 === 0) part(b.x + rnd(-6, 6), b.y + rnd(-6, 6), rnd(-1, 1), rnd(-1, 0), '#6b4a30', 20);
      if (--b.sndT <= 0) { Snd.play('dig'); b.sndT = 24; }
    } else {
      if (b.inSolid) {
        b.inSolid = false; Snd.play('roar'); shake(4); burst(b.x, b.y, '#7a4a2a', 16, 2.5);
        if (b.phase2) for (let i = 0; i < 4; i++) shoot(b.x, b.y, rnd(-2.5, 2.5), rnd(-4.5, -2.5), 'rock', 18, { grav: 0.15 });
      }
      b.vy += 0.17; b.vx += Math.cos(want) * 0.03;
      const sp = Math.hypot(b.vx, b.vy); if (sp > 7) { b.vx *= 7 / sp; b.vy *= 7 / sp; }
      b.ang = Math.atan2(b.vy, b.vx);
    }
    b.x += b.vx; b.y += b.vy;
    b.y = Math.min(b.y, (WH - 5) * TS);
    this.wormSegs(b);
  },
  wormSegs(b) {
    b.trail.unshift({ x: b.x, y: b.y });
    if (b.trail.length > 400) b.trail.pop();
    let acc = 0, si = 0, need = 11;
    for (let i = 1; i < b.trail.length && si < b.segs.length; i++) {
      acc += dist(b.trail[i].x, b.trail[i].y, b.trail[i - 1].x, b.trail[i - 1].y);
      if (acc >= need) { b.segs[si].x = b.trail[i].x; b.segs[si].y = b.trail[i].y; si++; need += 10; }
    }
  },

  hawk(b, P, pcx, pcy) {
    const bcx = b.x + b.w / 2, bcy = b.y + b.h / 2;
    const ease = (tx, ty, k) => { b.vx += (tx - b.x) * k; b.vy += (ty - b.y) * k; b.vx *= 0.9; b.vy *= 0.9; b.x += b.vx; b.y += b.vy; };
    if (b.phase2 && ++b.minionT % 600 === 0 && Game.enemies.filter(e => e.minion).length < 3) spawnEnemy('hawklet', b.x, b.y, true);
    switch (b.state) {
      case 'circle':
        b.ang += 0.018 * b.dir;
        ease(pcx + Math.cos(b.ang) * 130 - b.w / 2, pcy - 75 + Math.sin(b.ang * 2) * 25 - b.h / 2, 0.006);
        b.face = b.vx >= 0 ? 1 : -1;
        if (b.st % (b.phase2 ? 32 : 46) === 0) { const a = Math.atan2(pcy - bcy, pcx - bcx); shoot(bcx, bcy, Math.cos(a) * 2.3, Math.sin(a) * 2.3, 'wind', 20, { home: 0.025, life: 220, r: 4 }); Snd.play('shot'); }
        if (b.phase2 && b.st % 140 === 70) { for (let i = 0; i < 7; i++) shoot(pcx + rnd(-110, 110), pcy - VH / 2 - rnd(0, 60), rnd(-0.3, 0.3), 2.2, 'feather', 18, { life: 260 }); }
        if (b.st > 240) { b.st = 0; b.state = Math.random() < 0.5 ? 'chargeSet' : 'diveSet'; b.dir = pcx < bcx ? -1 : 1; }
        break;
      case 'chargeSet':
        b.tx = pcx + (pcx < bcx ? 170 : -170) - b.w / 2; b.ty = pcy - b.h / 2 - 2;
        ease(b.tx, b.ty, 0.02); b.face = pcx < bcx ? -1 : 1;
        if (b.st > 40) { b.state = 'chargeTele'; b.st = 0; Snd.play('screech'); }
        break;
      case 'chargeTele':
        b.vx = 0; b.vy = 0; b.face = pcx < bcx ? -1 : 1; b.ty = pcy - b.h / 2;
        b.y += (b.ty - b.y) * 0.1;
        if (b.st > (b.phase2 ? 22 : 32)) { b.state = 'charge'; b.st = 0; b.vx = b.face * (b.phase2 ? 9.5 : 8.2); }
        break;
      case 'charge':
        b.x += b.vx;
        if (b.st % 3 === 0) part(b.x + b.w / 2, b.y + b.h / 2, -b.vx * 0.1, rnd(-0.3, 0.3), '#cfe8ff', 16, { grav: 0 });
        if (b.st > 48) { b.state = 'circle'; b.st = 0; b.vx *= 0.3; }
        break;
      case 'diveSet':
        ease(pcx - b.w / 2, pcy - 150, 0.02);
        if (b.st > 38) { b.state = 'diveTele'; b.st = 0; }
        break;
      case 'diveTele':
        b.vx = 0; b.vy = 0; b.x += (pcx - b.w / 2 - b.x) * 0.08;
        if (b.st > (b.phase2 ? 16 : 24)) { b.state = 'dive'; b.st = 0; b.vy = 2; Snd.play('screech'); }
        break;
      case 'dive':
        b.vy = Math.min(b.vy + 0.7, 10); b.y += b.vy;
        if (b.st > 40 || b.y > pcy + 90) { b.state = 'circle'; b.st = 0; b.vy = -4; }
        break;
    }
  },

  draw(b, cx, cy) {
    const S = Game.bossSpr;
    let img;
    if (b.kind === 'queen') {
      const flying = b.state === 'fly' || b.state === 'dive' || (b.state === 'flee');
      const f = (flying ? 2 : 0) + ((b.t >> (flying ? 1 : 3)) & 1) * (Math.abs(b.vx) > 0.1 || flying ? 1 : 0);
      img = S.queen[f][b.face > 0 ? 0 : 1];
      this.blit(img, b.x + b.w / 2 - img.width / 2 - cx, b.y + b.h - img.height + 4 - cy, b.flash);
    } else if (b.kind === 'owl') {
      const spread = b.state === 'swoop' || b.state === 'rise' || ((b.t >> 4) & 1) && b.state === 'hover';
      const blink = !spread && b.t % 150 < 6;
      img = S.owl[spread ? 1 : blink ? 2 : 0];
      if (b.state === 'tele' && b.st % 6 < 3) img = S.owl[0];
      this.blit(img, b.x + b.w / 2 - img.width / 2 - cx, b.y + b.h / 2 - img.height / 2 - cy, b.flash);
      if (b.state === 'tele') { ctx.fillStyle = '#ffdf40'; ctx.fillRect(Math.round(b.x + b.w / 2 - 6 - cx), Math.round(b.y + b.h / 2 - 9 - cy), 3, 3); ctx.fillRect(Math.round(b.x + b.w / 2 + 4 - cx), Math.round(b.y + b.h / 2 - 9 - cy), 3, 3); }
    } else if (b.kind === 'worm') {
      for (let i = b.segs.length - 1; i >= 0; i--) {
        const s = b.segs[i], im = i === b.segs.length - 1 ? S.wormTail : S.wormSeg;
        this.blit(im, s.x - im.width / 2 - cx, s.y - im.height / 2 - cy, b.flash);
      }
      ctx.save(); ctx.translate(Math.round(b.x - cx), Math.round(b.y - cy)); ctx.rotate(b.ang);
      ctx.drawImage(b.flash ? whiteOf(S.wormHead) : S.wormHead, -11, -11); ctx.restore();
    } else if (b.kind === 'hawk') {
      const f = ((b.t >> (b.state === 'charge' || b.state === 'dive' ? 1 : 3)) & 1) + (b.phase2 ? 2 : 0);
      img = S.hawk[f][b.face > 0 ? 0 : 1];
      this.blit(img, b.x + b.w / 2 - img.width / 2 - cx, b.y + b.h / 2 - img.height / 2 - cy, b.flash);
      if (b.state === 'chargeTele' && b.st % 4 < 2) {
        ctx.fillStyle = 'rgba(255,90,60,0.6)';
        const y = Math.round(b.y + b.h / 2 - cy), x0 = b.face > 0 ? b.x + b.w - cx : 0, x1 = b.face > 0 ? VW : b.x - cx;
        for (let x = Math.round(x0); x < x1; x += 4) ctx.fillRect(x, y, 2, 1);
      }
      if (b.state === 'diveTele' && b.st % 4 < 2) {
        ctx.fillStyle = 'rgba(255,90,60,0.6)';
        const x = Math.round(b.x + b.w / 2 - cx);
        for (let y = Math.round(b.y + b.h - cy); y < VH; y += 4) ctx.fillRect(x, y, 1, 2);
      }
    }
  },
  blit(img, x, y, flash) { ctx.drawImage(flash ? whiteOf(img) : img, Math.round(x), Math.round(y)); },
};
