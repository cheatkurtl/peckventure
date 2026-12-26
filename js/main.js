'use strict';
// ============================================================
//  PECKVENTURE – Hauptschleife, Menüs, Speichern
// ============================================================

const SAVE_KEY = 'peckventure_save_v1', INFO_KEY = 'peckventure_info_v1';
const TIPS = [
  'Am Stamm stützt dich dein Schwanz – dort lädt die Ausdauer am schnellsten.',
  'Mit der Zunge (Q) leckst du Larven aus morschem Holz.',
  'Trommeln (F) am Baumstamm erzeugt eine Schockwelle.',
  'Fackeln braucht man für Höhlen: Holz + Harz.',
  'Herzwurzeln in Höhlen erhöhen dein maximales Leben.',
  'Eisen bricht nur ein Bernsteinschnabel, Kristall nur ein Eisenschnabel.',
  'Nachts kommen Marder und Fledermäuse aus ihren Verstecken.',
  'Kuno der Kleiber wohnt nahe deinem Startpunkt und tauscht Bernstein gegen nützliche Dinge.',
  'R macht eine Ausweichrolle: In diesem Moment trifft dich nichts.',
  'C im Flug: Sturzflug. Je tiefer du fällst, desto stärker der Aufprall.',
  'Vier Treffer hintereinander: Der vierte ist ein Wuchtpick.',
  'K öffnet Talente und Aufträge. Jede Stufe bringt einen Punkt.',
  'In Seen schwimmen Fische. Mit der Zunge (Q) kannst du sie angeln.',
  'Trommelsteine in Ruinen und Pyramiden rufen drei Wellen herbei.',
  'Nestriesen sind innen hohl. Oben warten Nester und eine Herzwurzel.',
  'Eine Schlafhöhle legt fest, wo du aufwachst - und nachts kannst du darin (Rechtsklick) bis zum Morgen schlafen.',
];

// ---------- Gamepad ----------
const Pad = {
  prev: [], owned: {}, aimX: 30, aimY: 0, last: false,
  setKey(code, on) {
    if (on) { if (!keys[code]) kp[code] = true; keys[code] = true; this.owned[code] = true; }
    else if (this.owned[code]) { keys[code] = false; delete this.owned[code]; }
  },
  poll() {
    const list = navigator.getGamepads ? navigator.getGamepads() : [];
    let gp = null; for (const g of list) if (g && g.connected) { gp = g; break; }
    if (!gp) return;
    const b = i => !!(gp.buttons[i] && gp.buttons[i].pressed);
    const ax = i => { const v = gp.axes[i] || 0; return Math.abs(v) > 0.22 ? v : 0; };
    const press = i => b(i) && !this.prev[i];
    const any = gp.buttons.some(x => x.pressed) || gp.axes.some(v => Math.abs(v) > 0.3);
    if (any) this.last = true;
    if (!this.last) return;
    Snd.unlock && any && Snd.unlock();
    const inGame = Main.state === 'game' && !Main.paused && !UI.inv && !UI.map && !(Game.winShown && !Game.winAck);
    const lx = ax(0), ly = ax(1), rx = ax(2), ry = ax(3);
    if (inGame) {
      this.setKey('KeyA', lx < -0.3 || b(14)); this.setKey('KeyD', lx > 0.3 || b(15));
      this.setKey('KeyW', ly < -0.5 || b(12)); this.setKey('KeyS', ly > 0.5 || b(13));
      this.setKey('Space', b(0));
      if (Math.hypot(rx, ry) > 0.3) { const a = Math.atan2(ry, rx); this.aimX = Math.cos(a) * 34; this.aimY = Math.sin(a) * 34; }
      else if (lx) { this.aimX = Math.sign(lx) * 30; this.aimY = 6; }
      const P = Game.P;
      mouse.x = P.x + P.w / 2 - Game.camX + this.aimX; mouse.y = P.y + P.h / 2 - Game.camY + this.aimY;
      const peck = b(7) || b(2), place = b(6);
      if (peck && !mouse.l) mouse.lp = true; mouse.l = peck;
      if (place && !mouse.r) mouse.rp = true; mouse.r = place;
      if (press(3)) kp.KeyQ = true;
      if (press(5)) kp.KeyF = true;
      if (press(1)) kp.KeyR = true;
      if (press(11)) kp.KeyC = true;
      if (press(4)) mouse.wheel -= 1;
      if (press(10)) kp.KeyM = true;
    } else {
      ['KeyA', 'KeyD', 'KeyW', 'KeyS', 'Space'].forEach(k => this.setKey(k, false));
      mouse.x = clamp(mouse.x + (lx + rx) * 3.2, 0, VW - 1); mouse.y = clamp(mouse.y + (ly + ry) * 3.2, 0, VH - 1);
      if (press(0)) { mouse.lp = true; } mouse.l = b(0);
      if (press(2)) mouse.rp = true; mouse.r = b(2);
      if (press(1) || press(10)) kp.Escape = true;
      if (press(4)) mouse.wheel -= 1; if (press(5)) mouse.wheel += 1;
    }
    if (press(8)) kp.Tab = true;
    if (press(9)) kp.Escape = true;
    this.prev = gp.buttons.map(x => x.pressed);
  },
};

const Main = {
  state: 'menu', screen: 'main', paused: false, pauseScreen: 'main',
  gen: null, genMsg: '', genP: 0, menuT: 0, menuParts: [], info: null,
  autosaveT: 0, tip: TIPS[0], tipT: 0, logo: null, logoSc: 0, menuBuf: null, menuG: null, savedFlash: 0,

  boot() {
    resize();
    World.buildAtlas();
    Sky.init();
    UI.initHUD();
    Game.enemySpr = buildEnemySprites();
    Game.bossSpr = buildBossSprites();
    Game.spr = buildPecker();
    this.cursor = spriteFromMap(['K.....', 'KK....', 'KWK...', 'KWWK..', 'KWWWK.', 'KWWKKK', 'KKWK..', '..KK..'], { K: '#1a0c06', W: '#f3e3c3' });
    this.readInfo();
    this.tip = pick(TIPS);
    Snd.setTrack('menu');
    let last = performance.now(), acc = 0;
    const loop = now => {
      acc += Math.min(100, now - last); last = now;
      Pad.poll();
      let steps = 0;
      const edges = { lp: mouse.lp, rp: mouse.rp, mp: mouse.mp, wheel: mouse.wheel };
      while (acc >= 1000 / 60 && steps < 4) { this.update(); endInput(); acc -= 1000 / 60; steps++; }
      if (steps === 4) acc = 0;
      if (steps > 0) { Object.assign(mouse, edges); this.render(); mouse.lp = mouse.rp = mouse.mp = false; mouse.wheel = 0; }
      else { Object.assign(mouse, { lp: false, rp: false, mp: false, wheel: 0 }); this.render(); Object.assign(mouse, edges); }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  },
  readInfo() { try { this.info = JSON.parse(lsGet(INFO_KEY) || 'null'); } catch (e) { this.info = null; } if (this.info && !lsGet(SAVE_KEY)) this.info = null; },

  // ---------- Spielstart ----------
  newWorld() {
    this.state = 'loading';
    this.gen = World.generate((Math.random() * 1e9) | 0);
    this.genMsg = 'Samen werden gepflanzt'; this.genP = 0;
  },
  startGame(P) {
    Object.assign(Game, { enemies: [], boss: null, projs: [], drops: [], parts: [], texts: [], toasts: [], title: null, frame: 0, shake: 0, sleepT: 0 });
    if (!P) {
      Object.assign(Game, { time: 0.3, day: 1, stats: {}, quest: 0, bosses: { queen: 0, owl: 0, worm: 0, hawk: 0 }, won: false, winShown: false, winAck: false, playTime: 0, kills: 0 });
      Game.P = newPlayer();
      titleCard('Peckventure', 'Ein neuer Morgen im ' + BIOMES[World.biome[World.spawnX]].n, '#ffe08a');
      setTimeout(() => toast('Tipp: Tab öffnet Rucksack und Werkbank.', '#c9e88a'), 4000);
    } else Game.P = P;
    Game.spr = buildPecker(ARMORS[Game.P.armor].col);
    Wild.reset(); Wild.bind(!P);
    Game.camX = Game.P.x - VW / 2; Game.camY = Game.P.y - VH / 2;
    World.explore(Math.floor(Game.P.x / TS), Math.floor(Game.P.y / TS), 22);
    UI.inv = false; UI.map = false; UI.held = null;
    this.paused = false; this.state = 'game'; this.autosaveT = 0; Weather.reset(); NPC.init(); World.resetChunks(); this.lightT = 0;
  },
  save(silent) {
    const P = Game.P;
    if (!P) return false;
    if (UI.held) { addItem(P.inv, UI.held.id, UI.held.n); UI.held = null; }
    const data = {
      v: 1, world: World.serialize(), time: Game.time, day: Game.day, bosses: Game.bosses, won: Game.won, winAck: Game.winAck,
      playTime: Game.playTime, kills: Game.kills, stats: Game.stats, quest: Game.quest,
      P: { x: P.x, y: P.y, hp: Math.max(1, P.hp), maxhp: P.maxhp, inv: P.inv, beak: P.beak, armor: P.armor, wings: P.wings, spawnX: P.spawnX, spawnY: P.spawnY, sel: P.sel },
    };
    let ok = false;
    try { ok = lsSet(SAVE_KEY, JSON.stringify(data)); } catch (e) { ok = false; }
    const bossCount = Object.values(Game.bosses).reduce((a, b) => a + b, 0);
    if (ok) {
      lsSet(INFO_KEY, JSON.stringify({ day: Game.day, bosses: bossCount, biome: BIOMES[World.biome[clamp(Math.floor(P.x / TS), 0, WW - 1)]].n }));
      this.savedFlash = 90;
    } else if (!silent) toast('Speichern nicht möglich – dein Browser blockiert den Speicher.', '#ffb070');
    this.readInfo();
    return ok;
  },
  load() {
    let data;
    try { data = JSON.parse(lsGet(SAVE_KEY)); } catch (e) { data = null; }
    if (!data || !data.world) { toast('Kein Spielstand gefunden.'); return; }
    World.deserialize(data.world);
    World.spawnX = WW >> 1; World.spawnY = World.surf[World.spawnX] - 2;
    Object.assign(Game, { time: data.time, day: data.day, bosses: data.bosses, won: data.won, winShown: data.won, winAck: data.winAck !== false, playTime: data.playTime || 0, kills: data.kills || 0, stats: data.stats || {}, quest: data.quest || 0 });
    const P = newPlayer();
    Object.assign(P, data.P);
    P.inv = data.P.inv.map(s => s && IT[s.id] ? { id: s.id, n: s.n } : null);
    while (P.inv.length < 40) P.inv.push(null);
    this.startGame(P);
    toast('Willkommen zurück im Wald!', '#ffe08a');
  },

  // ---------- Update ----------
  update() {
    this.menuT++;
    if (this.savedFlash > 0) this.savedFlash--;
    if (this.state === 'loading') {
      const t0 = performance.now();
      while (performance.now() - t0 < 14) {
        const r = this.gen.next();
        if (r.done) { this.gen = null; this.startGame(null); return; }
        if (r.value) { this.genMsg = r.value[0]; this.genP = r.value[1]; }
      }
      return;
    }
    if (this.state === 'menu') { this.menuUpdate(); return; }
    this.gameUpdate();
  },
  gameUpdate() {
    const P = Game.P;
    if (kp.Escape) {
      if (Prog.open) Prog.open = false;
      else if (UI.map) UI.map = false;
      else if (NPC.shop) NPC.shop = false;
      else if (UI.inv) UI.closeInventory(P);
      else { this.paused = !this.paused; this.pauseScreen = 'main'; }
    }
    if (this.paused) return;
    if (Game.winShown && !Game.winAck) return;
    if (kp.Tab || kp.KeyI) { if (UI.inv) UI.closeInventory(P); else UI.inv = true; }
    if (kp.KeyM) UI.map = !UI.map;
    if (kp.KeyK && !UI.inv && !UI.map) { Prog.open = !Prog.open; Snd.play('ui'); }

    if (Game.sleepT > 0) {
      Game.sleepT--; Game.frame++;
      if (Game.sleepT === 75) {
        if (Game.time > 0.5) { Game.day++; Ach.stat('days'); }
        Game.time = 0.24; P.hp = P.maxhp; 
        Game.enemies = Game.enemies.filter(e => e.ai === 'flee'); Weather.target = 0;
        this.save(true);
      }
      if (Game.sleepT === 0) titleCard('Guten Morgen', 'Tag ' + Game.day + ' - ausgeruht und geheilt', '#ffe08a');
      return;
    }
    Game.frame++; Game.playTime++;
    Game.time += 1 / (60 * 60 * 12);
    if (Game.time >= 1) { Game.time -= 1; Game.day++; Ach.stat('days'); toast('Tag ' + Game.day + ' beginnt.', '#ffe08a'); }

    NPC.update(P);
    playerUpdate(P);
    if (Wild.hitStop > 0) Wild.hitStop--; else for (const e of Game.enemies.slice()) enemyUpdate(e);
    Wild.tick(P);
    if (Game.boss) Bosses.update(Game.boss);
    for (const p of Game.projs) projUpdate(p);
    Game.projs = Game.projs.filter(p => p.life > 0);
    for (const d of Game.drops) dropUpdate(d);
    if (Game.frame % 30 === 0) this.mergeDrops();
    Game.drops = Game.drops.filter(d => !d.dead);
    if (pickupSndT > 0) pickupSndT--;
    for (const p of Game.parts) partUpdate(p);
    Game.parts = Game.parts.filter(p => p.life > 0);
    for (const t of Game.texts) { t.y -= t.big ? 0.4 : 0.55; t.x += t.vx; t.life--; }
    Game.texts = Game.texts.filter(t => t.life > 0);
    for (const t of Game.toasts) t.t--;
    Game.toasts = Game.toasts.filter(t => t.t > 0);
    if (Game.title && --Game.title.t <= 0) Game.title = null;
    spawnTick(); ambientLeaves(); Weather.update();
    if (Game.frame % 60 === 0) { Ach.max('depth', Math.floor(P.y / TS - World.surfaceAt(Math.floor((P.x + P.w / 2) / TS)))); Ach.check(); }
    if (Game.frame % 20 === 0) Quests.update(P);
    const ptx = Math.floor((P.x + P.w / 2) / TS), pty = Math.floor((P.y + P.h / 2) / TS);
    if (Game.frame % 8 === 0) World.explore(ptx, pty, 18);
    if (Game.frame % 6 === 0) World.flushMap();

    // Kamera mit leichtem Blick Richtung Maus
    const tx = P.x + P.w / 2 - VW / 2 + clamp(mouse.x - VW / 2, -VW / 2, VW / 2) * 0.12;
    const ty = P.y + P.h / 2 - VH / 2 - 8 + clamp(mouse.y - VH / 2, -VH / 2, VH / 2) * 0.1;
    Game.camX += (tx - Game.camX) * 0.12; // über Tage mehr Himmel und Landschaft, unter Tage mittig
    const sf = World.surf[clamp(Math.floor((Game.P.x + 4) / TS), 0, WW - 1)] * TS; this.lift = (this.lift || 0) + (clamp(1 - (Game.P.y - sf) / 90, 0, 1) * VH * 0.17 - (this.lift || 0)) * 0.05;
    Game.camY += (ty - this.lift - Game.camY) * 0.12;
    Game.camX = clamp(Game.camX, 0, WW * TS - VW); Game.camY = clamp(Game.camY, -80, WH * TS - VH);
    if (Game.shake > 0) { Game.shake *= 0.86; if (Game.shake < 0.2) Game.shake = 0; }

    if (++this.autosaveT > 60 * 180) { this.autosaveT = 0; this.save(true); }
  },
  mergeDrops() {
    const D = Game.drops;
    for (let i = 0; i < D.length; i++) for (let j = i + 1; j < D.length; j++) {
      const a = D[i], b = D[j];
      if (!a.dead && !b.dead && !a.held && !b.held && a.id === b.id && Math.abs(a.x - b.x) < 10 && Math.abs(a.y - b.y) < 10 && a.n + b.n <= 999) { a.n += b.n; b.dead = true; }
    }
  },
  menuUpdate() {
    if (++this.tipT > 60 * 8) { this.tipT = 0; this.tip = pick(TIPS); }
    if (kp.Escape && this.screen !== 'main') this.screen = 'main';
  },

  // ---------- Zeichnen ----------
  render() {
    ctx.imageSmoothingEnabled = false;
    if (this.state === 'game') this.renderGame();
    else { this.drawMenuScene(); if (this.state === 'menu') this.drawMenu(); else this.drawLoading(); }
    if (this.savedFlash > 0) { ctx.globalAlpha = Math.min(1, this.savedFlash / 30); text('Gespeichert', VW - 8, VH - 12, '#9ee07a', 1, 2); ctx.globalAlpha = 1; }
    // Mauszeiger
    if (mouse.x >= 0) {
      if (UI.held) { UI.item(UI.held, Math.round(mouse.x) - 4, Math.round(mouse.y) - 4, 18); }
      ctx.drawImage(this.cursor, Math.round(mouse.x), Math.round(mouse.y));
    }
  },
  renderGame() {
    const P = Game.P;
    const sh = Game.shake;
    const cx = Math.round(Game.camX + (sh ? rnd(-sh, sh) : 0)), cy = Math.round(Game.camY + (sh ? rnd(-sh, sh) : 0));
    const sky = Sky.at(Game.time);
    const bx = clamp(Math.floor((P.x + 4) / TS), 0, WW - 1), under = P.y / TS > World.surf[bx] + 12;
    if (Game.frame % 4 === 0) Sky.tickBio(World.biome[bx]);
    Sky.draw(cx, cy, Game.time, Game.frame, SURF_BASE);
    Wild.drawBirds(Sky.isNight(Game.time));
    Weather.drawSky();
    World.drawTiles(cx, cy, Game.frame);
    for (const d of Game.drops) dropDraw(d, cx, cy);
    NPC.draw(cx, cy, P);
    Wild.drawCrit(cx, cy);
    for (const e of Game.enemies) enemyDraw(e, cx, cy);
    if (Game.boss) Bosses.draw(Game.boss, cx, cy);
    playerDraw(P, cx, cy);
    for (const p of Game.projs) projDraw(p, cx, cy);
    for (const p of Game.parts) if (!p.glow) partDraw(p, cx, cy);
    const dayL = clamp((sky.light[0] - 0.24) / 0.7, 0, 1);
    Wild.drawWater(cx, cy, Game.frame, dayL);

    // Licht
    const dyn = [];
    const held = P.inv[P.sel];
    if (!P.dead) {
      if (held && held.id === 'fackel') dyn.push([P.x + P.w / 2, P.y, 1.0, 0.76, 0.45]);
      else if (held && held.id === 'leuchtpilz') dyn.push([P.x + P.w / 2, P.y, 0.25, 0.5, 0.9]);
      else dyn.push([P.x + P.w / 2, P.y + 4, 0.42, 0.38, 0.33]);
    }
    for (const p of Game.projs) if (p.kind === 'wind') dyn.push([p.x, p.y, 0.4, 0.5, 0.6]);
    if (Game.boss && Game.boss.kind === 'owl') { const c = Bosses.center(Game.boss); dyn.push([c[0], c[1] - 8, 0.5, 0.35, 0.1]); }
    for (const d of Game.drops) if (d.id === 'kristall' || d.id === 'fackel' || d.id === 'leuchtpilz') dyn.push([d.x + 3, d.y + 3, 0.3, 0.35, 0.4]);
    const wf = Weather.lightFactor();
    // Licht nur jedes 2. Bild neu berechnen (oder sofort bei großem Kamerasprung)
    const ltx = Math.floor(cx / TS), lty = Math.floor(cy / TS);
    if (!this.lightT || --this.lightT <= 0 || Math.abs(ltx - this.lcx) > 8 || Math.abs(lty - this.lcy) > 8) {
      World.computeLight(cx, cy, sky.light.map(v => v * wf), dyn);
      this.lightT = opts.fx === 0 ? 3 : 2; this.lcx = ltx; this.lcy = lty;
    }
    if (opts.fx !== 0) Wild.drawRays(cx, Game.time, Weather.rain, under);
    World.drawLight(cx, cy);
    if (opts.fx !== 0) { Wild.drawGlow(cx, cy, Game.frame, dayL); if (held && held.id === 'fackel' && !P.dead) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingEnabled = true; ctx.globalAlpha = (under ? 0.42 : 0.42 - dayL * 0.34) + Math.sin(Game.frame * 0.21) * 0.02; ctx.drawImage(Wild.glow('255,170,80'), P.x + P.w / 2 - cx - 70, P.y + 4 - cy - 70, 140, 140); ctx.restore(); ctx.imageSmoothingEnabled = false; } }

    for (const p of Game.parts) if (p.glow) {
      const a = 0.5 + 0.5 * Math.sin(p.life * 0.15);
      ctx.fillStyle = `rgba(232,255,138,${(a * Math.min(1, p.life / 40)).toFixed(2)})`;
      ctx.fillRect(Math.round(p.x - cx), Math.round(p.y - cy), 1, 1);
      ctx.fillStyle = `rgba(232,255,138,${(a * 0.25).toFixed(2)})`;
      ctx.fillRect(Math.round(p.x - cx) - 1, Math.round(p.y - cy) - 1, 3, 3);
    }

    Weather.draw(cx, cy);
    Wild.vignette();

    // Zielkachel
    if (!UI.mouseBlocked() && !P.dead) {
      const mx = mouse.x + cx, my = mouse.y + cy, tx = Math.floor(mx / TS), ty = Math.floor(my / TS);
      if (dist(tx * TS + 4, ty * TS + 4, P.x + P.w / 2, P.y + P.h / 2) <= REACH) {
        const x = tx * TS - cx, y = ty * TS - cy;
        const id = World.get(tx, ty), can = T[id].tier <= BEAKS[P.beak].tier;
        ctx.fillStyle = id === AIR ? 'rgba(255,255,255,0.35)' : can ? 'rgba(255,240,200,0.85)' : 'rgba(255,110,90,0.85)';
        ctx.fillRect(x - 1, y - 1, 3, 1); ctx.fillRect(x - 1, y - 1, 1, 3);
        ctx.fillRect(x + 6, y - 1, 3, 1); ctx.fillRect(x + 8, y - 1, 1, 3);
        ctx.fillRect(x - 1, y + 8, 3, 1); ctx.fillRect(x - 1, y + 6, 1, 3);
        ctx.fillRect(x + 6, y + 8, 3, 1); ctx.fillRect(x + 8, y + 6, 1, 3);
      }
    }
    for (const t of Game.texts) {
      ctx.globalAlpha = Math.min(1, t.life / 20);
      text(t.s, t.x - cx, t.y - cy, t.col, t.big ? 2 : 1, 1, '#000');
    }
    ctx.globalAlpha = 1;

    // Vignette unter Tage
    UI.drawHUD(P);
    if (Game.sleepT > 0) {
      const t = Game.sleepT, a = t > 75 ? (150 - t) / 40 : t / 50;
      ctx.fillStyle = `rgba(8,8,20,${clamp(a, 0, 1).toFixed(2)})`; ctx.fillRect(0, 0, VW, VH);
      if (t > 40 && t < 130) { ctx.globalAlpha = clamp(Math.min(t - 40, 130 - t) / 20, 0, 1); text('Z z z', VW / 2, VH / 2 - 4 - (t % 30) / 10, '#c9d4ff', 2, 1); ctx.globalAlpha = 1; }
    }
    Ach.drawPopups();
    if (NPC.shop && !UI.inv) { UI.tip = null; NPC.drawShop(P); UI.drawTooltip(P); }
    if (UI.inv) { UI.drawInventory(P); UI.drawTooltip(P); }
    if (UI.map) UI.drawMap(P);
    if (Prog.open && Prog.draw(UI, COL)) Prog.open = false;
    if (Game.winShown && !Game.winAck) this.drawVictory();
    if (this.paused) this.drawPause();
  },

  drawVictory() {
    ctx.fillStyle = 'rgba(10,6,4,0.6)'; ctx.fillRect(0, 0, VW, VH);
    const w = 240, h = 130, x = VW / 2 - w / 2, y = VH / 2 - h / 2;
    UI.panel(x, y, w, h, 'Sieg');
    text('Der Himmel ist frei!', VW / 2, y + 14, COL.gold, 2, 1);
    const mins = Math.floor(Game.playTime / 3600);
    const lines = ['Der Habichtkönig ist besiegt und der Wald', 'gehört wieder den Spechten.', '', 'Spielzeit: ' + mins + ' Minuten  ·  Tag ' + Game.day, 'Besiegte Gegner: ' + Game.kills];
    lines.forEach((l, i) => text(l, VW / 2, y + 38 + i * 10, i > 2 ? COL.dim : COL.ink, 1, 1));
    if (UI.btn(VW / 2 - 50, y + h - 24, 100, 14, 'Weiterspielen')) { Game.winAck = true; this.save(true); }
  },
  drawPause() {
    ctx.fillStyle = 'rgba(10,6,4,0.6)'; ctx.fillRect(0, 0, VW, VH);
    if (this.pauseScreen === 'controls') { if (this.drawControls()) this.pauseScreen = 'main'; return; }
    if (this.pauseScreen === 'options') { if (this.drawOptions()) this.pauseScreen = 'main'; return; }
    if (this.pauseScreen === 'ach') { if (Ach.drawScreen()) this.pauseScreen = 'main'; return; }
    const desk = !!window.peckDesktop;
    const w = 150, h = desk ? 175 : 156, x = Math.round(VW / 2 - w / 2), y = Math.round(VH / 2 - h / 2);
    UI.panel(x, y, w, h, 'Pause');
    const bx = x + 15, bw = w - 30;
    if (UI.btn(bx, y + 12, bw, 15, 'Weiterspielen')) this.paused = false;
    if (UI.btn(bx, y + 31, bw, 15, 'Talente & Aufträge')) { this.paused = false; Prog.open = true; }
    if (UI.btn(bx, y + 50, bw, 15, 'Steuerung')) this.pauseScreen = 'controls';
    if (UI.btn(bx, y + 69, bw, 15, 'Optionen')) this.pauseScreen = 'options';
    if (UI.btn(bx, y + 88, bw, 15, 'Erfolge ' + Ach.count() + '/' + ACH.length)) this.pauseScreen = 'ach';
    if (UI.btn(bx, y + 107, bw, 15, 'Speichern')) { if (this.save()) toast('Spielstand gespeichert.', '#9ee07a'); }
    if (UI.btn(bx, y + 130, bw, 15, 'Speichern & Menü')) { this.save(true); this.state = 'menu'; this.screen = 'main'; this.paused = false; Snd.setTrack('menu'); }
    if (desk && UI.btn(bx, y + 149, bw, 15, 'Spiel beenden')) { this.save(true); window.peckDesktop.quit(); }
  },

  // ---------- Menü ----------
  drawMenuScene() {
    const W = Math.ceil(VW / 2), H = Math.ceil(VH / 2);
    if (!this.menuBuf || this.menuBuf.width !== W || this.menuBuf.height !== H) [this.menuBuf, this.menuG] = mkCanvas(W, H);
    const sctx = ctx, sw = VW, shh = VH;
    ctx = this.menuG; VW = W; VH = H;
    ctx.imageSmoothingEnabled = false;
    const t = this.menuT;
    Sky.draw(t * 0.2, SURF_BASE * TS - H / 2, 0.715, t, SURF_BASE);
    const A = World.atlas, gy = H - 18;
    for (let x = 0; x < W; x += TS) {
      const tx = x / TS;
      ctx.drawImage(A, GRASS * TS, (hash2(tx, 0, 9) * 4 | 0) * TS, TS, TS, x, gy, TS, TS);
      for (let y = gy + TS; y < H; y += TS) ctx.drawImage(A, DIRT * TS, (hash2(tx, y, 9) * 4 | 0) * TS, TS, TS, x, y, TS, TS);
      const r = hash2(tx, 3, 5);
      if (r < 0.5) {
        const sway = Math.sin(t * 0.03 + tx) > 0.6 ? 1 : 0;
        ctx.drawImage(A, (r < 0.12 ? BUSH : TALLGRASS) * TS, (r * 8 | 0) % 4 * TS, TS, TS - 3, x + sway, gy - TS, TS, TS - 3);
        ctx.drawImage(A, (r < 0.12 ? BUSH : TALLGRASS) * TS, (r * 8 | 0) % 4 * TS + TS - 3, TS, 3, x, gy - 3, TS, 3);
      }
    }
    // Großer Baum
    const tx = Math.round(W * 0.76 / TS) * TS;
    for (let y = gy - TS; y > -TS; y -= TS) { ctx.drawImage(A, TRUNK * TS, (hash2(0, y, 2) * 4 | 0) * TS, TS, TS, tx, y, TS, TS); ctx.drawImage(A, TRUNK * TS, (hash2(1, y, 2) * 4 | 0) * TS, TS, TS, tx + TS, y, TS, TS); }
    ctx.drawImage(A, TRUNK * TS, 0, TS, TS, tx - TS, gy - TS, TS, TS); ctx.drawImage(A, TRUNK * TS, TS, TS, TS, tx + 2 * TS, gy - TS, TS, TS);
    const branchY = Math.round(H * 0.32 / TS) * TS;
    for (let i = 1; i < 4; i++) ctx.drawImage(A, TRUNK * TS, 2 * TS, TS, TS, tx - i * TS, branchY - (i > 2 ? TS : 0), TS, TS);
    const leafBlob = (cx, cy, rx, ry, id) => {
      for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) {
        const d = (x * x) / (rx * rx) + (y * y) / (ry * ry);
        if (d < 1 - hash2(x + cx, y + cy, 4) * 0.25) ctx.drawImage(A, id * TS, (hash2(x, y, 1) * 4 | 0) * TS, TS, TS, (cx + x) * TS, (cy + y) * TS, TS, TS);
      }
    };
    leafBlob(tx / TS + 1, -1, 7, 4, AUTUMNLEAF);
    leafBlob(tx / TS - 4, branchY / TS - 2, 3, 2, AUTUMNLEAF);
    leafBlob(tx / TS + 6, 2, 3, 3, LEAVES);
    // Specht am Stamm
    const cyc = t % 170, pecking = cyc < 48;
    const fr = pecking && (cyc >> 2) % 2 ? 'clingpeck' : 'cling';
    const bird = Game.spr[fr][0];
    const by = Math.round(H * 0.5 + Math.sin(t * 0.01) * 2);
    ctx.drawImage(bird, tx - 9, by);
    if (pecking && cyc % 8 === 0) this.menuParts.push({ x: tx + 1, y: by + 4, vx: rnd(-1.4, -0.4), vy: rnd(-1.2, 0), life: 40, col: pick(['#8a6a3a', '#6b4428', '#c9a26a']), leaf: false });
    if (t % 14 === 0) this.menuParts.push({ x: rnd(tx - 60, tx + 70), y: rnd(0, 30), vx: rnd(-0.3, 0.1), vy: 0.25, life: 400, col: pick(['#d8742a', '#f0a040', '#c03a2a', '#5fa83a']), leaf: true });
    for (const p of this.menuParts) {
      p.life--;
      if (p.leaf) { p.vx = p.vx * 0.97 + Math.sin(p.life * 0.08) * 0.03; p.x += p.vx; p.y += p.vy; if (p.y > gy - 1) { p.vy = 0; p.vx = 0; } }
      else { p.vy += 0.12; p.x += p.vx; p.y += p.vy; if (p.y > gy - 1) { p.y = gy - 1; p.vy = 0; p.vx *= 0.5; } }
      ctx.globalAlpha = Math.min(1, p.life / 30);
      ctx.fillStyle = p.col; ctx.fillRect(Math.round(p.x), Math.round(p.y), p.leaf ? 2 : 1, 1);
    }
    ctx.globalAlpha = 1;
    this.menuParts = this.menuParts.filter(p => p.life > 0);
    // Glühwürmchen
    for (let i = 0; i < 9; i++) {
      const fx = (hash2(i, 1, 1) * W + Math.sin(t * 0.006 + i) * 18), fy = gy - 6 - hash2(i, 2, 1) * 30 + Math.sin(t * 0.011 + i * 2) * 5;
      const a = 0.5 + 0.5 * Math.sin(t * 0.05 + i);
      ctx.fillStyle = `rgba(240,255,150,${a.toFixed(2)})`; ctx.fillRect(Math.round(fx), Math.round(fy), 1, 1);
    }
    // warmer Abendschleier
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, 'rgba(40,10,30,0.0)'); g.addColorStop(1, 'rgba(40,12,8,0.35)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx = sctx; VW = sw; VH = shh;
    ctx.drawImage(this.menuBuf, 0, 0, W * 2, H * 2);
  },
  makeLogo(sc) {
    const s = 'PECKVENTURE', pad = 3 * sc;
    const w = textW(s, sc) + pad * 2, h = 7 * sc + pad * 2;
    const [c, g] = mkCanvas(w, h);
    for (let dy = -1; dy <= 2; dy++) for (let dx = -1; dx <= 1; dx++) text(s, pad + dx * Math.max(2, sc / 2), pad + dy * Math.max(2, sc / 2), '#2a1208', sc, 0, false, g);
    const [f, fg] = mkCanvas(w, h);
    text(s, pad, pad, '#ffffff', sc, 0, false, fg);
    fg.globalCompositeOperation = 'source-in';
    const gr = fg.createLinearGradient(0, pad, 0, pad + 7 * sc);
    gr.addColorStop(0, '#fff3c0'); gr.addColorStop(0.42, '#ffcf5a'); gr.addColorStop(0.5, '#f2a030'); gr.addColorStop(1, '#c8561a');
    fg.fillStyle = gr; fg.fillRect(0, 0, w, h);
    fg.globalCompositeOperation = 'source-atop';
    fg.fillStyle = 'rgba(255,255,255,0.55)';
    fg.fillRect(0, pad, w, Math.max(1, sc / 2 | 0));
    g.drawImage(f, 0, 0);
    // roter Spechtscheitel über dem P
    g.fillStyle = '#2a1208'; g.fillRect(pad - Math.max(2, sc / 2), pad - sc * 2 - 2, sc * 3 + 4, sc + 4);
    g.fillStyle = '#e0303a'; g.fillRect(pad, pad - sc * 2, sc * 3, sc);
    return c;
  },
  drawMenu() {
    const sc = clamp(Math.floor(VW * 0.62 / textW('PECKVENTURE', 1)), 2, 6);
    if (sc !== this.logoSc) { this.logo = this.makeLogo(sc); this.logoSc = sc; }
    const colX = Math.round(VW * 0.38);
    const ly = Math.round(VH * 0.12 + Math.sin(this.menuT * 0.02) * 2);
    ctx.drawImage(this.logo, Math.round(colX - this.logo.width / 2), ly);
    text('Ein Specht-Abenteuer in einem Wald voller Geheimnisse', colX, ly + this.logo.height + 4, '#ffe9c0', 1, 1, '#2a1208');

    if (this.screen === 'controls') { if (this.drawControls()) this.screen = 'main'; return; }
    if (this.screen === 'options') { if (this.drawOptions()) this.screen = 'main'; return; }
    if (this.screen === 'confirm') {
      const w = 220, h = 70, x = Math.round(VW / 2 - w / 2), y = Math.round(VH / 2 - 10);
      UI.panel(x, y, w, h, 'Neue Welt');
      text('Deine bisherige Welt wird überschrieben.', VW / 2, y + 14, COL.ink, 1, 1);
      text('Wirklich neu anfangen?', VW / 2, y + 25, COL.dim, 1, 1);
      if (UI.btn(x + 20, y + h - 24, 80, 14, 'Ja, neu')) { lsDel(SAVE_KEY); lsDel(INFO_KEY); this.info = null; this.newWorld(); }
      if (UI.btn(x + w - 100, y + h - 24, 80, 14, 'Abbrechen')) this.screen = 'main';
      return;
    }
    const sw = 116, sh = 20;
    let y = ly + this.logo.height + 26;
    const step = Math.min(30, Math.floor((VH - y - 30) / (window.peckDesktop ? 5 : 4)));
    if (this.info) {
      if (UI.sign(colX - sw / 2, y, sw, sh + 4, 'Weiterspielen', this.menuT * 0.2, 'Tag ' + this.info.day + ' · Bosse ' + this.info.bosses + '/4')) { this.load(); return; }
      y += step + 4;
    }
    if (UI.sign(colX - sw / 2, y, sw, sh, 'Neue Welt', this.menuT * 0.2)) { if (this.info) this.screen = 'confirm'; else this.newWorld(); }
    y += step;
    if (UI.sign(colX - sw / 2, y, sw, sh, 'Steuerung', this.menuT * 0.2)) this.screen = 'controls';
    y += step;
    if (UI.sign(colX - sw / 2, y, sw, sh, 'Optionen', this.menuT * 0.2)) this.screen = 'options';
    if (window.peckDesktop) { y += step; if (UI.sign(colX - sw / 2, y, sw, sh, 'Beenden', this.menuT * 0.2)) window.peckDesktop.quit(); }
    ctx.globalAlpha = 0.9;
    const tl = wrapText('Tipp: ' + this.tip, Math.min(VW - 20, 330));
    tl.forEach((l, i) => text(l, VW / 2, VH - 14 - (tl.length - 1 - i) * 9, '#ffe9c0', 1, 1, '#2a1208'));
    ctx.globalAlpha = 1;
    text('v3.2.1', 5, 5, 'rgba(255,233,192,0.6)', 1, 0, false);
  },
  drawControls() {
    const rows = [
      ['A / D', 'Laufen und hüpfen'], ['Leertaste', 'Springen · in der Luft flattern · halten zum Gleiten'],
      ['W / S', 'Am Stamm festkrallen, hoch- und runterklettern'], ['Linksklick', 'Picken: Blöcke abbauen und angreifen'],
      ['Rechtsklick', 'Block setzen · Essen und Gegenstände benutzen'], ['Q / Mittelklick', 'Zunge: Beute greifen, Larven und Harz lecken'], ['R', 'Ausweichrolle: kurz unverwundbar'], ['C in der Luft', 'Sturzflug mit Aufprallwelle'], ['K', 'Talente und Aufträge'],
      ['Gamepad', 'A springen · X/RT picken · LT setzen · B rollen'], ['', 'Y Zunge · RB trommeln · rechter Stick drücken: Sturzflug'],
      ['F', 'Trommelwirbel am Stamm: Schockwelle'], ['1-0 / Mausrad', 'Schnellleiste wählen'],
      ['Tab / I', 'Rucksack und Werkbank'], ['M', 'Karte'], ['E', 'Mit Kuno handeln'], ['Esc', 'Pause'],
    ];
    const w = Math.min(VW - 10, 100 + Math.max(...rows.map(r => textW(r[1])))), rh = Math.min(12, Math.floor((VH - 62) / rows.length)), h = rows.length * rh + 44, x = Math.round(VW / 2 - w / 2), y = Math.round(Math.max(VH * 0.5 - h / 2, 12));
    UI.panel(x, y, w, h, 'Steuerung');
    rows.forEach(([k, d], i) => {
      const yy = y + 10 + i * rh, kw = textW(k) + 6;
      if (k) {
      ctx.fillStyle = COL.wood0; ctx.fillRect(x + 82 - kw, yy - 2, kw, 11);
      ctx.fillStyle = '#d8c4a0'; ctx.fillRect(x + 83 - kw, yy - 1, kw - 2, 9);
      ctx.fillStyle = '#a8906c'; ctx.fillRect(x + 83 - kw, yy + 7, kw - 2, 1);
      }
      text(k, x + 80 - kw / 2 + 1, yy, '#2a160c', 1, 1, false);
      text(d, x + 88, yy, COL.ink, 1, 0);
    });
    text('Tipp: Am Stamm regeneriert dein Stützschwanz die Ausdauer.', VW / 2, y + h - 30, COL.gold, 1, 1);
    return UI.btn(VW / 2 - 40, y + h - 18, 80, 13, 'Zurück') || kp.Escape;
  },
  drawOptions() {
    const w = 210, h = 124, x = Math.round(VW / 2 - w / 2), y = Math.round(Math.max(VH * 0.5 - h / 2, 30));
    UI.panel(x, y, w, h, 'Optionen');
    text('Musik', x + 12, y + 14, COL.ink); opts.music = UI.slider(x + 80, y + 16, 110, opts.music, 'mus');
    text('Effekte', x + 12, y + 32, COL.ink); const ns = UI.slider(x + 80, y + 34, 110, opts.sfx, 'sfx');
    if (Math.abs(ns - opts.sfx) > 0.05 && this.menuT % 6 === 0) Snd.play('peck');
    opts.sfx = ns;
    Snd.applyVol();
    text('Wackeln', x + 12, y + 52, COL.ink);
    if (UI.btn(x + 80, y + 49, 60, 13, opts.shake ? 'An' : 'Aus')) opts.shake = !opts.shake;
    text('Pixelgröße', x + 12, y + 72, COL.ink);
    if (UI.btn(x + 80, y + 69, 60, 13, opts.pix ? opts.pix + 'x' : 'Auto')) { opts.pix = [0, 2, 3, 4, 5][([0, 2, 3, 4, 5].indexOf(opts.pix) + 1) % 5]; resize(); }
    const back = UI.btn(VW / 2 - 40, y + h - 20, 80, 13, 'Zurück') || kp.Escape;
    if (back) saveOpts();
    return back;
  },
  drawLoading() {
    const w = 220, h = 58, x = Math.round(VW / 2 - w / 2), y = Math.round(VH / 2 - h / 2);
    ctx.fillStyle = 'rgba(10,6,4,0.4)'; ctx.fillRect(0, 0, VW, VH);
    UI.panel(x, y, w, h, 'Die Welt wächst');
    text(this.genMsg + '...', VW / 2, y + 14, COL.ink, 1, 1);
    ctx.fillStyle = COL.wood0; ctx.fillRect(x + 15, y + 30, w - 30, 10);
    ctx.fillStyle = '#2a1a10'; ctx.fillRect(x + 16, y + 31, w - 32, 8);
    ctx.fillStyle = '#9ee07a'; ctx.fillRect(x + 16, y + 31, Math.round((w - 32) * this.genP), 8);
    ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(x + 16, y + 31, Math.round((w - 32) * this.genP), 1);
  },
};

addEventListener('beforeunload', () => { if (Main.state === 'game') Main.save(true); });
if (!window.PECK_NO_BOOT) Main.boot();
