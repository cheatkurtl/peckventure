'use strict';
// ============================================================
//  PECKVENTURE – Spielfiguren: Specht, Gegner, Bosse, Effekte
// ============================================================

const Game = {
  P: null, enemies: [], boss: null, projs: [], drops: [], parts: [], texts: [],
  time: 0.3, day: 1, frame: 0, camX: 0, camY: 0, shake: 0,
  bosses: { queen: 0, owl: 0, worm: 0, hawk: 0 }, stats: {}, quest: 0, questFlash: 0, toasts: [], title: null, won: false, winShown: false,
  spr: null, enemySpr: null, bossSpr: null, playTime: 0, kills: 0,
};
const REACH = 46;

// ---------- Inventar ----------
function addItem(inv, id, n) {
  for (let i = 0; i < inv.length && n > 0; i++) { const s = inv[i]; if (s && s.id === id && s.n < 999) { const a = Math.min(n, 999 - s.n); s.n += a; n -= a; } }
  for (let i = 0; i < inv.length && n > 0; i++) { if (!inv[i]) { const a = Math.min(n, 999); inv[i] = { id, n: a }; n -= a; } }
  return n;
}
function canAdd(inv, id) { return inv.some(s => !s || (s.id === id && s.n < 999)); }
function countItem(inv, id) { let c = 0; for (const s of inv) if (s && s.id === id) c += s.n; return c; }
function removeItem(inv, id, n) {
  for (let i = inv.length - 1; i >= 0 && n > 0; i--) { const s = inv[i]; if (s && s.id === id) { const a = Math.min(n, s.n); s.n -= a; n -= a; if (!s.n) inv[i] = null; } }
}

// ---------- Effekte ----------
function toast(txt, col) {
  const last = Game.toasts[Game.toasts.length - 1];
  if (last && last.txt === txt) { last.t = 200; return; }
  Game.toasts.push({ txt, col: col || '#f3e3c3', t: 200 });
  if (Game.toasts.length > 4) Game.toasts.shift();
}
function floatText(x, y, s, col, big) { Game.texts.push({ x, y, s: String(s), col: col || '#fff', life: 60, big: !!big, vx: rnd(-0.3, 0.3) }); }
function part(x, y, vx, vy, col, life, o) {
  if (Game.parts.length > 900) Game.parts.shift();
  Game.parts.push(Object.assign({ x, y, vx, vy, col, life, max: life, sz: 1, grav: 0.12, kind: 'dot' }, o || {}));
}
function burst(x, y, col, n, spd, o) { for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, s = Math.random() * (spd || 2); part(x, y, Math.cos(a) * s, Math.sin(a) * s - 0.5, col, irnd(18, 40), o); } }
function shake(v) { if (opts.shake) Game.shake = Math.max(Game.shake, v); }
function titleCard(txt, sub, col) { Game.title = { txt, sub, col: col || '#ffe08a', t: 220 }; }

// ---------- Physik ----------
function rectSolid(x, y, w, h) {
  const x0 = Math.floor(x / TS), x1 = Math.floor((x + w - 0.01) / TS), y0 = Math.floor(y / TS), y1 = Math.floor((y + h - 0.01) / TS);
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (T[World.get(tx, ty)].solid) return true;
  return false;
}
function platformRow(e, ty) {
  const x0 = Math.floor(e.x / TS), x1 = Math.floor((e.x + e.w - 0.01) / TS);
  for (let tx = x0; tx <= x1; tx++) if (World.get(tx, ty) === PLATFORM) return true;
  return false;
}
function physMove(e, dropThrough) {
  const wasGround = e.onGround;
  e.onGround = false; e.hitX = false;
  const dx = e.vx, dy = e.vy;
  const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy))));
  let sx = dx / steps, sy = dy / steps, stepped = false;
  for (let i = 0; i < steps; i++) {
    if (sx) {
      e.x += sx;
      if (rectSolid(e.x, e.y, e.w, e.h)) {
        if (e.stepUp && wasGround && !stepped && !rectSolid(e.x, e.y - TS, e.w, e.h)) { e.y -= TS; stepped = true; e.stepAnim = TS; }
        else { e.x -= sx; e.hitX = true; sx = 0; }
      }
    }
    if (sy) {
      const oldB = e.y + e.h;
      e.y += sy;
      if (rectSolid(e.x, e.y, e.w, e.h)) {
        e.y -= sy;
        if (sy > 0) { e.onGround = true; const sn = Math.ceil((e.y + e.h - 0.001) / TS) * TS - e.h; if (!rectSolid(e.x, sn, e.w, e.h)) e.y = sn; }
        e.vy = 0; sy = 0;
      } else if (sy > 0 && !dropThrough) {
        const ty = Math.floor((e.y + e.h - 0.01) / TS);
        if (oldB <= ty * TS + 0.01 && platformRow(e, ty)) { e.y = ty * TS - e.h; e.onGround = true; e.vy = 0; sy = 0; }
      }
    }
  }
  if (e.hitX) e.vx = 0;
  if (!e.onGround && e.vy >= 0) {
    if (rectSolid(e.x, e.y + 0.5, e.w, e.h)) e.onGround = true;
    else if (!dropThrough) { const b = e.y + e.h; const ty = Math.round(b / TS); if (Math.abs(b - ty * TS) < 0.6 && platformRow(e, ty)) e.onGround = true; }
  }
  if (e.x < TS) { e.x = TS; e.vx = 0; } if (e.x + e.w > (WW - 1) * TS) { e.x = (WW - 1) * TS - e.w; e.vx = 0; }
  if (e.y < -400) { e.y = -400; e.vy = 0; }
}
const overlap = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

// ============================================================
//  Der Specht
// ============================================================
function newPlayer() {
  const P = {
    x: World.spawnX * TS, y: World.spawnY * TS - 4, w: 9, h: 12, vx: 0, vy: 0, face: 1, onGround: false, stepUp: true,
    cling: false, hp: 100, maxhp: 100, sta: 300, inv: new Array(40).fill(null), sel: 0,
    beak: 0, armor: 0, wings: 0, peckT: 0, peckCd: 0, placeCd: 0, iframes: 0, dead: false, respawnT: 0,
    flapT: 0, coyote: 0, tongue: null, tongueCd: 0, drumT: 0, drumCd: 0, eatCd: 0, hopT: 0, gliding: false,
    spawnX: World.spawnX, spawnY: World.spawnY, failT: 0, stepAnim: 0, dashT: 0, dashCd: 0, dodge: 0, diving: false, air: 600,
  };
  addItem(P.inv, 'larve', 4); addItem(P.inv, 'fackel', 10);
  return P;
}

function playerUpdate(P) {
  if (P.dead) { if (--P.respawnT <= 0) respawn(P); return; }
  const L = keys.KeyA || keys.ArrowLeft, Rt = keys.KeyD || keys.ArrowRight, U = keys.KeyW || keys.ArrowUp, D = keys.KeyS || keys.ArrowDown;
  const wing0 = WINGS[P.wings], beak0 = BEAKS[P.beak];
  const wing = { sta: Prog.sta(wing0.sta), flap: wing0.flap, glide: wing0.glide * Prog.glide() }, beak = Object.assign({}, beak0, { dmg: Math.round(beak0.dmg * Prog.dmg()), rate: Prog.rate(beak0.rate) });
  const cx = P.x + P.w / 2, cy = P.y + P.h / 2;
  const mx = mouse.x + Game.camX, my = mouse.y + Game.camY;
  const uiBlock = UI.mouseBlocked();
  const onTrunk = T[World.get(Math.floor(cx / TS), Math.floor(cy / TS))].climb;
  const wasGround = P.onGround, prevVy = P.vy;
  P.sta = Math.min(wing.sta, P.sta);
  ['peckCd', 'peckT', 'placeCd', 'iframes', 'flapT', 'tongueCd', 'drumCd', 'eatCd', 'failT', 'dashCd', 'dodge'].forEach(k => { if (P[k] > 0) P[k]--; });
  if (P.stepAnim > 0) P.stepAnim = Math.max(0, P.stepAnim - 1.5);

  // ---- Bewegung ----
  // Ausweichrolle (R) und Sturzflug (C)
  const swim = Wild.inWater(cx, cy);
  if (swim !== !!P.swim) { if (Math.abs(P.vy) > 0.8) { Snd.play('splash'); for (let i = 0; i < 10; i++) part(cx + rnd(-4, 4), P.y + (swim ? 4 : 10), rnd(-1.2, 1.2), rnd(-2.6, -0.8), '#bfe4ff', irnd(16, 30)); } P.swim = swim; if (swim) P.diving = false; }
  if (kp.KeyR && !uiBlock && !P.cling && P.drumT <= 0 && !(P.dashCd > 0)) {
    const cost = Prog.dashCost();
    if (P.sta >= cost) { P.sta -= cost; P.dashT = 11; P.dodge = 20; P.dashCd = 34; P.diving = false; if (L || Rt) P.face = Rt ? 1 : -1; P.dashDir = P.face; Snd.play('dash'); Ach.stat('dashes'); burst(cx, P.y + P.h, '#f4f1e8', 6, 1); }
    else if (P.failT <= 0) { P.failT = 30; Snd.play('fail'); floatText(cx, P.y - 4, 'Außer Atem!', '#ffb070'); }
  }
  if (kp.KeyC && !uiBlock && !P.onGround && !P.cling && !swim && !P.diving && P.drumT <= 0) { P.diving = true; P.diveY = P.y; P.dashT = 0; P.vy = Math.max(P.vy, 3.5); Snd.play('dive'); }
  // Luft unter Wasser
  if (P.air == null) P.air = 600;
  if (Wild.inWater(cx, P.y + 2)) { P.air--; if (Game.frame % 40 === 0) part(cx + P.face * 4, P.y, 0, -0.5, '#cfeaff', 40, { grav: -0.01 }); if (P.air <= 0) { P.air = 60; hurtPlayer(P, 8, cx); toast('Du brauchst Luft! Schwimm nach oben.', '#9ad0ff'); } }
  else P.air = Math.min(600, P.air + 8);

  if (P.cling && !onTrunk) P.cling = false;
  if (!P.cling && onTrunk && !P.diving && !(P.dashT > 0) && (U || (D && !P.onGround)) && P.drumT <= 0) { P.cling = true; P.vx = 0; P.vy = 0; Game.stats.climbed = 1; }
  if (P.drumT > 0) {
    P.vx = 0; P.vy = 0;
    P.drumT--;
    if (P.drumT % 3 === 0) {
      Snd.play('peckWood'); P.peckT = 2; shake(1.2);
      part(cx + P.face * 6, P.y + 4, P.face * rnd(0.5, 1.5), rnd(-1.5, 0), '#8a6a3a', 20);
    }
    if (P.drumT === 0) drumShock(P);
  } else if (P.cling) {
    P.vy = U ? -1.15 : D ? 0.7 : 0;           // aufwärts flinker als abwärts – wie echte Spechte
    if (U && !T[World.get(Math.floor(cx / TS), Math.floor((P.y + 2) / TS))].climb) P.vy = 0;
    P.vx = L ? -0.6 : Rt ? 0.6 : 0;
    P.sta = Math.min(wing.sta, P.sta + wing.sta * 0.013);   // Stützschwanz: Ausdauer tanken
    P.face = mx < cx ? -1 : 1;
    if (kp.Space) { P.cling = false; P.vy = -3.4; P.vx = L ? -1.8 : Rt ? 1.8 : -P.face * 1.2; Snd.play('jump'); }
    physMove(P, true);
    if (P.onGround && D) P.cling = false;
    if (P.cling && !T[World.get(Math.floor((P.x + P.w / 2) / TS), Math.floor((P.y + P.h / 2) / TS))].climb) P.cling = false;
  } else if (P.swim) {
    // Schwimmen: Leertaste/W hoch, S runter
    const dir = (Rt ? 1 : 0) - (L ? 1 : 0), up = keys.Space || U; if (dir) P.face = dir;
    P.gliding = false; P.coyote = 0;
    P.vx += (dir * 1.15 * Prog.speed() - P.vx) * 0.12;
    P.vy += up ? -0.16 : D ? 0.12 : 0.035; P.vy = clamp(P.vy * 0.95, -1.7, 1.5);
    if (P.dashT > 0) { P.dashT--; P.vx = P.dashDir * 2.8; }
    if (up && !Wild.inWater(cx, P.y + 1)) { P.vy = -3.5; if (P.flapT <= 0) { P.flapT = 14; Snd.play('splash'); } }
    P.sta = Math.min(wing.sta, P.sta + wing.sta * 0.004);
    physMove(P, D);
    if (P.onGround && Math.abs(P.vx) > 0.3) P.hopT++; else P.hopT = 0;
  } else {
    const dir = (Rt ? 1 : 0) - (L ? 1 : 0);
    P.gliding = !P.diving && !P.onGround && keys.Space && P.vy > 0 && P.flapT <= 0;
    const max = (P.gliding ? 2.3 * (2 - Prog.glide()) : 1.55) * Prog.speed();
    P.vx += (dir * max - P.vx) * (P.onGround ? 0.28 : 0.09);
    if (dir) P.face = dir;
    P.vy += 0.22;
    if (P.gliding) P.vy = Math.min(P.vy, wing.glide);
    P.vy = Math.min(P.vy, 5.5);
    if (P.dashT > 0) { P.dashT--; P.vx = P.dashDir * (2.4 + P.dashT * 0.24); P.vy = Math.min(P.vy, 0.2); if (Game.frame % 2) part(cx - P.dashDir * 4, cy + rnd(-3, 3), 0, 0, '#ffffff', 14, { grav: 0 }); }
    if (P.diving) { P.vy = Math.min((P.diveV = Math.max(P.diveV || 0, 4) + 0.45), 9); if (Game.frame % 2) part(cx + rnd(-4, 4), P.y, 0, -0.6, '#e8f4ff', 14, { grav: 0 }); } else P.diveV = 0;
    P.coyote = P.onGround ? 7 : P.coyote - 1;
    if (P.diving) { /* im Sturzflug kein Flattern */ }
    else if (kp.Space || (kp.KeyW && !onTrunk) || kp.ArrowUp && !onTrunk) {
      if (P.coyote > 0) { P.vy = -4.1 * Prog.jump(); P.coyote = 0; Snd.play('jump'); burst(cx, P.y + P.h, '#c9b8a0', 4, 0.8); }
      else if (P.sta >= wing.flap) {
        P.vy = Math.min(P.vy * 0.3, -3.15); P.sta -= wing.flap; P.flapT = 14; Snd.play('flap');
        part(cx - P.face * 4, P.y + 6, -P.face * 0.6, 0.8, '#f4f1e8', 40, { kind: 'feather', grav: 0.02 });
      } else if (P.failT <= 0) { P.failT = 30; Snd.play('fail'); floatText(cx, P.y - 4, 'Außer Atem!', '#ffb070'); }
    }
    if (P.onGround) P.sta = Math.min(wing.sta, P.sta + wing.sta * 0.009); else P.sta = Math.min(wing.sta, P.sta + (P.gliding ? 0.15 : 0.08));   // Gleiten erholt
    physMove(P, D);
    if (P.diving && P.onGround) { P.diving = false; Wild.slam(P, Math.max(0, P.y - P.diveY)); }
    else if (P.onGround && !wasGround && prevVy > 3) { burst(cx, P.y + P.h, '#c9b8a0', 6, 1); }
    if (P.onGround && Math.abs(P.vx) > 0.3) P.hopT++; else P.hopT = 0;
  }
  if (P.y > WH * TS) { P.y = (WH - 8) * TS; }

  // ---- Picken ----
  const headX = cx + P.face * 5, headY = P.cling ? P.y + 3 : P.y + 4;
  if (mouse.l && !uiBlock && P.peckCd <= 0 && P.drumT <= 0) {
    P.face = mx < cx ? -1 : 1;
    P.peckCd = beak.rate; P.peckT = 6;
    const hx = cx + P.face * 5;
    const ang = Math.atan2(my - headY, mx - hx);
    let hitSomething = false;
    // vier Treffer in Folge: der vierte ist ein Wuchtpick
    const heavy = (Game.frame - (P.hitF || 0) < 70 ? (P.hitN || 0) : 0) % 4 === 3, hd = heavy ? Math.round(beak.dmg * 1.8) : beak.dmg;
    for (let d = 4; d <= 26 && !hitSomething; d += 3) {
      const px = hx + Math.cos(ang) * d, py = headY + Math.sin(ang) * d;
      for (const e of Game.enemies) if (px > e.x - 2 && px < e.x + e.w + 2 && py > e.y - 2 && py < e.y + e.h + 2) { hurtEnemy(e, hd, cx, heavy ? 3.4 : null); hitSomething = true; break; }
      if (!hitSomething && Game.boss && Bosses.hitTest(Game.boss, px, py)) { Bosses.hurt(Game.boss, hd, cx); hitSomething = true; }
    }
    if (hitSomething) { P.hitN = Game.frame - (P.hitF || 0) < 70 ? (P.hitN || 0) + 1 : 1; P.hitF = Game.frame; if (heavy) { Snd.play('crit'); shake(3); Wild.hitStop = 3; } }
    if (!hitSomething) {
      const tx = Math.floor(mx / TS), ty = Math.floor(my / TS);
      if (dist(tx * TS + 4, ty * TS + 4, cx, cy) <= REACH && World.get(tx, ty) !== AIR && World.get(tx, ty) !== POOL) peckTile(tx, ty, beak);
      else Snd.play('peck');
    }
  }

  // ---- Setzen & Benutzen ----
  const slot = P.inv[P.sel];
  const it = slot && IT[slot.id];
  if (mouse.r && !uiBlock && P.placeCd <= 0 && it && it.tile != null) {
    const tx = Math.floor(mx / TS), ty = Math.floor(my / TS);
    if (tryPlace(P, tx, ty, it.tile)) {
      slot.n--; if (!slot.n) P.inv[P.sel] = null;
      P.placeCd = 7;
    }
  }
  { const tx = Math.floor(mx / TS), ty = Math.floor(my / TS); if (mouse.rp && !uiBlock && World.get(tx, ty) === SHRINEB && dist(tx * TS, ty * TS, cx, cy) < REACH + 10) { Wild.startTrial(tx, ty); mouse.rp = false; } }
  if (mouse.rp && !uiBlock && it && it.tile == null) useItem(P, slot, it);
  if (mouse.rp && !uiBlock) {
    const tx = Math.floor(mx / TS), ty = Math.floor(my / TS);
    if (World.get(tx, ty) === SLEEPNEST && dist(tx * TS, ty * TS, cx, cy) < REACH + 10) {
      P.spawnX = tx; P.spawnY = ty - 1;
      const near = Game.enemies.some(e => e.ai !== 'flee' && dist(e.x, e.y, cx, cy) < 120);
      if (Sky.isNight(Game.time) && !Game.boss && !near && !Game.sleepT) {
        Game.sleepT = 150; P.vx = 0; Snd.play('heal'); Game.stats.slept = (Game.stats.slept || 0) + 1;
      } else if (Sky.isNight(Game.time)) {
        toast(Game.boss ? 'Du kannst nicht schlafen, solange ein Boss wütet.' : 'Feinde in der Nähe - an Schlaf ist nicht zu denken.', '#ff9c7a'); Snd.play('fail');
      } else { toast('Schlafhöhle gewählt: Hier wachst du künftig auf. Nachts kannst du hier schlafen.', '#ffe08a'); Snd.play('heal'); }
    }
  }

  // ---- Zunge ----
  if ((kp.KeyQ || mouse.mp) && !P.tongue && P.tongueCd <= 0 && P.drumT <= 0) {
    P.tongue = { ang: Math.atan2(my - headY, mx - headX), len: 0, out: true, grab: null, hit: false };
    P.face = mx < cx ? -1 : 1;
    P.tongueCd = 32; Snd.play('tongue');
  }
  if (P.tongue) tongueUpdate(P, headX, headY);

  // ---- Trommeln ----
  if (kp.KeyF) {
    if (!P.cling) toast('Trommeln geht nur am Baumstamm – erst mit W festkrallen.', '#ffb070');
    else if (P.drumCd > 0) toast('Dein Schnabel braucht noch eine Pause.', '#ffb070');
    else if (P.drumT <= 0) P.drumT = 33;
  }

  // ---- Hotbar ----
  for (let i = 0; i < 10; i++) if (kp['Digit' + ((i + 1) % 10)]) P.sel = i;
  if (mouse.wheel && !UI.inv) P.sel = (P.sel + mouse.wheel + 10) % 10;
}

function tongueUpdate(P, hx, hy) {
  const tg = P.tongue;
  const tipX = () => hx + Math.cos(tg.ang) * tg.len, tipY = () => hy + Math.sin(tg.ang) * tg.len;
  if (tg.out) {
    tg.len += 7;
    const x = tipX(), y = tipY();
    const tx = Math.floor(x / TS), ty = Math.floor(y / TS), id = World.get(tx, ty);
    if (tg.len >= 64 * Prog.tongue() || T[id].solid) tg.out = false;
    for (const d of Game.drops) if (!tg.grab && !d.held && dist(d.x + 3, d.y + 3, x, y) < 9) { tg.grab = d; d.held = true; tg.out = false; }
    for (const e of Game.enemies) if (!tg.hit && x > e.x - 3 && x < e.x + e.w + 3 && y > e.y - 3 && y < e.y + e.h + 3) {
      tg.hit = true; tg.out = false; Ach.stat('tongue');
      hurtEnemy(e, Math.round((6 + BEAKS[P.beak].dmg * 0.35) * Prog.tongueDmg()), P.x + P.w / 2, 1);
    }
    if (tg.out && T[id].climb) {
      tg.out = false;
      const roll = Math.random();
      let got = null;
      if (id === ROTWOOD && roll < 0.45) got = 'larve';
      else if ((id === TRUNK || id === BIRCH) && roll < 0.22) got = 'harz';
      if (got) { if (got === 'larve') Game.stats.licked = 1; const d = spawnDrop(got, 1, x - 3, y - 3); d.held = true; tg.grab = d; floatText(x, y - 6, got === 'larve' ? 'Larve!' : 'Harz!', '#ffe08a'); }
      else floatText(x, y - 6, 'nichts...', '#a89a88');
    }
  } else {
    tg.len -= 9;
    if (tg.grab) { tg.grab.x = tipX() - 3; tg.grab.y = tipY() - 3; tg.grab.vx = 0; tg.grab.vy = 0; }
    if (tg.len <= 0) { if (tg.grab) { tg.grab.held = false; tg.grab.x = P.x; tg.grab.y = P.y; } P.tongue = null; }
  }
}

function drumShock(P) {
  P.drumCd = Prog.drumCd(300);
  const cx = P.x + P.w / 2, cy = P.y + P.h / 2;
  const dmg = Math.round((14 + BEAKS[P.beak].dmg * 0.9) * Prog.drumDmg());
  Snd.play('boom'); shake(5);
  part(cx, cy, 0, 0, '#ffe9b0', 26, { kind: 'ring', r: 6, grow: 3.6, grav: 0 });
  part(cx, cy, 0, 0, '#f4f1e8', 20, { kind: 'ring', r: 2, grow: 2.6, grav: 0 });
  for (const e of Game.enemies.slice()) {
    const d = dist(e.x + e.w / 2, e.y + e.h / 2, cx, cy);
    if (d < 95) { hurtEnemy(e, dmg, cx, 4.5); e.vy = -3; if (e.hp <= 0) Ach.stat('drumKills'); }
  }
  if (Game.boss) {
    const b = Game.boss; const bx = Bosses.center(b);
    if (dist(bx[0], bx[1], cx, cy) < 120) Bosses.hurt(b, dmg, cx);
  }
}

function peckTile(tx, ty, beak) {
  const id = World.get(tx, ty), t = T[id];
  const x = tx * TS + 4, y = ty * TS + 4;
  if (t.tier > beak.tier) {
    Snd.play('clank');
    burst(x, y, '#ffe9b0', 3, 1.2, { life: 10 });
    toast(id === SHRINEB ? 'Rechtsklick weckt den Trommelstein.' : t.tier >= 99 ? 'Urgestein ist unzerstörbar.' : (t.n + ': Zu hart! Du brauchst einen stärkeren Schnabel.'), '#ffb070');
    return;
  }
  const i = World.idx(tx, ty), d = (World.dmg.get(i) || 0) + beak.pow;
  Snd.play(t.wood ? 'peckWood' : t.leaf ? 'leaves' : 'peck');
  for (let k = 0; k < 3; k++) part(x + rnd(-3, 3), y + rnd(-3, 3), rnd(-1.2, 1.2), rnd(-2, -0.3), t.map || '#888', irnd(14, 26));
  if (d >= t.hard) breakTile(tx, ty, true);
  else World.dmg.set(i, d);
}

function lootNest(x, y, deep) {
  const L = [['larve', 1, 3, 0.8], ['harz', 1, 3, 0.6], ['beere', 2, 4, 0.45], ['bernstein', 1, 3, 0.35], ['herzwurzel', 1, 1, 0.08]];
  if (deep) L.push(['eisen', 2, 5, 0.4], ['fackel', 3, 6, 0.4], ['kristall', 1, 3, 0.18], ['seide', 1, 2, 0.2]);
  let any = false;
  for (const [id, a, b, p] of L) if (Math.random() < p) { spawnDrop(id, irnd(a, b), x, y); any = true; }
  if (!any) spawnDrop('larve', 1, x, y);
  floatText(x + 4, y - 4, 'Nest geplündert!', '#ffe08a');
  Ach.stat('nests'); Prog.gain(6); Prog.event('nest');
}

function dropForTile(id, tx, ty) {
  const t = T[id], x = tx * TS + 1, y = ty * TS + 1;
  if (!t.drop) return;
  if (t.drop === 'LOOT') { lootNest(x, y, ty > World.surfaceAt(tx) + 15); return; }
  if (t.leaf) { if (Math.random() < 0.3) spawnDrop('laub', 1, x, y); if (Math.random() < 0.03) spawnDrop('beere', 1, x, y); return; }
  const ore = id === AMBER || id === IRON || id === CRYSTAL;
  if (ore) { Prog.gain(id === AMBER ? 4 : id === IRON ? 6 : 9); Prog.event('ore', id); if (Prog.dbl(true)) spawnDrop(t.drop, 1, x, y); }
  if (t.wood) Prog.event('wood');
  if (id === BUSH) { spawnDrop('beere', irnd(1, 3), x, y); return; }
  spawnDrop(t.drop, 1, x, y);
  if (t.wood) {
    if (Math.random() < 0.18) spawnDrop('harz', 1, x, y);
    if (id === ROTWOOD && Math.random() < 0.3) spawnDrop('larve', 1, x, y);
  }
}

function breakTile(tx, ty, fell) {
  const id = World.get(tx, ty), t = T[id];
  if (!id) return;
  World.set(tx, ty, AIR);
  Ach.stat('broke'); if (t.wood) Ach.stat('wood');
  dropForTile(id, tx, ty);
  const x = tx * TS + 4, y = ty * TS + 4;
  for (let k = 0; k < 7; k++) part(x + rnd(-3, 3), y + rnd(-3, 3), rnd(-1.5, 1.5), rnd(-2.2, 0), t.map || '#7cc24a', irnd(18, 34));
  Snd.play(t.leaf || id === TALLGRASS || id === BUSH ? 'leaves' : 'break');
  // Ranken und Tropfsteine fallen mit ihrer Decke
  for (let y2 = ty + 1; T[World.get(tx, y2)].hang && y2 < ty + 12; y2++) { const h = World.get(tx, y2); World.set(tx, y2, AIR); part(tx * TS + 4, y2 * TS + 4, 0, 0.5, T[h].map, 30); if (h === STAL) break; }
  const above = World.get(tx, ty - 1);
  if (above && T[above].deco && above !== TORCH) breakTile(tx, ty - 1, false);
  if (t.wood && fell && !(World.sites || []).some(s => s.t === 'riese' && Math.abs(s.x - tx) < 24)) fellTree(tx, ty);
}

function fellTree(tx, ty) {
  const seen = new Set(), queue = [];
  const push = (x, y, fromWood) => {
    if (y > ty || x < 0 || x >= WW || y < 0) return;
    const k = y * WW + x; if (seen.has(k)) return;
    const id = World.get(x, y), t = T[id];
    if (t.wood && fromWood) { seen.add(k); queue.push([x, y]); }
    else if (t.leaf || id === LOOTNEST) { seen.add(k); queue.push([x, y]); }
  };
  [[0, -1], [-1, 0], [1, 0]].forEach(([dx, dy]) => push(tx + dx, ty + dy, true));
  let n = 0;
  while (queue.length && n < 600) {
    const [x, y] = queue.shift(); n++;
    const id = World.get(x, y), wood = T[id].wood;
    World.set(x, y, AIR);
    if (wood) Ach.stat('wood');
    dropForTile(id, x, y);
    if (Math.random() < 0.35) part(x * TS + 4, y * TS + 4, rnd(-1, 1), rnd(-1, 0), T[id].map, irnd(30, 60), T[id].leaf ? { kind: 'leaf', grav: 0.03 } : {});
    for (const [dx, dy] of [[0, -1], [-1, 0], [1, 0], [0, 1], [-1, -1], [1, -1]]) push(x + dx, y + dy, wood);
  }
  if (n > 3) { Prog.event('fell'); Prog.gain(4); Snd.play('leaves'); shake(2); floatText(tx * TS, ty * TS - 10, 'Baum gefällt!', '#c9e88a'); }
}

function tryPlace(P, tx, ty, tile) {
  const cx = P.x + P.w / 2, cy = P.y + P.h / 2;
  if (tx < 1 || ty < 1 || tx >= WW - 1 || ty >= WH - 1) return false;
  if (dist(tx * TS + 4, ty * TS + 4, cx, cy) > REACH) return false;
  const cur = World.get(tx, ty);
  if (cur !== AIR && cur !== TALLGRASS && cur !== POOL && cur !== REED && cur !== CAVEFERN) return false;
  const t = T[tile];
  const r = { x: tx * TS, y: ty * TS, w: TS, h: TS };
  if (t.solid) {
    if (overlap(r, P)) return false;
    for (const e of Game.enemies) if (overlap(r, e)) return false;
  }
  const n = [World.get(tx - 1, ty), World.get(tx + 1, ty), World.get(tx, ty - 1), World.get(tx, ty + 1)];
  const below = T[World.get(tx, ty + 1)];
  if ((tile === GLOWSHROOM || tile === SLEEPNEST) && !below.solid) return false;
  const supported = World.wall(tx, ty) || n.some(id => id !== AIR && id !== TALLGRASS);
  if (!supported) return false;
  World.set(tx, ty, tile);
  Ach.stat('placed'); Prog.event('place');
  Snd.play('place');
  if (tile === SLEEPNEST) { Game.stats.nest = 1; P.spawnX = tx; P.spawnY = ty - 1; toast('Schlafhöhle gebaut: Hier wachst du künftig auf.', '#ffe08a'); }
  return true;
}

function useItem(P, slot, it) {
  const cx = P.x + P.w / 2;
  if (it.heal) {
    if (P.eatCd > 0) return;
    if (P.hp >= P.maxhp) { floatText(cx, P.y - 6, 'Satt!', '#c9b8a0'); return; }
    const h = Math.round(Math.min(it.heal * Prog.food(), P.maxhp - P.hp)); Prog.event('eat');
    P.hp += h; P.eatCd = 40; Ach.stat('eaten');
    floatText(cx, P.y - 6, '+' + h, '#7cf07c');
    Snd.play('eat'); Snd.play('heal');
    burst(cx, P.y + 4, '#7cf07c', 6, 1, { grav: -0.03 });
  } else if (it.use === 'maxhp') {
    if (P.maxhp >= 300) { toast('Dein Herz ist schon so groß wie möglich.'); return; }
    P.maxhp += 20; P.hp += 20; Snd.play('lvl');
    toast('Maximales Leben +20!', '#ff8a9a'); burst(cx, P.y + 4, '#ff5a6a', 14, 1.6);
  } else if (it.summon) {
    if (!Bosses.trySummon(it.summon)) return;
  } else return;
  slot.n--; if (!slot.n) P.inv[P.inv.indexOf(slot)] = null;
}

function hurtPlayer(P, dmg, srcX) {
  if (P.iframes > 0 || P.dead || Game.won && false) return;
  if (P.dodge > 0) { if (!(P.dodgeMsg > Game.frame)) { P.dodgeMsg = Game.frame + 40; floatText(P.x + P.w / 2, P.y - 6, 'Ausgewichen!', '#a8e8ff'); Ach.stat('dodged'); Prog.event('dodge'); } return; }
  const def = ARMORS[P.armor].def;
  const d = Math.max(1, Math.round((dmg - def * 0.7) * Prog.taken()));
  P.hp -= d; P.iframes = 45;
  P.vx = (P.x + P.w / 2 < srcX ? -1 : 1) * 2.6; P.vy = -2.4;
  P.cling = false; P.drumT = 0; P.diving = false; P.dashT = 0;
  floatText(P.x + P.w / 2, P.y - 4, '-' + d, '#ff5a4a', true);
  Snd.play('hurt'); shake(4);
  for (let i = 0; i < 4; i++) part(P.x + P.w / 2, P.y + 6, rnd(-1, 1), rnd(-1.5, 0), pick(['#1c1a22', '#f4f1e8', '#d33a2c']), 50, { kind: 'feather', grav: 0.02 });
  if (P.hp <= 0) killPlayer(P);
}
function killPlayer(P) {
  P.hp = 0; P.dead = true; P.respawnT = 300; P.tongue = null;
  for (let i = 0; i < 20; i++) part(P.x + P.w / 2, P.y + 6, rnd(-2, 2), rnd(-3, 0), pick(['#1c1a22', '#f4f1e8', '#d33a2c']), 90, { kind: 'feather', grav: 0.03 });
  Snd.play('hurt');
  if (Game.boss) Bosses.flee(Game.boss, true);
}
function respawn(P) {
  let sx = P.spawnX, sy = P.spawnY;
  if (World.get(sx, sy + 1) !== SLEEPNEST || !(sx === World.spawnX && sy === World.spawnY)) {
    if (World.get(sx, sy + 1) !== SLEEPNEST) { sx = World.spawnX; sy = World.top[sx] - 2; }
  }
  P.x = sx * TS; P.y = sy * TS - 4; P.vx = P.vy = 0;
  P.hp = P.maxhp; P.dead = false; P.iframes = 120; P.cling = false; P.sta = Prog.sta(WINGS[P.wings].sta); P.air = 600; P.diving = false; P.swim = false;
}

function playerDraw(P, cx, cy) {
  if (P.dead) return;
  if (P.iframes > 0 && (P.iframes >> 2) % 2 === 0 && P.iframes < 100) return;
  let fr = 'stand', ox = 0, oy = 0;
  const peck = P.peckT > 0;
  if (P.cling || P.drumT > 0) fr = peck ? 'clingpeck' : 'cling';
  else if (!P.onGround) fr = P.flapT > 7 ? 'flyup' : P.flapT > 0 ? 'flydown' : P.gliding ? 'glide' : (P.vy < 0 ? 'flyup' : 'hop');
  else if (peck) fr = 'peck';
  else if (P.hopT > 0) { const ph = (P.hopT % 16); fr = ph < 8 ? 'hop' : 'stand'; oy = ph < 8 ? -Math.round(Math.sin(ph / 8 * Math.PI) * 2) : 0; }
  const spr = Game.spr[fr][P.face > 0 ? 0 : 1];
  const dx = Math.round(P.x + P.w / 2 - spr.width / 2 + ox - cx + (P.face > 0 ? 1 : -1));
  const dy = Math.round(P.y + P.h - spr.height + 1 + oy + P.stepAnim - cy);
  // Zunge
  if (P.tongue) {
    const hx = P.x + P.w / 2 + P.face * 5 - cx, hy = (P.cling ? P.y + 3 : P.y + 4) - cy;
    const tg = P.tongue, ex = hx + Math.cos(tg.ang) * tg.len, ey = hy + Math.sin(tg.ang) * tg.len;
    const n = Math.max(1, Math.ceil(tg.len));
    ctx.fillStyle = '#ff8fa8';
    for (let i = 0; i <= n; i += 1) ctx.fillRect(Math.round(hx + (ex - hx) * i / n), Math.round(hy + (ey - hy) * i / n), 1, 1);
    ctx.fillStyle = '#ffd0dc'; ctx.fillRect(Math.round(ex) - 1, Math.round(ey) - 1, 2, 2);
  }
  if (P.dashT > 0 || P.diving) {
    ctx.save(); ctx.translate(Math.round(P.x + P.w / 2 - cx), Math.round(P.y + P.h / 2 - cy));
    ctx.rotate(P.diving ? P.face * 1.25 : P.face * Math.round((11 - P.dashT) / 11 * 8) / 8 * Math.PI * 2);
    ctx.drawImage(spr, -Math.round(spr.width / 2), -Math.round(spr.height / 2)); ctx.restore(); return;
  }
  ctx.drawImage(spr, dx, dy);
  // Schnabelfarbe nach Ausrüstung
  if (P.beak > 0) {
    const fx = P.face > 0 ? 0 : 1;
    ctx.fillStyle = BEAKS[P.beak].col;
    if (P.cling || P.drumT > 0) { const bx = fx ? spr.width - 12 - (peck ? 1 : 0) : 9 + (peck ? 1 : 0); ctx.fillRect(dx + bx, dy + 3, 3, 1); }
    else { const bx = fx ? spr.width - 16 - (peck ? 1 : 0) : 13 + (peck ? 1 : 0); ctx.fillRect(dx + bx, dy + 4 + (peck ? 0 : 0), 3, 1); }
  }
}

// ============================================================
//  Gegner
// ============================================================
const ETYPES = {
  beetle: { n: 'Borkenkäfer', hp: 22, dmg: 8, w: 11, h: 7, spd: 0.45, ai: 'walk', drops: [['chitin', 1, 2, 0.85], ['larve', 1, 1, 0.15]], small: true, blood: '#8b5a30' },
  minibeetle: { n: 'Käferbrut', hp: 14, dmg: 7, w: 11, h: 7, spd: 0.85, ai: 'walk', drops: [['chitin', 1, 1, 0.3]], small: true, blood: '#b58a50' },
  wasp: { n: 'Wespe', hp: 16, dmg: 10, w: 9, h: 6, spd: 1.15, ai: 'fly', drops: [['stachel', 1, 1, 0.75]], fly: true, small: true, blood: '#f2c230' },
  bat: { n: 'Fledermaus', hp: 20, dmg: 11, w: 11, h: 6, spd: 1.4, ai: 'bat', drops: [['flughaut', 1, 2, 0.75]], fly: true, small: true, blood: '#6b5878' },
  snake: { n: 'Natter', hp: 36, dmg: 13, w: 14, h: 6, spd: 0.5, ai: 'snake', drops: [['schuppe', 1, 2, 0.8]], blood: '#5a9a3a' },
  marten: { n: 'Marder', hp: 60, dmg: 18, w: 14, h: 9, spd: 1.7, ai: 'leap', drops: [['marderzahn', 1, 1, 0.65]], blood: '#6b4a2e' },
  spider: { n: 'Höhlenspinne', hp: 52, dmg: 17, w: 12, h: 8, spd: 1.0, ai: 'leap', drops: [['seide', 1, 2, 0.8]], small: true, blood: '#4a2a62' },
  goldbeetle: { n: 'Goldkäfer', hp: 30, dmg: 0, w: 11, h: 7, spd: 1.5, ai: 'flee', drops: [['bernstein', 4, 7, 1], ['harz', 3, 5, 1], ['herzwurzel', 1, 1, 0.35], ['kristall', 1, 3, 0.4]], small: true, blood: '#ffd76a', glow: true },
  hawklet: { n: 'Sperber', hp: 45, dmg: 20, w: 11, h: 7, spd: 2.3, ai: 'fly', drops: [], fly: true, ghost: true, blood: '#7d8794' },
  scorpion: { n: 'Skorpion', hp: 44, dmg: 15, w: 12, h: 7, spd: 0.8, ai: 'snake', drops: [['chitin', 1, 3, 0.9], ['stachel', 1, 1, 0.6]], small: true, blood: '#c08a3a' },
  moth: { n: 'Leuchtmotte', hp: 26, dmg: 11, w: 10, h: 6, spd: 1.1, ai: 'fly', drops: [['seide', 1, 1, 0.6], ['leuchtpilz', 1, 2, 0.5]], fly: true, small: true, blood: '#7af0e0' },
  toad: { n: 'Moorkröte', hp: 48, dmg: 14, w: 11, h: 7, spd: 0.7, ai: 'leap', drops: [['schuppe', 1, 1, 0.5], ['larve', 1, 2, 0.6]], blood: '#6a7a3a' },
};
function spawnEnemy(type, x, y, minion) {
  const d = ETYPES[type];
  const e = Object.assign({ type, x, y, vx: 0, vy: 0, kx: 0, face: Math.random() < 0.5 ? -1 : 1, flash: 0, t: irnd(0, 300), cd: 60, onGround: false, minion: !!minion, stuck: 0, stepAnim: 0 }, d);
  e.maxhp = e.hp; e.stepUp = !d.fly;
  Game.enemies.push(e);
  return e;
}
function hurtEnemy(e, dmg, fromX, kb) {
  const crit = Math.random() < Prog.crit();
  if (crit) { dmg = Math.round(dmg * 1.6); Snd.play('crit'); Wild.hitStop = Math.max(Wild.hitStop, 3); }
  e.hp -= dmg; e.flash = 8;
  const dir = (e.x + e.w / 2 < fromX) ? -1 : 1;
  e.kx = dir * (kb == null ? 2.2 : kb);
  if (!e.fly) e.vy = -1.6; else e.vy -= 0.8;
  floatText(e.x + e.w / 2, e.y - 2, dmg, crit ? '#ffe08a' : '#ffffff', crit);
  Snd.play('hit');
  burst(e.x + e.w / 2, e.y + e.h / 2, e.blood, 5, 1.5);
  if (e.hp <= 0) killEnemy(e);
}
function killEnemy(e) {
  const i = Game.enemies.indexOf(e); if (i >= 0) Game.enemies.splice(i, 1);
  burst(e.x + e.w / 2, e.y + e.h / 2, e.blood, 14, 2.2);
  burst(e.x + e.w / 2, e.y + e.h / 2, '#f4f1e8', 4, 1.2, { life: 12 });
  Snd.play('kill'); Game.kills++; Wild.credit(e);
  for (const [id, a, b, p] of e.drops) if (Math.random() < p) spawnDrop(id, irnd(a, b) * (Prog.dbl() ? 2 : 1), e.x + e.w / 2 - 3, e.y);
}
function enemyUpdate(e) {
  const P = Game.P;
  e.t++; if (e.cd > 0) e.cd--; if (e.flash > 0) e.flash--;
  if (e.stepAnim > 0) e.stepAnim = Math.max(0, e.stepAnim - 1.5);
  const pcx = P.x + P.w / 2, pcy = P.y + P.h / 2, ecx = e.x + e.w / 2, ecy = e.y + e.h / 2;
  const dpx = pcx - ecx, dpy = pcy - ecy;
  const sees = !P.dead && Math.abs(dpx) < 200 && Math.abs(dpy) < 90;
  e.kx *= 0.85;
  switch (e.ai) {
    case 'flee': {
      if (sees && Math.abs(dpx) < 120) e.face = -Math.sign(dpx) || e.face;
      else if (e.t % 120 === 0) e.face *= -1;
      e.vx = e.face * e.spd * (sees ? 1 : 0.4) + e.kx;
      e.vy = Math.min(e.vy + 0.2, 5);
      physMove(e);
      if (e.hitX && e.onGround) e.vy = -3.6;
      if (e.t % 6 === 0) part(e.x + rnd(0, e.w), e.y + rnd(0, e.h), 0, -0.3, '#fff3a0', 20, { grav: 0, glow: true });
      if (e.t > 60 * 40) { e.hp = 0; const i = Game.enemies.indexOf(e); if (i >= 0) Game.enemies.splice(i, 1); toast('Der Goldkäfer ist entwischt...', '#c9b8a0'); }
      break;
    }
    case 'walk': case 'snake': case 'leap': {
      const chase = sees && (e.ai !== 'walk' || Math.abs(dpx) < 140);
      if (chase && Math.abs(dpx) > 3) e.face = Math.sign(dpx);
      else if (!chase && e.t % 200 === 0 && Math.random() < 0.5) e.face *= -1;
      let spd = e.spd * (chase ? 1 : 0.6);
      if (e.ai === 'leap' && !chase) spd *= 0.5;
      e.vx = e.face * spd + e.kx;
      if (e.ai === 'snake' && chase && e.cd <= 0 && e.onGround && Math.abs(dpx) < 46 && Math.abs(dpy) < 16) { e.kx = e.face * 3.4; e.vy = -1.6; e.cd = 90; }
      if (e.ai === 'leap' && chase && e.cd <= 0 && e.onGround && Math.abs(dpx) < 85) { e.kx = e.face * 2.9; e.vy = -3.8; e.cd = 100; Wild.sound(e.type === 'toad' ? 'croak' : 'jump', e.x, e.y, 0.7); }
      e.vy = Math.min(e.vy + 0.2, 5);
      physMove(e);
      if (e.hitX && e.onGround) { e.vy = -3.3; e.stuck++; if (e.stuck > 3) { e.face *= -1; e.stuck = 0; } }
      else if (e.onGround) e.stuck = 0;
      break;
    }
    case 'fly': {
      let tx, ty;
      if (sees || e.type === 'hawklet') { tx = pcx + Math.sin(e.t * 0.05) * 26; ty = pcy - 14 + Math.cos(e.t * 0.07) * 12; }
      else { tx = ecx + Math.sin(e.t * 0.01) * 50; ty = ecy + Math.sin(e.t * 0.023) * 20; }
      e.vx += clamp((tx - ecx) * 0.01, -0.13, 0.13); e.vy += clamp((ty - ecy) * 0.01, -0.13, 0.13);
      const sp = Math.hypot(e.vx, e.vy); if (sp > e.spd) { e.vx *= e.spd / sp; e.vy *= e.spd / sp; }
      e.face = e.vx >= 0 ? 1 : -1;
      if (e.ghost) { e.x += e.vx + e.kx; e.y += e.vy; } else { const vx = e.vx; e.vx += e.kx; physMove(e); e.vx = e.hitX ? -vx : vx; }
      break;
    }
    case 'bat': {
      e.vx += rnd(-0.18, 0.18) + (sees ? Math.sign(dpx) * 0.06 : 0);
      e.vy += rnd(-0.18, 0.18) + (sees ? Math.sign(dpy) * 0.05 : Math.sin(e.t * 0.02) * 0.02);
      const sp = Math.hypot(e.vx, e.vy); if (sp > e.spd) { e.vx *= e.spd / sp; e.vy *= e.spd / sp; }
      e.face = e.vx >= 0 ? 1 : -1;
      const vx = e.vx, vy = e.vy; e.vx += e.kx; physMove(e, true);
      e.vx = e.hitX ? -vx : vx; if (e.vy === 0) e.vy = -vy;
      break;
    }
  }
  if (e.elite && e.t % 7 === 0) part(e.x + rnd(0, e.w), e.y + rnd(0, e.h), 0, -0.5, '#ffb03a', 24, { grav: 0, glow: true });
  if (!e.fly && Wild.inWater(e.x + e.w / 2, e.y + e.h / 2)) { e.vy = Math.max(-1.2, e.vy - 0.42); e.kx *= 0.7; }
  if (!P.dead && e.dmg > 0 && overlap(e, P)) hurtPlayer(P, e.dmg, ecx);
  if (Math.abs(dpx) > 900 || Math.abs(dpy) > 600 || e.y > WH * TS) { const i = Game.enemies.indexOf(e); if (i >= 0) Game.enemies.splice(i, 1); }
}
function enemyDraw(e, cx, cy) {
  const frames = Game.enemySpr[e.type];
  const moving = e.fly || Math.abs(e.vx) > 0.1;
  const f = moving ? ((e.t >> (e.fly ? 2 : 3)) & 1) : 0;
  const spr = frames[f][e.face > 0 ? 0 : 1];
  const dx = Math.round(e.x + e.w / 2 - spr.width / 2 - cx), dy = Math.round(e.y + e.h - spr.height + e.stepAnim - cy);
  if (e.elite) { const w = Math.round(spr.width * 1.5), h = Math.round(spr.height * 1.5); ctx.drawImage(e.flash > 0 ? whiteOf(spr) : spr, Math.round(e.x + e.w / 2 - w / 2 - cx), Math.round(e.y + e.h - h + e.stepAnim - cy), w, h); }
  else ctx.drawImage(e.flash > 0 ? whiteOf(spr) : spr, dx, dy);
  if (e.hp < e.maxhp) {
    const w = 12, x = Math.round(e.x + e.w / 2 - w / 2 - cx), y = dy - 4;
    ctx.fillStyle = '#1a0f0a'; ctx.fillRect(x - 1, y - 1, w + 2, 3);
    ctx.fillStyle = '#d33a2c'; ctx.fillRect(x, y, Math.max(1, Math.round(w * e.hp / e.maxhp)), 1);
  }
}
const whiteCache = new Map();
function whiteOf(c) { let w = whiteCache.get(c); if (!w) { w = tintCanvas(c, '#ffffff', 0.85); whiteCache.set(c, w); } return w; }

function spawnTick() {
  if (Game.frame % 40) return;
  const P = Game.P; if (P.dead) return;
  const ptx = Math.floor((P.x + P.w / 2) / TS), pty = Math.floor(P.y / TS);
  const depth = pty - World.surfaceAt(ptx);
  const night = Sky.isNight(Game.time);
  const cap = Game.boss ? 2 : depth > 20 ? 8 : night ? 9 : 5;
  if (Game.enemies.filter(e => !e.minion).length >= cap || Math.random() < 0.35) return;
  if (Game.playTime < 60 * 25) return; // kurze Schonfrist zum Start
  const side = Math.random() < 0.5 ? -1 : 1;
  const tx = Math.floor((P.x + side * (VW / 2 + rnd(24, 120))) / TS);
  if (tx < 4 || tx > WW - 5) return;
  let type, ty;
  if (depth < 20) {
    ty = World.top[tx] - 1;
    if (Math.abs(ty - pty) > 30) return;
    const b = World.biome[tx];
    if (b === 6) type = pick(['scorpion', 'scorpion', 'snake', night ? 'bat' : 'beetle']);
    else if (b === 8) type = pick(['moth', 'moth', 'moth', night ? 'spider' : 'beetle', night ? 'bat' : 'wasp']);
    else if (b === 4 && Math.random() < 0.45) type = 'toad';
    else if (night) type = pick(['marten', 'marten', 'bat', 'bat', 'beetle']);
    else if (b === 5) type = pick(['wasp', 'snake', 'snake', 'beetle']);
    else if (b === 4) type = pick(['snake', 'snake', 'beetle', 'wasp']);
    else type = pick(['beetle', 'beetle', 'wasp', 'wasp', 'snake']);
    if (!night && Math.random() < 0.04 && !Game.enemies.some(e => e.type === 'goldbeetle')) { type = 'goldbeetle'; toast('Ein Goldkäfer! Schnapp ihn dir!', '#ffd76a'); }
  } else {
    const deep = pty > 235;
    type = deep ? pick(['spider', 'spider', 'bat', 'beetle']) : pick(['beetle', 'beetle', 'bat', 'snake']);
    ty = -1;
    for (let k = 0; k < 14; k++) {
      const y = pty + irnd(-16, 16);
      if (World.get(tx, y) === AIR && World.get(tx, y - 1) === AIR && World.get(tx + 1, y) === AIR) { ty = y; break; }
    }
    if (ty < 0) return;
  }
  const d = ETYPES[type];
  if (!d.fly) { let k = 0; while (k < 12 && !T[World.get(tx, ty + 1)].solid) { ty++; k++; } if (k >= 12) return; }
  else ty -= irnd(2, 6);
  if (rectSolid(tx * TS, (ty + 1) * TS - d.h, d.w, d.h)) return;
  const e = spawnEnemy(type, tx * TS, (ty + 1) * TS - d.h - 0.5);
  if (type !== 'goldbeetle') { const dg = Wild.danger(); e.hp = e.maxhp = Math.round(e.maxhp * (1 + 0.8 * dg)); if (Game.day > 1 && Math.random() < 0.05 + 0.05 * dg) Wild.elite(e); }
}

// ============================================================
//  Gegenstände in der Welt
// ============================================================
function spawnDrop(id, n, x, y) {
  const d = { id, n, x, y, w: 6, h: 6, vx: rnd(-1, 1), vy: rnd(-2.2, -1), t: 0, held: false, onGround: false };
  Game.drops.push(d);
  return d;
}
let pickupSndT = 0;
function dropUpdate(d) {
  const P = Game.P;
  d.t++;
  if (d.held) return;
  const pcx = P.x + P.w / 2, pcy = P.y + P.h / 2;
  const ds = dist(d.x + 3, d.y + 3, pcx, pcy);
  if (!P.dead && d.t > 20 && ds < 38 * Prog.pickup() && canAdd(P.inv, d.id)) {
    d.vx += (pcx - d.x - 3) * 0.025; d.vy += (pcy - d.y - 3) * 0.025;
    d.vx *= 0.88; d.vy *= 0.88;
    d.x += d.vx; d.y += d.vy;
    if (ds < 9) {
      const left = addItem(P.inv, d.id, d.n);
      const got = d.n - left;
      if (got > 0) {
        floatText(pcx, P.y - 6, '+' + got + ' ' + IT[d.id].n, '#f3e3c3');
        if (pickupSndT <= 0) { Snd.play('pickup'); pickupSndT = 4; }
      }
      d.n = left;
      if (!left) d.dead = true;
    }
    return;
  }
  d.vy = Wild.inWater(d.x + 3, d.y + 3) ? Math.max(-0.7, d.vy * 0.9 - 0.12) : Math.min(d.vy + 0.18, 4);
  physMove(d);
  if (d.onGround) d.vx *= 0.8;
  if (d.t > 60 * 300) d.dead = true;
}
function dropDraw(d, cx, cy) {
  const bob = d.onGround ? Math.round(Math.sin(d.t * 0.08) * 1) : 0;
  const ic = UI.icon(d.id);
  ctx.drawImage(ic, Math.round(d.x - 1 - cx), Math.round(d.y - 2 + bob - cy));
}

// ============================================================
//  Projektile
// ============================================================
function shoot(x, y, vx, vy, kind, dmg, o) { Game.projs.push(Object.assign({ x, y, vx, vy, kind, dmg, life: 300, r: 3, grav: 0, home: 0 }, o || {})); }
function projUpdate(p) {
  const P = Game.P;
  p.life--;
  if (p.home && !P.dead) {
    const a = Math.atan2(P.y + 6 - p.y, P.x + 4 - p.x), sp = Math.hypot(p.vx, p.vy);
    const cur = Math.atan2(p.vy, p.vx); let da = a - cur;
    while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2;
    const na = cur + clamp(da, -p.home, p.home);
    p.vx = Math.cos(na) * sp; p.vy = Math.sin(na) * sp;
  }
  p.vy += p.grav;
  p.x += p.vx; p.y += p.vy;
  if (p.kind !== 'wind' && World.solidPx(p.x, p.y)) { p.life = 0; burst(p.x, p.y, p.kind === 'rock' ? '#8a8d96' : '#b48a5a', 4, 1); }
  if (!P.dead && Math.abs(P.x + P.w / 2 - p.x) < p.r + 4 && Math.abs(P.y + P.h / 2 - p.y) < p.r + 5) { hurtPlayer(P, p.dmg, p.x); p.life = 0; }
}
function projDraw(p, cx, cy) {
  const x = p.x - cx, y = p.y - cy;
  if (p.kind === 'feather') {
    const a = Math.atan2(p.vy, p.vx);
    for (let i = 0; i < 7; i++) { ctx.fillStyle = i < 2 ? '#f4f1e8' : i % 2 ? '#8a6440' : '#5a3e24'; ctx.fillRect(Math.round(x - Math.cos(a) * i), Math.round(y - Math.sin(a) * i), 1, 1); }
    ctx.fillStyle = '#d8c49a'; ctx.fillRect(Math.round(x - Math.cos(a) * 4 - Math.sin(a)), Math.round(y - Math.sin(a) * 4 + Math.cos(a)), 1, 1);
  } else if (p.kind === 'wind') {
    const a = Math.atan2(p.vy, p.vx);
    for (let k = -4; k <= 4; k++) {
      const b = a + Math.PI / 2, off = Math.abs(k) * 0.6;
      ctx.fillStyle = Math.abs(k) < 2 ? '#ffffff' : '#9ad0ff';
      ctx.fillRect(Math.round(x + Math.cos(b) * k - Math.cos(a) * off), Math.round(y + Math.sin(b) * k - Math.sin(a) * off), 1, 1);
    }
  } else if (p.kind === 'rock') {
    ctx.fillStyle = '#5a5c66'; ctx.fillRect(Math.round(x) - 2, Math.round(y) - 2, 4, 4);
    ctx.fillStyle = '#8a8d96'; ctx.fillRect(Math.round(x) - 2, Math.round(y) - 2, 2, 2);
  }
}

// ============================================================
//  Partikel & schwebende Texte
// ============================================================
function partUpdate(p) {
  p.life--;
  if (p.kind === 'ring') { p.r += p.grow; return; }
  if (p.kind === 'leaf' || p.kind === 'feather') { p.vx = p.vx * 0.96 + Math.sin(p.life * 0.12 + p.x) * 0.05; p.vy = Math.min(p.vy + p.grav, 0.7); }
  else { p.vy += p.grav; p.vx *= 0.97; }
  p.x += p.vx; p.y += p.vy;
  if (p.kind === 'dot' && World.solidPx(p.x, p.y)) { p.vy *= -0.3; p.vx *= 0.5; p.y -= 1; }
}
function partDraw(p, cx, cy) {
  const a = Math.min(1, p.life / (p.max * 0.4));
  ctx.globalAlpha = a;
  if (p.kind === 'ring') {
    ctx.fillStyle = p.col;
    const n = Math.max(12, Math.round(p.r * 1.5));
    for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2; ctx.fillRect(Math.round(p.x + Math.cos(t) * p.r - cx), Math.round(p.y + Math.sin(t) * p.r - cy), 2, 2); }
  } else if (p.kind === 'feather') {
    ctx.fillStyle = p.col; ctx.fillRect(Math.round(p.x - cx), Math.round(p.y - cy), 2, 1); ctx.fillRect(Math.round(p.x - cx) + 1, Math.round(p.y - cy) - 1, 1, 1);
  } else if (p.kind === 'leaf') {
    ctx.fillStyle = p.col; ctx.fillRect(Math.round(p.x - cx), Math.round(p.y - cy), 2, 1); ctx.fillRect(Math.round(p.x - cx), Math.round(p.y - cy) + 1, 1, 1);
  } else {
    ctx.fillStyle = p.col; ctx.fillRect(Math.round(p.x - cx), Math.round(p.y - cy), p.sz, p.sz);
  }
  ctx.globalAlpha = 1;
}
function ambientLeaves() {
  if (Game.frame % 9) return;
  const tx = Math.floor((Game.camX + Math.random() * VW) / TS), ty = Math.floor((Game.camY + Math.random() * VH) / TS);
  const id = World.get(tx, ty);
  if (T[id] && T[id].leaf && World.get(tx, ty + 1) === AIR) part(tx * TS + 4, ty * TS + 8, rnd(-0.3, 0.3), 0.2, T[id].map, 240, { kind: 'leaf', grav: 0.01 });
  // Glühwürmchen nachts
  if (Sky.isNight(Game.time) && Math.random() < 0.5) {
    const x = Game.camX + Math.random() * VW, y = Game.camY + Math.random() * VH;
    const t = Math.floor(x / TS);
    if (t > 0 && t < WW && y / TS < World.top[t]) part(x, y, rnd(-0.2, 0.2), rnd(-0.2, 0.2), '#e8ff8a', 200, { kind: 'fly', grav: 0, glow: true });
  }
}
