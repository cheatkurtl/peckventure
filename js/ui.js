'use strict';
// ============================================================
//  PECKVENTURE – Oberfläche: HUD, Rucksack, Werkbank, Menüs
// ============================================================

const COL = {
  wood0: '#1e120c', wood1: '#3a2618', wood2: '#5a3820', wood3: '#8a5a33', wood4: '#b07a45',
  ink: '#f3e3c3', dim: '#a8937a', gold: '#ffd76a', red: '#ff6a5a', green: '#9ee07a', slot: '#24170f',
};

const UI = {
  inv: false, map: false, held: null, scroll: 0, hoverKey: '', iconCache: {}, tip: null, mapZoom: 0,
  selNameT: 0, lastSel: -1, layout: null,

  icon(id) {
    let c = this.iconCache[id];
    if (c) return c;
    if (ICON_MAPS[id]) c = spriteFromMap(ICON_MAPS[id], PAL);
    else if (id.startsWith('upg_')) {
      const [, kind, t] = id.split('_'), U = UPG[kind][+t];
      const map = kind === 'beak' ? ICON_MAPS.beak : kind === 'armor' ? ICON_MAPS.feather : ICON_MAPS.wing;
      c = spriteFromMap(map, Object.assign({}, PAL, { X: U.col, W: mixHex(U.col, '#ffffff', 0.5) }));
    } else if (IT[id] && IT[id].tile != null) {
      const [cc, g] = mkCanvas(8, 8); g.drawImage(World.atlas, IT[id].tile * TS, 0, TS, TS, 0, 0, 8, 8); c = cc;
    } else { const [cc, g] = mkCanvas(8, 8); g.fillStyle = '#f0f'; g.fillRect(2, 2, 4, 4); c = cc; }
    this.iconCache[id] = c;
    return c;
  },

  // ---------- Grundformen ----------
  panel(x, y, w, h, title) {
    x = Math.round(x); y = Math.round(y);
    ctx.fillStyle = COL.wood0; ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
    ctx.fillStyle = COL.wood3; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = COL.wood4; ctx.fillRect(x, y, w, 1); ctx.fillRect(x, y, 1, h);
    ctx.fillStyle = COL.wood2; ctx.fillRect(x, y + h - 1, w, 1); ctx.fillRect(x + w - 1, y, 1, h);
    ctx.fillStyle = COL.wood1; ctx.fillRect(x + 3, y + 3, w - 6, h - 6);
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x + 3, y + 3, w - 6, 1);
    // Holzmaserung
    ctx.fillStyle = 'rgba(255,220,160,0.035)';
    for (let i = y + 8; i < y + h - 4; i += 6) ctx.fillRect(x + 4, i, w - 8, 1);
    // Nägel
    ctx.fillStyle = '#d9b56a';
    for (const [nx, ny] of [[x + 1, y + 1], [x + w - 2, y + 1], [x + 1, y + h - 2], [x + w - 2, y + h - 2]]) ctx.fillRect(nx, ny, 1, 1);
    if (title) {
      const tw = textW(title) + 12;
      const tx = Math.round(x + w / 2 - tw / 2);
      ctx.fillStyle = COL.wood0; ctx.fillRect(tx - 1, y - 6, tw + 2, 12);
      ctx.fillStyle = COL.wood2; ctx.fillRect(tx, y - 5, tw, 10);
      ctx.fillStyle = COL.wood3; ctx.fillRect(tx, y - 5, tw, 1);
      text(title, x + w / 2, y - 3, COL.gold, 1, 1);
    }
  },
  slot(x, y, sz, sel, hov) {
    ctx.fillStyle = sel ? COL.gold : COL.wood0; ctx.fillRect(x - 1, y - 1, sz + 2, sz + 2);
    ctx.fillStyle = sel ? '#8a6420' : COL.wood2; ctx.fillRect(x, y, sz, sz);
    ctx.fillStyle = hov ? '#3a2a1c' : COL.slot; ctx.fillRect(x + 1, y + 1, sz - 2, sz - 2);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x + 1, y + 1, sz - 2, 1);
  },
  item(s, x, y, sz) {
    if (!s) return;
    const ic = this.icon(s.id), k = sz >= 18 ? 2 : 1;
    ctx.drawImage(ic, Math.round(x + sz / 2 - 4 * k), Math.round(y + sz / 2 - 4 * k), 8 * k, 8 * k);
    if (s.n > 1) text(s.n, x + sz - 1, y + sz - 7, '#ffffff', 1, 2, '#000');
  },
  inRect(x, y, w, h) { return mouse.x >= x && mouse.x < x + w && mouse.y >= y && mouse.y < y + h; },
  btn(x, y, w, h, label, o) {
    o = o || {};
    x = Math.round(x); y = Math.round(y);
    const hov = !o.disabled && this.inRect(x, y, w, h);
    const key = label + x + y;
    if (hov && this.hoverKey !== key) { this.hoverKey = key; Snd.play('uiHover'); }
    const dy = hov && mouse.l ? 1 : 0;
    ctx.fillStyle = COL.wood0; ctx.fillRect(x - 1, y - 1 + dy, w + 2, h + 2);
    ctx.fillStyle = o.disabled ? '#4a3a2c' : hov ? '#a8703c' : COL.wood3; ctx.fillRect(x, y + dy, w, h);
    ctx.fillStyle = hov ? '#d8a060' : COL.wood4; ctx.fillRect(x, y + dy, w, 1);
    ctx.fillStyle = COL.wood2; ctx.fillRect(x, y + h - 1 + dy, w, 1);
    ctx.fillStyle = 'rgba(255,220,160,0.08)'; ctx.fillRect(x + 2, y + 3 + dy, w - 4, 1);
    text(label, x + w / 2, y + Math.round(h / 2) - 3 + dy, o.disabled ? '#7a6a58' : hov ? '#fff4d6' : COL.ink, 1, 1);
    if (hov && mouse.lp) { Snd.play('ui'); return true; }
    return false;
  },
  sign(x, y, w, h, label, sway, sub) {
    x = Math.round(x); y = Math.round(y);
    const hov = this.inRect(x, y, w, h);
    const key = 'sign' + label;
    if (hov && this.hoverKey !== key) { this.hoverKey = key; Snd.play('uiHover'); }
    const off = hov ? Math.round(Math.sin(sway) * 1.5) : 0;
    // Seile
    ctx.fillStyle = '#c9a26a';
    for (let yy = y - 10; yy < y; yy++) { ctx.fillRect(x + 10 + ((yy >> 1) & 1), yy, 1, 1); ctx.fillRect(x + w - 11 + ((yy >> 1) & 1), yy, 1, 1); }
    const X = x + off;
    ctx.fillStyle = COL.wood0; ctx.fillRect(X - 1, y - 1, w + 2, h + 2);
    ctx.fillStyle = hov ? '#b07a45' : '#8a5a33'; ctx.fillRect(X, y, w, h);
    ctx.fillStyle = hov ? '#d8a060' : '#a8703c'; ctx.fillRect(X, y, w, 2);
    ctx.fillStyle = '#5a3820'; ctx.fillRect(X, y + h - 2, w, 2);
    ctx.fillStyle = 'rgba(60,30,10,0.35)'; ctx.fillRect(X + 4, y + 5, w - 8, 1); ctx.fillRect(X + 8, y + h - 5, w - 20, 1);
    ctx.fillStyle = '#3a2618'; ctx.fillRect(X + 10, y + 2, 1, 1); ctx.fillRect(X + w - 11, y + 2, 1, 1);
    text(label, X + w / 2, y + Math.round(h / 2) - 4 - (sub ? 3 : 0), hov ? '#fff4d6' : '#2a160c', 1, 1, hov ? '#3a1e0c' : 'rgba(255,220,170,0.35)');
    if (sub) text(sub, X + w / 2, y + h / 2 + 2, hov ? '#ffe9b0' : '#4a2a14', 1, 1, false);
    if (hov && mouse.lp) { Snd.play('ui'); return true; }
    return false;
  },
  slider(x, y, w, val, id) {
    const hov = this.inRect(x - 2, y - 4, w + 4, 10);
    if (hov && mouse.lp) this.drag = id;
    if (!mouse.l) this.drag = null;
    if (this.drag === id) val = clamp((mouse.x - x) / w, 0, 1);
    ctx.fillStyle = COL.wood0; ctx.fillRect(x - 1, y - 1, w + 2, 4);
    ctx.fillStyle = '#2a1a10'; ctx.fillRect(x, y, w, 2);
    ctx.fillStyle = COL.gold; ctx.fillRect(x, y, Math.round(w * val), 2);
    const kx = Math.round(x + w * val);
    ctx.fillStyle = COL.wood0; ctx.fillRect(kx - 3, y - 4, 7, 10);
    ctx.fillStyle = hov || this.drag === id ? '#d8a060' : COL.wood4; ctx.fillRect(kx - 2, y - 3, 5, 8);
    return val;
  },

  mouseBlocked() {
    if (Main.paused || Main.state !== 'game') return true;
    if (this.map || Prog.open) return true;
    if (NPC.shop && NPC.layout && this.inRect(...NPC.layout)) return true;
    const L = this.layout;
    if (this.inv && L) {
      if (this.inRect(L.ix - 4, L.iy - 8, L.iw + 8, L.ih + 12) || this.inRect(L.cx - 4, L.cy - 8, L.cw + 8, L.ch + 12) || this.inRect(L.ex - 4, L.ey - 8, L.ew + 8, L.eh + 12)) return true;
      if (this.held) return true;
    }
    if (this.hotbarRect && this.inRect(...this.hotbarRect)) return true;
    return false;
  },

  // ============================================================
  //  HUD
  // ============================================================
  heart: null, heartE: null,
  initHUD() {
    const h = ['.KK.KK.', 'KRRKRRK', 'KRWRRRK', 'KRRRRRK', '.KRRRK.', '..KRK..', '...K...'];
    this.heart = spriteFromMap(h, { K: '#1a0808', R: '#e0303a', W: '#ffb0b8' });
    this.heartE = spriteFromMap(h, { K: '#1a0808', R: '#3a1418', W: '#4a1c20' });
  },
  drawHUD(P) {
    // Leben
    const hearts = Math.ceil(P.maxhp / 20);
    for (let i = 0; i < hearts; i++) {
      const x = 6 + (i % 10) * 8, y = 6 + Math.floor(i / 10) * 8;
      ctx.drawImage(this.heartE, x, y);
      const fillHp = clamp(P.hp - i * 20, 0, 20);
      if (fillHp > 0) {
        const pulse = P.hp < P.maxhp * 0.25 && (Game.frame >> 4) % 2 ? 1 : 0;
        const w = Math.ceil(7 * fillHp / 20);
        ctx.drawImage(this.heart, 0, 0, w, 7, x, y - pulse, w, 7);
      }
    }
    const hy = 6 + Math.ceil(hearts / 10) * 8 + 1;
    text(Math.ceil(P.hp) + '/' + P.maxhp, 6 + Math.min(10, hearts) * 8 + 3, 6, COL.ink, 1, 0);
    // Ausdauer
    const wing = WINGS[P.wings];
    const bw = 60;
    ctx.fillStyle = COL.wood0; ctx.fillRect(15, hy, bw + 2, 6);
    ctx.fillStyle = '#2a1a10'; ctx.fillRect(16, hy + 1, bw, 4);
    const f = Math.min(1, P.sta / Prog.sta(wing.sta));
    ctx.fillStyle = f < 0.25 ? '#e8702a' : f < 0.5 ? '#e8c84a' : '#9ee07a';
    ctx.fillRect(16, hy + 1, Math.round(bw * f), 4);
    ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(16, hy + 1, Math.round(bw * f), 1);
    for (let i = 1; i < 5; i++) { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(16 + Math.round(bw * i / 5), hy + 1, 1, 4); }
    ctx.drawImage(this.icon('upg_wings_' + P.wings), 5, hy - 1);
    // Fähigkeiten
    const ab = (x, key, cd, max, label) => {
      ctx.fillStyle = COL.wood0; ctx.fillRect(x - 1, hy + 9, 14, 14);
      ctx.fillStyle = cd > 0 ? '#3a2a1c' : COL.wood3; ctx.fillRect(x, hy + 10, 12, 12);
      if (cd > 0) { ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(x, hy + 10, 12, Math.round(12 * cd / max)); }
      text(key, x + 6, hy + 13, cd > 0 ? '#7a6a58' : COL.ink, 1, 1);
      text(label, x + 15, hy + 13, cd > 0 ? '#7a6a58' : COL.dim, 1, 0);
    };
    ab(5, 'Q', P.tongueCd, 32, 'Zunge');
    ab(56, 'F', P.drumCd, 300, 'Trommeln');
    ab(127, 'R', P.dashCd || 0, 34, 'Rolle');
    ab(177, 'C', 0, 1, 'Sturz');
    if (P.air < 600) { ctx.fillStyle = COL.wood0; ctx.fillRect(15, hy + 6, bw + 2, 3); ctx.fillStyle = '#6ac8ff'; ctx.fillRect(16, hy + 6, Math.round(bw * Math.max(0, P.air) / 600), 2); }
    if (!this.inv) Quests.draw(8, hy + 30);

    // Schnellleiste
    const sz = 20, gap = 2, n = 10, tw = n * (sz + gap) - gap;
    const x0 = Math.round(VW / 2 - tw / 2), y0 = VH - sz - 5;
    this.hotbarRect = [x0 - 2, y0 - 2, tw + 4, sz + 4];
    for (let i = 0; i < n; i++) {
      const x = x0 + i * (sz + gap), hov = !this.inv && this.inRect(x, y0, sz, sz);
      this.slot(x, y0, sz, i === P.sel, hov);
      this.item(P.inv[i], x, y0, sz);
      text((i + 1) % 10, x + 2, y0 + 2, i === P.sel ? COL.gold : '#7a6a58', 1, 0, false);
      if (hov && mouse.lp && !this.inv) P.sel = i;
    }
    if (P.sel !== this.lastSel) { this.lastSel = P.sel; this.selNameT = 120; }
    if (this.selNameT > 0 && P.inv[P.sel] && !this.inv) {
      this.selNameT--;
      ctx.globalAlpha = Math.min(1, this.selNameT / 30);
      text(IT[P.inv[P.sel].id].n, VW / 2, y0 - 21, COL.gold, 1, 1);
      ctx.globalAlpha = 1;
    }

    Prog.hud(x0, y0 - 8, tw);
    if (Wild.trial) { const q = Wild.trial; text('Prüfung · ' + (q.t > 0 ? (q.wave >= 3 ? 'geschafft!' : 'Welle ' + (q.wave + 1) + ' beginnt') : 'Welle ' + q.wave + ' von 3 · noch ' + (q.left || 0)), VW / 2, 14, '#ffb04a', 1, 1, '#000'); }
    // Minikarte + Uhr
    const mw = 112, mh = 70, mx = VW - mw - 6, my = 6;
    ctx.fillStyle = COL.wood0; ctx.fillRect(mx - 3, my - 3, mw + 6, mh + 6);
    ctx.fillStyle = COL.wood3; ctx.fillRect(mx - 2, my - 2, mw + 4, mh + 4);
    ctx.fillStyle = '#120c08'; ctx.fillRect(mx, my, mw, mh);
    const ptx = (P.x + P.w / 2) / TS, pty = (P.y + P.h / 2) / TS;
    const sx = clamp(Math.round(ptx - mw / 2), 0, WW - mw), sy = clamp(Math.round(pty - mh / 2), 0, WH - mh);
    // eigene kleine Leinwand: nur neu füllen, wenn sich Ausschnitt oder Karte geändert haben
    if (!this.mini) { this.mini = document.createElement('canvas'); this.mini.width = mw; this.mini.height = mh; this.miniG = this.mini.getContext('2d'); this.miniImg = this.miniG.createImageData(mw, mh); }
    if (this.miniSX !== sx || this.miniSY !== sy || this.miniVer !== World.mapVer || Game.frame - this.miniT > 30) {
      this.miniSX = sx; this.miniSY = sy; this.miniVer = World.mapVer; this.miniT = Game.frame;
      const src = World.mapImg.data, dst = this.miniImg.data;
      for (let y = 0; y < mh; y++) { const so = ((sy + y) * WW + sx) * 4; dst.set(src.subarray(so, so + mw * 4), y * mw * 4); }
      this.miniG.putImageData(this.miniImg, 0, 0);
    }
    ctx.drawImage(this.mini, mx, my);
    if ((Game.frame >> 4) % 2 || true) { ctx.fillStyle = '#ff3a3a'; ctx.fillRect(Math.round(mx + ptx - sx) - 1, Math.round(my + pty - sy) - 1, 3, 3); ctx.fillStyle = '#fff'; ctx.fillRect(Math.round(mx + ptx - sx), Math.round(my + pty - sy), 1, 1); }
    if (Game.boss) { const c = Bosses.center(Game.boss); const bx = c[0] / TS - sx, by = c[1] / TS - sy; if (bx >= 0 && by >= 0 && bx < mw && by < mh && (Game.frame >> 3) % 2) { ctx.fillStyle = '#ffb000'; ctx.fillRect(Math.round(mx + bx) - 2, Math.round(my + by) - 2, 4, 4); } }
    const t = Game.time, hh = Math.floor(t * 24), mm = Math.floor((t * 24 - hh) * 60 / 10) * 10;
    const night = Sky.isNight(t);
    const clock = 'Tag ' + Game.day + '  ' + String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
    ctx.fillStyle = night ? '#c8d0f0' : '#ffd76a';
    const ix = mx, iy = my + mh + 6;
    if (night) { ctx.fillRect(ix + 1, iy, 4, 6); ctx.fillRect(ix, iy + 1, 1, 4); ctx.fillStyle = '#120c08'; ctx.fillRect(ix + 3, iy, 2, 4); }
    else { ctx.fillRect(ix + 1, iy + 1, 5, 5); ctx.fillRect(ix + 3, iy - 1, 1, 9); ctx.fillRect(ix - 1, iy + 3, 9, 1); }
    text(clock, ix + 11, iy, COL.ink, 1, 0);
    const bName = BIOMES[World.biome[clamp(Math.floor(ptx), 0, WW - 1)]].n;
    const depth = Math.round(pty - World.surfaceAt(Math.floor(ptx)));
    const wz = World.wall(clamp(Math.floor(ptx), 0, WW - 1), clamp(Math.floor(pty), 0, WH - 1));
    text(depth > 6 ? wz === 5 ? 'Mooshöhlen · ' + depth + 'm' : wz === 6 ? 'Kristallgrotte · ' + depth + 'm' : (depth > 130 ? 'Tiefe Höhlen' : 'Unterwelt') + ' · ' + depth + 'm' : bName, mx + mw, iy + 10, COL.dim, 1, 2);

    // Bossleiste
    const b = Game.boss;
    if (b && b.state !== 'flee') {
      const w = Math.min(240, VW - 40), x = Math.round(VW / 2 - w / 2), y = y0 - 38;
      ctx.fillStyle = COL.wood0; ctx.fillRect(x - 2, y - 2, w + 4, 10);
      ctx.fillStyle = '#2a0e0c'; ctx.fillRect(x, y, w, 6);
      const f2 = clamp(b.hp / b.maxhp, 0, 1);
      ctx.fillStyle = b.phase2 ? '#ff4a2a' : '#d33a2c'; ctx.fillRect(x, y, Math.round(w * f2), 6);
      ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(x, y, Math.round(w * f2), 1);
      ctx.fillStyle = COL.wood0; ctx.fillRect(x + w / 2, y, 1, 6);
      text(BOSS_INFO[b.kind].name, VW / 2, y - 10, '#ffb08a', 1, 1);
    }

    // Meldungen
    let ty = Math.round(VH * 0.2);
    for (const m of Game.toasts) {
      ctx.globalAlpha = Math.min(1, m.t / 40);
      text(m.txt, VW / 2, ty, m.col, 1, 1);
      ty += 10;
    }
    ctx.globalAlpha = 1;

    // Titelkarte
    if (Game.title) {
      const tc = Game.title;
      const a = Math.min(1, tc.t / 40, (220 - tc.t) / 20);
      ctx.globalAlpha = clamp(a, 0, 1);
      const y = Math.round(VH * 0.3);
      ctx.fillStyle = 'rgba(10,5,3,0.55)'; ctx.fillRect(0, y - 8, VW, 34);
      text(tc.txt, VW / 2, y - 2, tc.col, 2, 1);
      text(tc.sub, VW / 2, y + 16, COL.ink, 1, 1);
      ctx.globalAlpha = 1;
    }

    // Ohnmacht
    if (P.dead) {
      ctx.fillStyle = 'rgba(40,6,4,0.55)'; ctx.fillRect(0, 0, VW, VH);
      text('Du bist vom Ast gefallen...', VW / 2, VH / 2 - 14, '#ff9a8a', 2, 1);
      text('Du wachst in ' + Math.ceil(P.respawnT / 60) + ' Sekunden wieder auf.', VW / 2, VH / 2 + 6, COL.ink, 1, 1);
    }
  },

  // ============================================================
  //  Rucksack, Werkbank, Ausrüstung
  // ============================================================
  recipesVisible(P) {
    return RECIPES.filter(r => !r.u || P[r.u] === r.t - 1);
  },
  canCraft(P, r) { for (const k in r.i) if (countItem(P.inv, k) < r.i[k]) return false; return true; },
  craft(P, r) {
    if (!this.canCraft(P, r)) { Snd.play('fail'); return; }
    if (r.o && !canAdd(P.inv, r.o) && !(this.held && this.held.id === r.o)) { toast('Kein Platz im Rucksack!', '#ffb070'); return; }
    for (const k in r.i) removeItem(P.inv, k, r.i[k]);
    if (r.u) {
      P[r.u] = r.t;
      const U = UPG[r.u][r.t];
      Snd.play('lvl'); toast('Neu: ' + U.n + '!', COL.gold);
      burst(P.x + P.w / 2, P.y + 6, U.col, 20, 2);
      if (r.u === 'armor') Game.spr = buildPecker(U.col);
      if (r.u === 'wings') P.sta = Prog.sta(U.sta);
    } else {
      Game.stats['craft_' + r.o] = 1; Prog.event('craft');
      const left = addItem(P.inv, r.o, r.n);
      if (left) spawnDrop(r.o, left, P.x, P.y);
      Snd.play('craft');
    }
  },
  recipeName(r) { return r.u ? UPG[r.u][r.t].n : IT[r.o].n; },
  recipeIcon(r) { return r.u ? 'upg_' + r.u + '_' + r.t : r.o; },

  drawInventory(P) {
    const sz = 18, gap = 2, cols = 10, rows = 4;
    const iw = cols * (sz + gap) - gap + 12, ih = rows * (sz + gap) - gap + 14;
    const cw = 150, eh = 62;
    const totalW = iw + 10 + cw;
    const ix = Math.round(VW / 2 - totalW / 2), iy = Math.max(30, Math.round(VH / 2 - (ih + eh + 18) / 2) - 10);
    const cx = ix + iw + 10, cy = iy;
    const ch = ih + 14 + eh;
    const ex = ix, ey = iy + ih + 14, ew = iw;
    this.layout = { ix, iy, iw, ih, cx, cy, cw, ch, ex, ey, ew, eh };
    this.tip = null;

    // Rucksack
    this.panel(ix, iy, iw, ih, 'Rucksack');
    const shift = keys.ShiftLeft || keys.ShiftRight;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const i = r * cols + c, x = ix + 6 + c * (sz + gap), y = iy + 8 + r * (sz + gap);
      const hov = this.inRect(x, y, sz, sz);
      this.slot(x, y, sz, i === P.sel, hov);
      if (r === 0) { ctx.fillStyle = 'rgba(255,215,106,0.07)'; ctx.fillRect(x + 1, y + 1, sz - 2, sz - 2); }
      this.item(P.inv[i], x, y, sz);
      if (hov) {
        if (P.inv[i]) this.tip = { item: P.inv[i].id };
        if (mouse.lp) this.clickSlot(P, i, shift);
        if (mouse.rp) this.rclickSlot(P, i);
      }
    }

    // Ausrüstung
    this.panel(ex, ey, ew, eh, 'Ausrüstung');
    const eq = [['beak', 'Schnabel', B => B.dmg + ' Schaden · Stufe ' + B.tier], ['armor', 'Gefieder', A => A.def + ' Verteidigung'], ['wings', 'Schwingen', W => W.sta + ' Ausdauer']];
    eq.forEach(([k, label, stat], i) => {
      const U = UPG[k][P[k]], y = ey + 8 + i * 15;
      ctx.drawImage(this.icon('upg_' + k + '_' + P[k]), ex + 8, y, 8, 8);
      text(U.n, ex + 20, y + 1, COL.ink, 1, 0);
      text(stat(U), ex + ew - 8, y + 1, COL.dim, 1, 2);
    });
    const done = Object.values(Game.bosses).reduce((a, b) => a + b, 0);
    text('Bosse ' + done + '/4', ex + 8, ey + eh - 11, COL.gold, 1, 0);
    ['queen', 'owl', 'worm', 'hawk'].forEach((k, i) => {
      const x = ex + 60 + i * 11, y = ey + eh - 12;
      ctx.fillStyle = COL.wood0; ctx.fillRect(x, y, 9, 9);
      ctx.fillStyle = Game.bosses[k] ? '#ffd76a' : '#3a2a1c'; ctx.fillRect(x + 1, y + 1, 7, 7);
      if (this.inRect(x, y, 9, 9)) this.tip = { txt: BOSS_INFO[k].name, sub: Game.bosses[k] ? 'Besiegt' : 'Noch nicht besiegt' };
    });
    text('Max. Leben ' + P.maxhp, ex + ew - 8, ey + eh - 11, '#ff8a9a', 1, 2);

    // Werkbank
    this.panel(cx, cy, cw, ch, 'Werkbank');
    const list = this.recipesVisible(P).slice().sort((a, b) => (this.canCraft(P, b) ? 1 : 0) - (this.canCraft(P, a) ? 1 : 0));
    const rh = 17, vis = Math.floor((ch - 14) / rh);
    if (this.inRect(cx, cy, cw, ch) && mouse.wheel) this.scroll = clamp(this.scroll + mouse.wheel, 0, Math.max(0, list.length - vis));
    this.scroll = clamp(this.scroll, 0, Math.max(0, list.length - vis));
    for (let k = 0; k < vis && k + this.scroll < list.length; k++) {
      const r = list[k + this.scroll], y = cy + 7 + k * rh, x = cx + 6;
      const ok = this.canCraft(P, r), hov = this.inRect(x, y, cw - 12, rh - 1);
      ctx.fillStyle = hov ? (ok ? '#5a3c22' : '#3e2a1c') : (k % 2 ? 'rgba(0,0,0,0.12)' : 'rgba(0,0,0,0)');
      ctx.fillRect(x, y, cw - 12, rh - 1);
      ctx.drawImage(this.icon(this.recipeIcon(r)), x + 3, y + 3, 8, 8);
      if (r.u) { ctx.fillStyle = COL.gold; ctx.fillRect(x + 1, y + 2, 1, 10); }
      text(this.recipeName(r), x + 16, y + 4, ok ? COL.ink : '#7a6a58', 1, 0, ok ? undefined : false);
      if (r.n > 1) text('x' + r.n, x + cw - 15, y + 4, ok ? COL.green : '#6a5a48', 1, 2, false);
      if (hov) {
        this.tip = { recipe: r };
        if (mouse.lp) this.craft(P, r);
      }
    }
    if (list.length > vis) {
      const sh = ch - 14, th = Math.max(8, sh * vis / list.length), ty = cy + 7 + (sh - th) * this.scroll / (list.length - vis);
      ctx.fillStyle = '#2a1a10'; ctx.fillRect(cx + cw - 5, cy + 7, 2, sh);
      ctx.fillStyle = COL.wood4; ctx.fillRect(cx + cw - 5, Math.round(ty), 2, Math.round(th));
    }

    // Ins Leere klicken = Gegenstand fallen lassen
    if (this.held && mouse.lp && !this.inRect(ix - 4, iy - 8, iw + 8, ih + 12) && !this.inRect(cx - 4, cy - 8, cw + 8, ch + 12) && !this.inRect(ex - 4, ey - 8, ew + 8, eh + 12)) {
      const d = spawnDrop(this.held.id, this.held.n, P.x + P.w / 2 + P.face * 10, P.y);
      d.vx = P.face * 2; d.t = -40; this.held = null;
    }
  },
  clickSlot(P, i, shift) {
    const s = P.inv[i];
    if (shift && s && !this.held) {
      // schnell zwischen Leiste und Rucksack schieben
      const range = i < 10 ? [10, 40] : [0, 10];
      for (let j = range[0]; j < range[1]; j++) { if (P.inv[j] && P.inv[j].id === s.id && P.inv[j].n < 999) { const a = Math.min(s.n, 999 - P.inv[j].n); P.inv[j].n += a; s.n -= a; } }
      for (let j = range[0]; j < range[1] && s.n > 0; j++) if (!P.inv[j]) { P.inv[j] = { id: s.id, n: s.n }; s.n = 0; }
      if (!s.n) P.inv[i] = null;
      Snd.play('ui'); return;
    }
    if (!this.held) { if (s) { this.held = s; P.inv[i] = null; Snd.play('ui'); } return; }
    if (!s) { P.inv[i] = this.held; this.held = null; }
    else if (s.id === this.held.id) { const a = Math.min(this.held.n, 999 - s.n); s.n += a; this.held.n -= a; if (!this.held.n) this.held = null; }
    else { P.inv[i] = this.held; this.held = s; }
    Snd.play('ui');
  },
  rclickSlot(P, i) {
    const s = P.inv[i];
    if (!this.held) { if (s && s.n > 0) { const h = Math.ceil(s.n / 2); this.held = { id: s.id, n: h }; s.n -= h; if (!s.n) P.inv[i] = null; Snd.play('ui'); } return; }
    if (!s) { P.inv[i] = { id: this.held.id, n: 1 }; this.held.n--; }
    else if (s.id === this.held.id && s.n < 999) { s.n++; this.held.n--; }
    if (this.held && !this.held.n) this.held = null;
  },
  closeInventory(P) {
    this.inv = false;
    if (this.held) { const left = addItem(P.inv, this.held.id, this.held.n); if (left) spawnDrop(this.held.id, left, P.x, P.y); this.held = null; }
  },
  drawTooltip(P) {
    const tp = this.tip; if (!tp) return;
    let lines = [];
    if (tp.item) {
      const it = IT[tp.item];
      lines.push([it.n, COL.gold]);
      if (it.heal) lines.push(['Heilt ' + it.heal + ' Leben', COL.green]);
      if (it.tile != null) lines.push(['Rechtsklick: setzen', COL.dim]);
      else if (it.heal || it.use || it.summon) lines.push(['Rechtsklick: benutzen', COL.dim]);
      if (it.d) wrapText(it.d, 130).forEach(l => lines.push([l, COL.ink]));
    } else if (tp.recipe) {
      const r = tp.recipe;
      lines.push([this.recipeName(r) + (r.n > 1 ? ' x' + r.n : ''), COL.gold]);
      if (r.u) {
        const U = UPG[r.u][r.t];
        lines.push([r.u === 'beak' ? 'Schaden ' + U.dmg + ' · bricht Stufe ' + U.tier : r.u === 'armor' ? 'Verteidigung ' + U.def : 'Ausdauer ' + U.sta + ' · Flattern kostet ' + U.flap, COL.green]);
      } else if (IT[r.o].d) wrapText(IT[r.o].d, 130).forEach(l => lines.push([l, COL.dim]));
      lines.push(['Benötigt:', COL.ink]);
      for (const k in r.i) { const have = countItem(P.inv, k); lines.push(['  ' + IT[k].n + '  ' + have + '/' + r.i[k], have >= r.i[k] ? COL.green : COL.red]); }
    } else if (tp.txt) { lines.push([tp.txt, COL.gold]); if (tp.sub) lines.push([tp.sub, COL.ink]); }
    const w = Math.max(...lines.map(l => textW(l[0]))) + 10, h = lines.length * 9 + 6;
    let x = Math.round(mouse.x + 10), y = Math.round(mouse.y + 8);
    if (x + w > VW - 2) x = Math.round(mouse.x - w - 6); if (y + h > VH - 2) y = VH - h - 2;
    ctx.fillStyle = COL.wood0; ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
    ctx.fillStyle = 'rgba(30,18,12,0.96)'; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = COL.wood3; ctx.fillRect(x, y, w, 1);
    lines.forEach((l, i) => text(l[0], x + 5, y + 4 + i * 9, l[1], 1, 0));
  },

  // ============================================================
  //  Große Karte
  // ============================================================
  drawMap(P) {
    ctx.fillStyle = 'rgba(10,6,4,0.85)'; ctx.fillRect(0, 0, VW, VH);
    const pad = 16, w = VW - pad * 2, h = VH - pad * 2 - 12;
    if (mouse.wheel) this.mapZoom = clamp(this.mapZoom - mouse.wheel, 0, 3);
    const base = w / WW, z = base * [1, 2, 3.5, 6][this.mapZoom];
    const ptx = (P.x + P.w / 2) / TS, pty = (P.y + P.h / 2) / TS;
    let ox = pad + w / 2 - ptx * z, oy = pad + h / 2 - pty * z;
    ox = Math.min(pad, Math.max(pad + w - WW * z, ox)); if (WW * z < w) ox = pad + (w - WW * z) / 2;
    oy = Math.min(pad, Math.max(pad + h - WH * z, oy)); if (WH * z < h) oy = pad + (h - WH * z) / 2;
    this.panel(pad - 6, pad - 6, w + 12, h + 12, 'Karte');
    ctx.save(); ctx.beginPath(); ctx.rect(pad, pad, w, h); ctx.clip();
    ctx.fillStyle = '#120c08'; ctx.fillRect(pad, pad, w, h);
    if (World.mapFull) { World.mapG.putImageData(World.mapImg, 0, 0); World.mapFull = false; }
    ctx.drawImage(World.mapCanvas, Math.round(ox), Math.round(oy), Math.round(WW * z), Math.round(WH * z));
    const mark = (tx, ty, col, s) => { ctx.fillStyle = '#000'; ctx.fillRect(Math.round(ox + tx * z) - s - 1, Math.round(oy + ty * z) - s - 1, s * 2 + 3, s * 2 + 3); ctx.fillStyle = col; ctx.fillRect(Math.round(ox + tx * z) - s, Math.round(oy + ty * z) - s, s * 2 + 1, s * 2 + 1); };
    for (const s of World.sites || []) if (Prog.S && Prog.S.found['s:' + s.t + ':' + s.x]) { mark(s.x, s.y, '#e08aff', 1); if (this.mapZoom > 0) text(SITE_N[s.t], Math.round(ox + s.x * z), Math.round(oy + s.y * z) + 5, '#f0c8ff', 1, 1, '#000'); }
    mark(P.spawnX, P.spawnY, '#ffd76a', 1);
    if (NPC.k) mark(Math.floor((NPC.k.x + 8) / TS), Math.floor(NPC.k.y / TS), '#7fa8e0', 1);
    if (Game.boss) { const c = Bosses.center(Game.boss); mark(c[0] / TS, c[1] / TS, '#ff8a00', 2); }
    if ((Game.frame >> 4) % 2) mark(ptx, pty, '#ff3a3a', 2); else mark(ptx, pty, '#ffffff', 2);
    ctx.restore();
    text('Mausrad: Zoom   ·   M: schließen   ·   gelb: Schlafplatz   ·   blau: Kuno   ·   lila: Bauwerk', VW / 2, VH - pad - 2, COL.dim, 1, 1);
  },
};
