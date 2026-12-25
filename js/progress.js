'use strict';
// ============================================================
//  PECKVENTURE – Erfahrung, Stufen, Talente und Aufträge
//  Gemeinsam für 2D und 3D. Der Stand liegt in den Statistiken des
//  Spielstands (stats.prog) und wird dadurch überall mitgespeichert.
// ============================================================
const PERKS = [
  // Zweig 0: Schnabel
  { id: 'spitz', b: 0, max: 5, n: 'Spitzer Schnabel', d: r => '+' + r * 8 + ' % Pickschaden' },
  { id: 'flink', b: 0, max: 5, n: 'Flinker Nacken', d: r => '+' + r * 7 + ' % Picktempo' },
  { id: 'auge', b: 0, max: 5, n: 'Scharfes Auge', d: r => '+' + r * 4 + ' % kritische Treffer' },
  { id: 'erz', b: 0, max: 3, n: 'Erzriecher', d: r => r * 15 + ' % Chance auf doppeltes Erz' },
  { id: 'donner', b: 0, max: 3, n: 'Donnertrommel', d: r => 'Trommeln: +' + r * 25 + ' % Schaden, -' + r * 15 + ' % Pause' },
  { id: 'wucht', b: 0, max: 3, n: 'Sturzpick', d: r => 'Sturzflug (C): +' + r * 35 + ' % Wucht' },
  // Zweig 1: Flügel
  { id: 'lunge', b: 1, max: 5, n: 'Große Lunge', d: r => '+' + r * 12 + ' Ausdauer' },
  { id: 'tempo', b: 1, max: 5, n: 'Schnelle Füße', d: r => '+' + r * 4 + ' % Lauftempo' },
  { id: 'thermik', b: 1, max: 3, n: 'Thermik', d: r => 'Gleiten: ' + r * 10 + ' % weiter und schneller' },
  { id: 'rolle', b: 1, max: 3, n: 'Wendige Rolle', d: r => 'Ausweichrolle (R): -' + r * 18 + ' % Ausdauer' },
  { id: 'feder', b: 1, max: 3, n: 'Federleicht', d: r => '+' + r * 5 + ' % Sprungkraft' + (Prog.flat ? '' : ', -' + r * 25 + ' % Fallschaden') },
  // Zweig 2: Wald
  { id: 'haut', b: 2, max: 5, n: 'Dichtes Gefieder', d: r => '-' + r * 5 + ' % erlittener Schaden' },
  { id: 'natur', b: 2, max: 3, n: 'Zähe Natur', d: r => 'Heilt ' + (r * 0.4).toFixed(1).replace('.', ',') + ' Leben je Sekunde' },
  { id: 'glueck', b: 2, max: 5, n: 'Glücksfeder', d: r => r * 6 + ' % Chance auf doppelte Beute' },
  { id: 'magnet', b: 2, max: 3, n: 'Sammler', d: r => '+' + r * 30 + ' % Reichweite beim Einsammeln' },
  { id: 'zunge', b: 2, max: 3, n: 'Lange Zunge', d: r => '+' + r * 15 + ' % Reichweite, +' + r * 30 + ' % Schaden' },
  { id: 'satt', b: 2, max: 3, n: 'Feinschmecker', d: r => 'Essen wirkt ' + r * 15 + ' % stärker' },
];
const PERK_BRANCH = [['Schnabel', '#ffb04a'], ['Flügel', '#8fd0ff'], ['Wald', '#9ee07a']];
const PERK_BY = {}; PERKS.forEach(p => { PERK_BY[p.id] = p; });
const RANKS = [[1, 'Nestling'], [3, 'Ästling'], [6, 'Jungspecht'], [10, 'Trommler'], [15, 'Waldläufer'], [20, 'Höhlenmeister'], [28, 'Kronenhüter'], [38, 'Legende des Waldes']];

const Prog = {
  stats: null, hook: {}, open: false, tab: 0, flash: 0, combo: 0, comboT: 0, gainT: 0, gainN: 0, pool: [],
  // hook: { toast(txt,col), title(txt,sub,col), reward(id,n), level(lvl) }
  bind(stats, hook, pool) {
    this.stats = stats; this.hook = hook || {}; this.pool = pool || []; this.open = false; this.combo = 0; this.comboT = 0; this.gainT = 0;
    if (!stats.prog || typeof stats.prog !== 'object') stats.prog = { xp: 0, lvl: 1, pts: 0, p: {}, done: 0 };
    const s = stats.prog; s.p = s.p || {}; s.lvl = s.lvl || 1; s.found = s.found || {};
    s.b = (s.b || []).filter(b => this.pool.some(q => q.k === b.k && q.id === b.id));
    this.fill();
  },
  get S() { return this.stats && this.stats.prog; },
  r(id) { const s = this.stats && this.stats.prog; return s ? (s.p[id] || 0) : 0; },
  need(l) { return Math.round(45 + (l - 1) * 28 + (l - 1) * (l - 1) * 3.2); },
  rank() { let n = RANKS[0][1]; for (const [l, t] of RANKS) if (this.S && this.S.lvl >= l) n = t; return n; },
  gain(n) {
    const s = this.S; if (!s || !(n > 0)) return;
    n = Math.max(1, Math.round(n)); s.xp += n;
    if (this.gainT <= 0) this.gainN = 0;
    this.gainN += n; this.gainT = 110;
    let up = false;
    while (s.xp >= this.need(s.lvl)) { s.xp -= this.need(s.lvl); s.lvl++; s.pts++; up = true; }
    if (up) {
      this.flash = 90; Snd.play('level');
      if (this.hook.title) this.hook.title('Stufe ' + s.lvl, this.rank() + ' · K öffnet deine Talente (' + s.pts + (s.pts === 1 ? ' Punkt' : ' Punkte') + ')', '#ffe27a');
      if (this.hook.level) this.hook.level(s.lvl);
    }
  },
  // Serie: schnell hintereinander besiegte Gegner geben mehr Erfahrung
  kill(xp) { this.combo++; this.comboT = 300; this.gain(xp * (1 + Math.min(1, (this.combo - 1) * 0.1))); },
  tick() { if (this.comboT > 0 && --this.comboT === 0) this.combo = 0; if (this.gainT > 0) this.gainT--; if (this.flash > 0) this.flash--; },
  // Entdeckung (Gebiet, Bauwerk): einmalig Erfahrung
  discover(key, name, xp) {
    const s = this.S; if (!s || s.found[key]) return false;
    s.found[key] = 1; this.gain(xp || 30);
    if (this.hook.title) this.hook.title(name, 'Neu entdeckt · +' + (xp || 30) + ' Erfahrung', '#c9f0a0');
    Snd.play('discover'); return true;
  },

  // ---------- Wirkung der Talente ----------
  dmg() { return 1 + this.r('spitz') * 0.08; },
  rate(n) { return Math.max(3, Math.round(n / (1 + this.r('flink') * 0.07))); },
  crit() { return 0.1 + this.r('auge') * 0.04; },
  taken() { return 1 - this.r('haut') * 0.05; },
  sta(base) { return base + this.r('lunge') * 12; },
  speed() { return 1 + this.r('tempo') * 0.04; },
  glide() { return 1 - this.r('thermik') * 0.1; },
  dashCost() { return 24 * (1 - this.r('rolle') * 0.18); },
  jump() { return 1 + this.r('feder') * 0.05; },
  fall() { return 1 - this.r('feder') * 0.25; },
  drumDmg() { return 1 + this.r('donner') * 0.25; },
  drumCd(n) { return Math.round(n * (1 - this.r('donner') * 0.15)); },
  dive() { return 1 + this.r('wucht') * 0.35; },
  pickup() { return 1 + this.r('magnet') * 0.3; },
  tongue() { return 1 + this.r('zunge') * 0.15; },
  tongueDmg() { return 1 + this.r('zunge') * 0.3; },
  food() { return 1 + this.r('satt') * 0.15; },
  regen() { return this.r('natur') * 0.4; },
  dbl(ore) { return Math.random() < (ore ? this.r('erz') * 0.15 : this.r('glueck') * 0.06); },

  // ---------- Aufträge: immer drei offen, danach kommen neue ----------
  fill() {
    const s = this.S; if (!s || !this.pool.length) return;
    s.b = s.b || [];
    for (let g = 0; s.b.length < 3 && g < 60; g++) {
      const q = this.pool[Math.floor(Math.random() * this.pool.length)];
      if ((q.lvl || 1) > s.lvl || s.b.some(b => b.k === q.k && b.id === q.id)) continue;
      const f = 1 + Math.min(1.5, s.lvl * 0.06), n = Math.max(1, Math.round(q.n * (q.fix ? 1 : f)));
      s.b.push({ k: q.k, id: q.id, n, c: 0, xp: Math.round(q.xp * (q.fix ? 1 : f)), am: q.am || 1 });
    }
  },
  btext(b) { const q = this.pool.find(p => p.k === b.k && p.id === b.id); return q ? q.t.replace('%n', b.n) : '?'; },
  event(k, id, n) {
    const s = this.S; if (!s || !s.b) return;
    let done = false;
    for (const b of s.b) {
      if (b.k !== k || (b.id != null && b.id !== id)) continue;
      b.c = Math.min(b.n, b.c + (n || 1));
      if (b.c >= b.n) {
        done = b.ok = true; s.done = (s.done || 0) + 1;
        if (this.hook.toast) this.hook.toast('Auftrag erledigt: ' + this.btext(b) + ' (+' + b.xp + ' Erfahrung, ' + b.am + ' Bernstein)', '#9ee07a');
        if (this.hook.reward) this.hook.reward('bernstein', b.am);
        Snd.play('craft');
      }
    }
    if (done) { const xp = s.b.filter(b => b.ok).reduce((a, b) => a + b.xp, 0); s.b = s.b.filter(b => !b.ok); this.gain(xp); this.fill(); }
  },

  // ---------- Anzeige ----------
  // schmale Leiste über der Schnellleiste
  hud(x, y, w) {
    const s = this.S; if (!s) return;
    const f = clamp(s.xp / this.need(s.lvl), 0, 1);
    ctx.fillStyle = '#1e120c'; ctx.fillRect(x - 1, y - 1, w + 2, 4);
    ctx.fillStyle = '#2c2410'; ctx.fillRect(x, y, w, 2);
    ctx.fillStyle = this.flash > 0 && (this.flash >> 3) % 2 ? '#ffffff' : '#c8e04a'; ctx.fillRect(x, y, Math.round(w * f), 2);
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(x, y, Math.round(w * f), 1);
    text(s.lvl, x - 5, y - 3, '#d8f06a', 1, 2, '#000');
    if (s.pts > 0) text('[K] +' + s.pts, x + w + 5, y - 3, (this.flash >> 3) % 2 ? '#fff' : '#ffe27a', 1, 0, '#000');
    if (this.combo > 1) { ctx.globalAlpha = Math.min(1, this.comboT / 60); text(this.combo + 'er-Serie', x + w, y - 13, this.combo >= 8 ? '#ff7a4a' : this.combo >= 4 ? '#ffb04a' : '#ffe27a', 1, 2, '#000'); ctx.globalAlpha = 1; }
    if (this.gainT > 0) { ctx.globalAlpha = Math.min(1, this.gainT / 30); text('+' + this.gainN + ' EP', x, y - 13, '#d8f06a', 1, 0, '#000'); ctx.globalAlpha = 1; }
  },
  // Fenster mit Talenten und Aufträgen; gibt true zurück, wenn es geschlossen werden soll
  draw(ui, COL) {
    const s = this.S; if (!s) return true;
    ctx.fillStyle = 'rgba(10,6,4,0.55)'; ctx.fillRect(0, 0, VW, VH);
    const w = Math.min(VW - 12, 452), h = Math.min(VH - 24, 236), x = Math.round(VW / 2 - w / 2), y = Math.round(VH / 2 - h / 2) + 3;
    ui.panel(x, y, w, h, 'Stufe ' + s.lvl + ' · ' + this.rank());
    if (ui.btn(x + 8, y + 9, 66, 13, 'Talente')) this.tab = 0;
    if (ui.btn(x + 78, y + 9, 66, 13, 'Aufträge')) this.tab = 1;
    ctx.fillStyle = COL.gold; ctx.fillRect(x + 8 + this.tab * 70, y + 23, 66, 1);
    const bx = x + 156, bw = w - 156 - 76;
    ctx.fillStyle = '#1e120c'; ctx.fillRect(bx, y + 12, bw, 7);
    ctx.fillStyle = '#c8e04a'; ctx.fillRect(bx + 1, y + 13, Math.round((bw - 2) * clamp(s.xp / this.need(s.lvl), 0, 1)), 5);
    text(s.xp + ' / ' + this.need(s.lvl), bx + bw / 2, y + 12, '#fff', 1, 1, '#000');
    text(s.pts + (s.pts === 1 ? ' Punkt' : ' Punkte'), x + w - 10, y + 12, s.pts ? '#ffe27a' : COL.dim, 1, 2);
    if (this.tab === 0) this.drawPerks(ui, COL, x, y + 30, w, h - 52); else this.drawBounties(ui, COL, x, y + 30, w, h - 52);
    return ui.btn(x + w / 2 - 40, y + h - 18, 80, 13, 'Schließen');
  },
  drawPerks(ui, COL, x, y, w, h) {
    const s = this.S, cw = Math.floor((w - 16) / 3), rh = Math.min(27, Math.floor((h - 34) / 6));
    let tip = null;
    PERK_BRANCH.forEach(([n, col], b) => {
      const cx = x + 8 + b * cw;
      ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(cx, y, cw - 4, 12 + rh * 6);
      text(n, cx + (cw - 4) / 2, y + 2, col, 1, 1);
      PERKS.filter(p => p.b === b).forEach((p, i) => {
        const py = y + 12 + i * rh, r = this.r(p.id), full = r >= p.max, hov = ui.inRect(cx + 2, py, cw - 8, rh - 2), can = s.pts > 0 && !full;
        ctx.fillStyle = hov ? (can ? '#6a4626' : '#3e2a1c') : r ? '#4a3220' : '#2e1e14'; ctx.fillRect(cx + 2, py, cw - 8, rh - 2);
        ctx.fillStyle = r ? col : '#4a3a2c'; ctx.fillRect(cx + 2, py, 2, rh - 2);
        text(p.n, cx + 7, py + 3, full ? COL.gold : r || can ? COL.ink : '#8a7a68', 1, 0);
        for (let k = 0; k < p.max; k++) { ctx.fillStyle = k < r ? col : '#1a100a'; ctx.fillRect(cx + 7 + k * 7, py + rh - 8, 5, 3); }
        if (hov) { tip = p; if (mouse.lp) { if (can) { s.p[p.id] = r + 1; s.pts--; Snd.play('perk'); if (this.hook.level) this.hook.level(s.lvl); } else Snd.play('fail'); } }
      });
    });
    const ty = y + 16 + rh * 6;
    if (tip) {
      const r = this.r(tip.id);
      text(r ? 'Jetzt: ' + tip.d(r) : tip.n, x + 12, ty, COL.ink, 1, 0);
      text(r >= tip.max ? 'Voll ausgebaut' : 'Nächster Rang: ' + tip.d(r + 1), x + 12, ty + 10, r >= tip.max ? COL.gold : COL.green, 1, 0);
    } else text('Jede Stufe bringt einen Punkt. Klicke auf ein Talent, um es zu lernen.', x + w / 2, ty + 4, COL.dim, 1, 1);
  },
  drawBounties(ui, COL, x, y, w, h) {
    const s = this.S;
    (s.b || []).forEach((b, i) => {
      const by = y + 4 + i * 34;
      ctx.fillStyle = '#2e1e14'; ctx.fillRect(x + 10, by, w - 20, 30);
      ctx.fillStyle = '#c8e04a'; ctx.fillRect(x + 10, by, 2, 30);
      text(this.btext(b), x + 18, by + 4, COL.ink, 1, 0);
      text('+' + b.xp + ' EP · ' + b.am + ' Bernstein', x + w - 18, by + 4, COL.gold, 1, 2);
      ctx.fillStyle = '#1a100a'; ctx.fillRect(x + 18, by + 17, w - 96, 6);
      ctx.fillStyle = '#9ee07a'; ctx.fillRect(x + 19, by + 18, Math.round((w - 98) * b.c / b.n), 4);
      text(b.c + ' / ' + b.n, x + w - 18, by + 17, COL.dim, 1, 2);
    });
    text('Erledigte Aufträge: ' + (s.done || 0), x + 12, y + 110, COL.ink, 1, 0);
    text('Entdeckungen: ' + Object.keys(s.found).length, x + 12, y + 121, COL.ink, 1, 0);
    text('Ist ein Auftrag fertig, kommt sofort ein neuer. Mit deiner Stufe werden sie größer.', x + w / 2, y + h - 10, COL.dim, 1, 1);
  },
};
