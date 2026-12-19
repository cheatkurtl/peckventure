'use strict';
// ============================================================
//  PECKVENTURE – Wetter, Gewitter, Vogelgezwitscher, Ereignisse
// ============================================================

const Weather = {
  rain: 0, target: 0, timer: 60 * 90, flash: 0, drops: [], birdT: 300, starT: 0, stars: [],

  reset() { this.rain = 0; this.target = 0; this.timer = 60 * 120; this.drops = []; this.stars = []; },
  lightFactor() { return 1 - this.rain * 0.28; },

  update() {
    if (--this.timer <= 0) {
      this.target = Math.random() < 0.35 ? rnd(0.5, 1) : 0;
      this.timer = 60 * irnd(90, 240);
      if (this.target > 0) toast(Sky.isNight(Game.time) ? 'Ein Gewitter zieht auf...' : 'Es beginnt zu regnen.', '#9ad0ff');
    }
    this.rain += (this.target - this.rain) * 0.004;
    if (this.rain < 0.01 && this.target === 0) this.rain = 0;
    if (this.flash > 0) this.flash--;
    const P = Game.P;
    const ptx = Math.floor((P.x + P.w / 2) / TS);
    const outside = (P.y + P.h) / TS < World.top[clamp(ptx, 0, WW - 1)] + 2;
    // Gewitter nachts
    if (this.rain > 0.6 && Sky.isNight(Game.time) && Math.random() < 0.0025) {
      this.flash = 10; setTimeout(() => { Snd.play('boom'); }, irnd(200, 900));
    }
    // Regen tropft schneller den Ausdauer-Atem? Nein: Regen macht Gegner träger – und Würmer (Larven) kommen hoch
    if (this.rain > 0.5 && outside && Game.frame % 600 === 0 && Math.random() < 0.6) {
      const tx = clamp(ptx + irnd(-20, 20), 2, WW - 3), ty = World.top[tx] - 1;
      spawnDrop('larve', 1, tx * TS, ty * TS - 4);
    }
    // Vogelgezwitscher am Tag
    if (--this.birdT <= 0) {
      this.birdT = irnd(240, 720);
      if (!Sky.isNight(Game.time) && this.rain < 0.3 && outside) Snd.play('bird');
      else if (Sky.isNight(Game.time) && outside && Math.random() < 0.3) Snd.play('owlFar');
    }
    // Sternschnuppen in klaren Nächten
    if (Sky.isNight(Game.time) && this.rain < 0.1 && Math.random() < 0.004) this.stars.push({ x: rnd(0, VW), y: rnd(0, VH * 0.3), vx: rnd(3, 5) * (Math.random() < 0.5 ? -1 : 1), vy: rnd(1, 2), life: 40 });
    for (const s of this.stars) { s.x += s.vx; s.y += s.vy; s.life--; }
    this.stars = this.stars.filter(s => s.life > 0);
  },

  // vor den Kacheln (am Himmel)
  drawSky() {
    for (const s of this.stars) {
      ctx.globalAlpha = Math.min(1, s.life / 15);
      ctx.fillStyle = '#fffbe0';
      for (let i = 0; i < 6; i++) { ctx.globalAlpha = Math.min(1, s.life / 15) * (1 - i / 6); ctx.fillRect(Math.round(s.x - s.vx * i * 0.6), Math.round(s.y - s.vy * i * 0.6), 1, 1); }
    }
    ctx.globalAlpha = 1;
    if (this.rain > 0) { ctx.fillStyle = `rgba(40,50,70,${(this.rain * 0.35).toFixed(2)})`; ctx.fillRect(0, 0, VW, VH); }
  },

  // nach dem Licht: Regen- und Schneefall
  draw(cx, cy) {
    if (this.rain > 0.02) {
      const n = Math.round(this.rain * 140);
      const f = Game.frame;
      for (let i = 0; i < n; i++) {
        const seed = i * 977;
        const sx = ((hash2(i, 0, 77) * (VW + 40) + f * (2 + hash2(i, 1, 7))) % (VW + 40)) - 20;
        const wx = sx + cx, tx = Math.floor(wx / TS);
        if (tx < 0 || tx >= WW) continue;
        const ground = World.top[tx] * TS - cy;
        const snow = World.biome[tx] === 3;
        const spd = snow ? 0.8 + hash2(i, 2, 3) * 0.6 : 5 + hash2(i, 2, 3) * 2;
        const sy = ((hash2(i, 3, 9) * (VH + 40) + f * spd + seed) % (VH + 40)) - 20;
        if (sy > ground) {
          if (!snow && sy - ground < spd && (f + i) % 3 === 0) { ctx.fillStyle = 'rgba(170,200,240,0.6)'; ctx.fillRect(Math.round(sx) - 1, Math.round(ground) - 1, 3, 1); }
          continue;
        }
        if (snow) {
          ctx.fillStyle = 'rgba(240,246,255,0.85)';
          ctx.fillRect(Math.round(sx + Math.sin(f * 0.03 + i) * 3), Math.round(sy), 1, 1);
        } else {
          ctx.fillStyle = 'rgba(160,190,235,0.55)';
          ctx.fillRect(Math.round(sx), Math.round(sy), 1, 4);
        }
      }
    }
    if (this.flash > 0) { ctx.fillStyle = `rgba(230,240,255,${(this.flash / 14).toFixed(2)})`; ctx.fillRect(0, 0, VW, VH); }
  },
};
