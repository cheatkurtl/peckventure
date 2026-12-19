'use strict';
// ============================================================
//  PECKVENTURE – Kuno, der Kleiber-Händler
// ============================================================

const TRADES = [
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

const KUNO_LINES = [
  'Bernstein gegen Fackeln - fairer geht es nicht!',
  'Ich laufe kopfüber den Stamm hinab. Du nicht, was?',
  'Nachts schlafe ich in meiner Höhle. Solltest du auch.',
  'Die Käferkönigin? Die mag keinen Borkenköder... oder doch?',
  'Chitin, Stacheln, Harz - ich nehme alles!',
  'Tief unten soll ein Wurm so groß wie ein Baum hausen.',
  'Ein Kleiber verklebt sein Nest mit Lehm. Klug, oder?',
  'Herzwurzeln sind selten. Eine pro Tag, mehr gibt es nicht.',
];

const NPC = {
  k: null, spr: null, shop: false, layout: null,
  build() {
    const pal = { K: '#141018', B: '#5d7ea8', b: '#45618a', W: '#f2efe6', O: '#d98a3a', o: '#b56a28', E: '#000000', Y: '#3a3a3a', L: '#6b5a4a' };
    const a = [
      '.....BBBBB......',
      '....BBBBBBB.....',
      '...KKKKBBBBB....',
      'YYYWKEKKBBBBB...',
      '...WWWWWbBBBB...',
      '....WWOOObBBBB..',
      '.....OOOOObbBBB.',
      '.....OOOOOObbBBK',
      '......OOOOooKK..',
      '.......L..L.....',
    ];
    const b = a.slice(); b[9] = '......L....L....';
    const s0 = spriteFromMap(a, pal), s1 = spriteFromMap(b, pal);
    this.spr = [[flipCanvas(s0), s0], [flipCanvas(s1), s1]];
  },
  groundY(tx) {
    for (let y = Math.max(0, World.surfaceAt(tx) - 30); y < WH; y++) if (T[World.get(tx, y)].solid || World.get(tx, y) === PLATFORM) return y;
    return World.surfaceAt(tx);
  },
  init() {
    if (!this.spr) this.build();
    const hx = World.spawnX + 7;
    this.k = { home: hx, x: hx * TS, y: this.groundY(hx) * TS - 10, face: -1, t: 0, walk: 0, say: '', sayT: 0, anim: 0 };
    this.shop = false;
  },
  near(P) {
    const k = this.k;
    return k && Math.abs(P.x + P.w / 2 - (k.x + 8)) < 30 && Math.abs(P.y + P.h - (k.y + 10)) < 24;
  },
  update(P) {
    const k = this.k; if (!k) return;
    k.t++;
    if (this.shop) { k.walk = 0; k.face = P.x + P.w / 2 < k.x + 8 ? 1 : -1; }
    else if (k.walk) {
      const nx = k.x + k.walk * 0.35, tx = Math.floor((nx + 8) / TS);
      const gy = this.groundY(tx), cy = Math.floor((k.y + 10) / TS);
      if (Math.abs(gy - cy) > 1 || Math.abs(tx - k.home) > 7) { k.walk = -k.walk; k.face = k.walk > 0 ? -1 : 1; }
      else { k.x = nx; k.y += ((gy * TS - 10) - k.y) * 0.5; k.anim++; }
      if (Math.random() < 0.01) k.walk = 0;
    } else if (Math.random() < 0.006) { k.walk = Math.random() < 0.5 ? -1 : 1; k.face = k.walk > 0 ? -1 : 1; }
    // Boden kann weggepickt worden sein
    const gy = this.groundY(Math.floor((k.x + 8) / TS));
    if (Math.abs(gy * TS - 10 - k.y) > 0.5 && !k.walk) k.y += (gy * TS - 10 - k.y) * 0.3;
    if (k.sayT > 0) k.sayT--;
    const n = this.near(P);
    if (n && !k.sayT && Math.random() < 0.004) { k.say = pick(KUNO_LINES); k.sayT = 240; }
    // Öffnen: E oder Rechtsklick auf Kuno
    if (!this.shop && n && !P.dead && !UI.inv) {
      const mx = mouse.x + Game.camX, my = mouse.y + Game.camY;
      const onKuno = mx > k.x - 2 && mx < k.x + 18 && my > k.y - 4 && my < k.y + 12;
      if (kp.KeyE || (mouse.rp && onKuno)) {
        this.shop = true; mouse.rp = false; kp.KeyE = false; Snd.play('bird');
        k.say = Game.stats.traded ? 'Wieder da? Schau, was ich habe!' : 'Ein Specht! Lass uns handeln.'; k.sayT = 180;
      }
    } else if (this.shop && (!n || kp.KeyE || P.dead)) { this.shop = false; kp.KeyE = false; }
  },
  draw(cx, cy, P) {
    const k = this.k; if (!k) return;
    const fr = k.walk ? ((k.anim >> 3) & 1) : 0;
    const hop = k.walk && fr ? -1 : 0;
    const x = Math.round(k.x - cx), y = Math.round(k.y - cy + hop);
    if (x < -40 || x > VW + 40 || y < -40 || y > VH + 40) return;
    ctx.drawImage(this.spr[fr][k.face > 0 ? 1 : 0], x, y);
    // kleine Tasche
    ctx.fillStyle = '#8a5a33'; ctx.fillRect(x + (k.face > 0 ? 10 : 3), y + 6, 3, 3);
    ctx.fillStyle = '#d9b56a'; ctx.fillRect(x + (k.face > 0 ? 11 : 4), y + 7, 1, 1);
    if (k.sayT > 0) {
      const lines = wrapText(k.say, 120);
      const w = Math.max(...lines.map(l => textW(l))) + 8, h = lines.length * 8 + 4;
      const bx = Math.round(clamp(x + 8 - w / 2, 2, VW - w - 2)), by = y - h - 6;
      ctx.globalAlpha = Math.min(1, k.sayT / 20);
      ctx.fillStyle = '#1e120c'; ctx.fillRect(bx - 1, by - 1, w + 2, h + 2);
      ctx.fillStyle = '#f3e3c3'; ctx.fillRect(bx, by, w, h);
      ctx.fillRect(x + 7, by + h, 3, 2); ctx.fillRect(x + 8, by + h + 2, 1, 1);
      lines.forEach((l, i) => text(l, bx + 4, by + 3 + i * 8, '#3a2618', 1, 0, false));
      ctx.globalAlpha = 1;
    } else if (this.near(P) && !this.shop) {
      text('[E] Handeln', x + 8, y - 10 + Math.round(Math.sin(k.t * 0.08)), COL.gold, 1, 1, '#000');
    } else {
      text('Kuno', x + 8, y - 8, 'rgba(243,227,195,0.7)', 1, 1, '#000');
    }
  },
  can(P, tr) {
    for (const id in tr.g) if (countItem(P.inv, id) < tr.g[id]) return false;
    if (tr.daily && Game.stats.kunoHeart === Game.day) return false;
    return true;
  },
  trade(P, tr) {
    if (!this.can(P, tr)) { Snd.play('fail'); return; }
    if (!canAdd(P.inv, tr.o)) { toast('Kein Platz im Rucksack!', '#ffb070'); return; }
    for (const id in tr.g) removeItem(P.inv, id, tr.g[id]);
    const left = addItem(P.inv, tr.o, tr.n);
    if (left) spawnDrop(tr.o, left, P.x, P.y);
    if (tr.daily) Game.stats.kunoHeart = Game.day;
    Ach.stat('traded'); Snd.play('pickup');
    floatText(P.x + P.w / 2, P.y - 4, '+' + tr.n + ' ' + IT[tr.o].n, COL.gold);
    const k = this.k; k.say = pick(['Gerne!', 'Ein gutes Geschäft.', 'Danke, Specht!', 'Beehre mich bald wieder.']); k.sayT = 90;
  },
  drawShop(P) {
    const rh = 19, w = 262, h = TRADES.length * rh + 30;
    const x = Math.round(VW / 2 - w / 2), y = Math.max(16, Math.round(VH / 2 - h / 2));
    this.layout = [x - 4, y - 8, w + 8, h + 12];
    UI.panel(x, y, w, h, 'Kunos Laden');
    text('Bernstein: ' + countItem(P.inv, 'bernstein'), x + 8, y + 8, COL.gold, 1, 0, '#000');
    text('[E] Schließen', x + w - 8, y + 8, COL.dim, 1, 2, false);
    TRADES.forEach((tr, i) => {
      const ry = y + 20 + i * rh;
      const ok = this.can(P, tr);
      ctx.fillStyle = i % 2 ? 'rgba(0,0,0,0.12)' : 'rgba(255,220,160,0.04)'; ctx.fillRect(x + 5, ry - 1, w - 10, rh - 1);
      let gx = x + 8;
      for (const id in tr.g) {
        const have = countItem(P.inv, id) >= tr.g[id];
        ctx.drawImage(UI.icon(id), gx, ry + 4);
        text(tr.g[id] + ' ' + IT[id].n, gx + 11, ry + 5, have ? COL.ink : '#c98a7a', 1, 0, false);
        gx += 11 + textW(tr.g[id] + ' ' + IT[id].n) + 4;
      }
      text('>', x + 120, ry + 5, COL.dim, 1, 1, false);
      ctx.drawImage(UI.icon(tr.o), x + 128, ry + 4);
      const lbl = (tr.n > 1 ? tr.n + ' ' : '') + IT[tr.o].n;
      text(lbl, x + 139, ry + 5, COL.ink, 1, 0, false);
      if (UI.inRect(x + 124, ry, 80, rh)) UI.tip = { item: tr.o };
      const done = tr.daily && Game.stats.kunoHeart === Game.day;
      if (UI.btn(x + w - 46, ry + 1, 38, 14, done ? 'Morgen' : 'Tausch', { disabled: !ok })) this.trade(P, tr);
    });
  },
};
