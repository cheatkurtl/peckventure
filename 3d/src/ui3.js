// ============================================================
//  PECKVENTURE 3D – Oberfläche (Pixel-Overlay im Stil der 2D-Version)
// ============================================================
/* global ctx, VW, VH, text, textW, wrapText, mouse, keys, kp, clamp, Snd, IT, T, RECIPES, UPG, BEAKS, ARMORS, WINGS,
   spriteFromMap, mixHex, Prog */
import * as THREE from 'three';
import { G, addItem, canAdd, countItem, removeItem, toast, stat } from './state.js';
import { icon } from './icons.js';
import { World, WY, BIOMES, SEA, STRUCT } from './world.js';
import { SOLID, RT, OPAQ, CAMPFIRE, SHRINE } from './blocks.js';
import { BOSS_INFO } from './bosses.js';
import { TRADES, NPC, spawnDrop } from './enemies.js';
import { R } from './render.js';
import { cam } from './player.js';
import { MP } from './mp.js';
import { allItems } from './sandbox.js';

// Farben der Kartenzeichen und Gelände-Legende (Gelände = Farben der Blöcke von oben)
const MAPCOL = { me: '#ff3a3a', peer: '#7aff8a', sleep: '#ffd76a', kuno: '#7fa8e0', room: '#c9a26a', boss: '#ff8a00', struct: '#e08aff' };
const LEGEND_TERRAIN = [
  ['#5fa83a', 'Wiese'], ['#3f8a2e', 'Laubwald'], ['#8cc04a', 'Birkenhain'], ['#d8742a', 'Herbstwald'],
  ['#2b5e48', 'Nadelwald'], ['#4f7a3a', 'Moor'], ['#e8f0f8', 'Schnee'], ['#6d6f78', 'Fels'],
  ['#d8c88a', 'Sand'], ['#f0a0c0', 'Kirschhain'], ['#3ac8b8', 'Leuchtwald'], ['#3a78c0', 'Wasser'],
];

export const COL = {
  wood0: '#1e120c', wood1: '#3a2618', wood2: '#5a3820', wood3: '#8a5a33', wood4: '#b07a45',
  ink: '#f3e3c3', dim: '#a8937a', gold: '#ffd76a', red: '#ff6a5a', green: '#9ee07a', slot: '#24170f',
};

// ---------- Aufgaben ----------
export const QUESTS = [
  { t: 'Picke 5 Holz von einem Baum', h: 'Linksklick (halten) auf einen Stamm', ok: P => countItem(P.inv, 'holz') >= 5 || (G.stats.wood || 0) >= 5, r: [['harz', 2]] },
  { t: 'Kralle dich an einem Stamm fest', h: 'Am Stamm W drücken, dann hochklettern', ok: () => G.stats.climbedOnce, r: [['larve', 3]] },
  { t: 'Schlecke eine Larve aus Morschholz', h: 'Q zielt mit der Zunge auf graues Morschholz', ok: () => G.stats.licked, r: [['beere', 4]] },
  { t: 'Stelle Bretter her', h: 'Tab öffnet Rucksack und Werkbank', ok: () => G.stats.craft_bretter, r: [['bretter', 8]] },
  { t: 'Stelle Fackeln her', h: 'Holz + Harz an der Werkbank', ok: () => G.stats.craft_fackel, r: [['fackel', 6]] },
  { t: 'Baue eine Schlafhöhle', h: '10 Holz + 10 Laub, dann setzen (Rechtsklick)', ok: () => G.stats.nest, r: [['larvenbrei', 1]] },
  { t: 'Besuche Kuno den Kleiber', h: 'Er wohnt nahe deinem Startpunkt (blau auf der Karte)', ok: () => G.stats.traded, r: [['bernstein', 2]] },
  { t: 'Trommle am Stamm', h: 'Festkrallen, dann F: Schockwelle', ok: () => G.stats.drums, r: [['chitin', 4]] },
  { t: 'Schmiede den Bernsteinschnabel', h: 'Bernstein liegt glühend im Gestein', ok: P => P.beak >= 1, r: [['herzwurzel', 1]] },
  { t: 'Steige tief hinab (unter Höhe 20)', h: 'Folge Höhlen nach unten, nimm Fackeln mit', ok: () => G.stats.deep, r: [['fackel', 10]] },
  { t: 'Besiege die Borkenkäfer-Königin', h: 'Borkenköder an der Oberfläche benutzen', ok: () => G.bosses.queen, r: [['herzwurzel', 1]] },
  { t: 'Besiege Nachtschwinge', h: 'Mondfeder bei Nacht benutzen', ok: () => G.bosses.owl, r: [['larvenbrei', 3]] },
  { t: 'Besiege den Erdwurm-Koloss', h: 'Wurmköder tief unter der Erde', ok: () => G.bosses.worm, r: [['kristall', 6]] },
  { t: 'Besiege den Habichtkönig', h: 'Sturmfeder am Taghimmel', ok: () => G.bosses.hawk, r: [] },
];
export function questsUpdate(P) {
  const q = QUESTS[G.quest];
  if (!q) return;
  if (q.ok(P)) {
    for (const [id, n] of q.r) { const left = addItem(P.inv, id, n); if (left) spawnDrop(id, left, P.x, P.y + 0.5, P.z); }
    Snd.play('lvl');
    toast('Aufgabe erledigt: ' + q.t + (q.r.length ? '  (+' + q.r.map(([id, n]) => n + ' ' + IT[id].n).join(', ') + ')' : ''), COL.gold);
    Prog.gain(35 + G.quest * 12);
    G.quest++; G.questFlash = 90;
  }
}

// ---------- Erfolge (3D, global gespeichert) ----------
export const ACH3 = [
  { id: 'pick', n: 'Erster Pick', d: 'Picke deinen ersten Block ab.', ok: s => s.broke >= 1 },
  { id: 'wood', n: 'Holzwurm', d: 'Picke 150 Holzblöcke.', ok: s => s.wood >= 150 },
  { id: 'fell', n: 'Holzfäller', d: 'Fälle 10 Bäume an der Wurzel.', ok: s => s.felled >= 10 },
  { id: 'night', n: 'Nachtschwärmer', d: 'Überstehe deine erste Nacht.', ok: s => s.days >= 1 },
  { id: 'deep', n: 'Tiefbohrer', d: 'Steige unter Höhe 10 hinab.', ok: s => s.deep10 },
  { id: 'nest', n: 'Nesträuber', d: 'Plündere 10 Vogelnester.', ok: s => s.nests >= 10 },
  { id: 'drum', n: 'Trommelwirbel', d: 'Besiege 10 Gegner mit der Schockwelle.', ok: s => s.drumKills >= 10 },
  { id: 'tongue', n: 'Lange Zunge', d: 'Triff 25 Mal mit der Zunge.', ok: s => s.tongue >= 25 },
  { id: 'glide', n: 'Segelflieger', d: 'Gleite 30 Sekunden am Stück.', ok: s => s.glideMax >= 1800 },
  { id: 'hunt', n: 'Waldwächter', d: 'Besiege 100 Gegner.', ok: () => G.kills >= 100 },
  { id: 'gold', n: 'Goldrausch', d: 'Fange einen Goldkäfer.', ok: s => s.gold >= 1 },
  { id: 'trade', n: 'Handelsvogel', d: 'Tausche 10 Mal bei Kuno.', ok: s => s.traded >= 10 },
  { id: 'sleep', n: 'Siebenschläfer', d: 'Verschlafe 3 Nächte.', ok: s => s.slept >= 3 },
  { id: 'queen', n: 'Königsmörder', d: 'Besiege die Borkenkäfer-Königin.', ok: () => G.bosses.queen },
  { id: 'owl', n: 'Lichtbringer', d: 'Besiege Nachtschwinge.', ok: () => G.bosses.owl },
  { id: 'worm', n: 'Wurmfänger', d: 'Besiege den Erdwurm-Koloss.', ok: () => G.bosses.worm },
  { id: 'hawk', n: 'Herr der Lüfte', d: 'Besiege den Habichtkönig.', ok: () => G.bosses.hawk },
  { id: 'slam', n: 'Fallbeil', d: 'Triff 25 Mal mit dem Sturzflug.', ok: s => s.slams >= 25 },
  { id: 'dodge', n: 'Nicht erwischt', d: 'Weiche 20 Treffern mit der Rolle aus.', ok: s => s.dodged >= 20 },
  { id: 'elite', n: 'Alphajäger', d: 'Besiege 5 Alpha-Tiere.', ok: s => s.elites >= 5 },
  { id: 'trial', n: 'Geprüft', d: 'Bestehe 3 Prüfungen am Trommelstein.', ok: s => s.trials >= 3 },
  { id: 'explore', n: 'Weltenbummler', d: 'Entdecke 10 Bauwerke.', ok: s => s.structs >= 10 },
  { id: 'biomes', n: 'Alle Lüfte', d: 'Besuche alle neun Gebiete.', ok: s => s.prog && s.prog.found && [0, 1, 2, 3, 4, 5, 6, 7, 8].every(b => s.prog.found['b' + b]) },
  { id: 'lvl10', n: 'Trommler', d: 'Erreiche Stufe 10.', ok: s => s.prog && s.prog.lvl >= 10 },
  { id: 'lvl25', n: 'Altmeister', d: 'Erreiche Stufe 25.', ok: s => s.prog && s.prog.lvl >= 25 },
  { id: 'star', n: 'Sternschnabel', d: 'Stelle den Sternschnabel her.', ok: () => G.P && G.P.beak >= 4 },
];
export const Ach = {
  got: {}, pop: [],
  load() { try { this.got = JSON.parse(localStorage.getItem('peckventure3d_ach') || '{}'); } catch (e) { this.got = {}; } },
  check() {
    for (const a of ACH3) if (!this.got[a.id] && a.ok(G.stats)) {
      this.got[a.id] = Date.now(); this.pop.push({ a, t: 300 }); Snd.play('win');
      try { localStorage.setItem('peckventure3d_ach', JSON.stringify(this.got)); } catch (e) {}
    }
  },
  count() { return Object.keys(this.got).length; },
};

export const UI = {
  inv: false, chest: null, map: false, shop: false, held: null, tip: null, scroll: 0, hoverKey: '', iconCache: {}, selNameT: 0, lastSel: -1,
  heart: null, heartE: null, layout: null,
  init() {
    const h = ['.KK.KK.', 'KRRKRRK', 'KRWRRRK', 'KRRRRRK', '.KRRRK.', '..KRK..', '...K...'];
    this.heart = spriteFromMap(h, { K: '#1a0808', R: '#e0303a', W: '#ffb0b8' });
    this.heartE = spriteFromMap(h, { K: '#1a0808', R: '#3a1418', W: '#4a1c20' });
    this.cursor = spriteFromMap(['K.....', 'KK....', 'KWK...', 'KWWK..', 'KWWWK.', 'KWWKKK', 'KKWK..', '..KK..'], { K: '#1a0c06', W: '#f3e3c3' });
  },
  icon(id) { return icon(id); },

  // ---------- Grundformen ----------
  panel(x, y, w, h, title) {
    x = Math.round(x); y = Math.round(y);
    ctx.fillStyle = COL.wood0; ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
    ctx.fillStyle = COL.wood3; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = COL.wood4; ctx.fillRect(x, y, w, 1); ctx.fillRect(x, y, 1, h);
    ctx.fillStyle = COL.wood2; ctx.fillRect(x, y + h - 1, w, 1); ctx.fillRect(x + w - 1, y, 1, h);
    ctx.fillStyle = 'rgba(58,38,24,0.94)'; ctx.fillRect(x + 3, y + 3, w - 6, h - 6);
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x + 3, y + 3, w - 6, 1);
    ctx.fillStyle = 'rgba(255,220,160,0.035)';
    for (let i = y + 8; i < y + h - 4; i += 6) ctx.fillRect(x + 4, i, w - 8, 1);
    ctx.fillStyle = '#d9b56a';
    for (const [nx, ny] of [[x + 1, y + 1], [x + w - 2, y + 1], [x + 1, y + h - 2], [x + w - 2, y + h - 2]]) ctx.fillRect(nx, ny, 1, 1);
    if (title) {
      const tw = textW(title) + 12, tx = Math.round(x + w / 2 - tw / 2);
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
    const w = ic.width > 8 ? 8 * k : 8 * k;
    ctx.drawImage(ic, Math.round(x + sz / 2 - w / 2), Math.round(y + sz / 2 - w / 2), w, w);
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

  // ============================================================
  //  HUD
  // ============================================================
  drawHUD(P) {
    if (!this.debug) {
    const hearts = Math.ceil(P.maxhp / 20);
    for (let i = 0; i < hearts; i++) {
      const x = 6 + (i % 10) * 8, y = 6 + Math.floor(i / 10) * 8;
      ctx.drawImage(this.heartE, x, y);
      const f = clamp(P.hp - i * 20, 0, 20);
      if (f > 0) { const pulse = P.hp < P.maxhp * 0.25 && (G.frame >> 4) % 2 ? 1 : 0; const w = Math.ceil(7 * f / 20); ctx.drawImage(this.heart, 0, 0, w, 7, x, y - pulse, w, 7); }
    }
    const hy = 6 + Math.ceil(hearts / 10) * 8 + 1;
    text(Math.ceil(P.hp) + '/' + P.maxhp, 6 + Math.min(10, hearts) * 8 + 3, 6, COL.ink, 1, 0);
    const wing = WINGS[P.wings], bw = 60;
    ctx.fillStyle = COL.wood0; ctx.fillRect(15, hy, bw + 2, 6);
    ctx.fillStyle = '#2a1a10'; ctx.fillRect(16, hy + 1, bw, 4);
    const f = Math.min(1, P.sta / Prog.sta(wing.sta));
    ctx.fillStyle = f < 0.25 ? '#e8702a' : f < 0.5 ? '#e8c84a' : '#9ee07a';
    ctx.fillRect(16, hy + 1, Math.round(bw * f), 4);
    ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(16, hy + 1, Math.round(bw * f), 1);
    for (let i = 1; i < 5; i++) { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(16 + Math.round(bw * i / 5), hy + 1, 1, 4); }
    ctx.drawImage(this.icon('upg_wings_' + P.wings), 5, hy - 1);
    // Sättigung: 10 Nüsse rechts neben der Ausdauer
    if (G.mode !== 'creative') {
      const food = P.food == null ? 20 : P.food, low = food < 5 && (G.frame >> 4) % 2;
      for (let i = 0; i < 10; i++) {
        const x = 16 + bw + 6 + i * 7, y = hy - 1 + (low ? 1 : 0), f = clamp(food - i * 2, 0, 2);
        ctx.fillStyle = '#1e120c'; ctx.fillRect(x, y + 1, 6, 6); ctx.fillRect(x + 1, y, 4, 1);
        ctx.fillStyle = '#3a2a1c'; ctx.fillRect(x + 1, y + 2, 4, 4);
        if (f > 0) {
          const w = f >= 2 ? 4 : 2;
          ctx.fillStyle = '#b8742a'; ctx.fillRect(x + 1, y + 2, w, 4);
          ctx.fillStyle = '#e0a050'; ctx.fillRect(x + 1, y + 2, Math.min(w, 2), 2);
          ctx.fillStyle = '#5a7a2a'; ctx.fillRect(x + 2, y, 2, 1);
        }
      }
    }
    const ab = (x, key, cd, max, label, active) => {
      ctx.fillStyle = COL.wood0; ctx.fillRect(x - 1, hy + 9, 14, 14);
      ctx.fillStyle = cd > 0 ? '#3a2a1c' : active ? '#a8703c' : COL.wood3; ctx.fillRect(x, hy + 10, 12, 12);
      if (cd > 0) { ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(x, hy + 10, 12, Math.round(12 * cd / max)); }
      text(key, x + 6, hy + 13, cd > 0 ? '#7a6a58' : COL.ink, 1, 1);
      text(label, x + 15, hy + 13, cd > 0 ? '#7a6a58' : COL.dim, 1, 0);
    };
    ab(5, 'Q', P.tongueCd, 30, 'Zunge');
    ab(56, 'F', P.drumCd, 300, 'Trommeln', !!P.cling);
    ab(127, 'R', P.dashCd || 0, 34, 'Rolle');
    ab(177, 'C', 0, 1, 'Sturz', !P.onGround && !P.cling);
    if (!this.inv) this.drawQuest(5, hy + 30);
    }

    // Fadenkreuz & Ziel
    if (!this.inv && !this.map && !this.shop && !P.dead) {
      const cx = Math.round(VW / 2), cy = Math.round(VH / 2);
      const tg = P.target;
      const c = tg ? (tg.kind === 'ent' ? '#ff8a6a' : '#fff4d6') : 'rgba(255,244,214,0.55)';
      ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(cx - 4, cy, 9, 1); ctx.fillRect(cx, cy - 4, 1, 9);
      ctx.fillStyle = c; ctx.fillRect(cx - 3, cy, 2, 1); ctx.fillRect(cx + 2, cy, 2, 1); ctx.fillRect(cx, cy - 3, 1, 2); ctx.fillRect(cx, cy + 2, 1, 2);
      if (tg && tg.kind === 'block') {
        const t = T[tg.id];
        if (t && t.n) {
          const tooHard = t.tier > BEAKS[P.beak].tier;
          text(t.n, cx, cy + 10, tooHard ? '#ff9c7a' : COL.ink, 1, 1, '#000');
          const dmg = World.dmg.get(World.idx(tg.x, tg.y, tg.z));
          if (dmg) { const w = 30; ctx.fillStyle = '#000'; ctx.fillRect(cx - w / 2 - 1, cy + 19, w + 2, 4); ctx.fillStyle = '#ffd76a'; ctx.fillRect(cx - w / 2, cy + 20, Math.round(w * Math.min(1, dmg / t.hard)), 2); }
        }
      } else if (tg && tg.kind === 'ent' && tg.e.maxhp) {
        const e = tg.e;
        if (e !== G.boss) {
          text(e.n, cx, cy + 10, '#ffb09a', 1, 1, '#000');
          const w = 30; ctx.fillStyle = '#000'; ctx.fillRect(cx - w / 2 - 1, cy + 19, w + 2, 4); ctx.fillStyle = '#e0303a'; ctx.fillRect(cx - w / 2, cy + 20, Math.round(w * Math.max(0, e.hp / e.maxhp)), 2);
        }
      }
      // Kuno-Hinweis
      if (NPC.near(P)) text('[E] Mit Kuno handeln', cx, cy + 30, COL.gold, 1, 1, '#000');
      if (tg && tg.kind === 'block' && tg.id === SHRINE && !G.trial) text('Rechtsklick: Prüfung beginnen', cx, cy + 30, COL.gold, 1, 1, '#000');
      if (tg && tg.kind === 'block' && tg.id === 26) text('Rechtsklick: ' + (isNightT() ? 'schlafen' : 'Schlafplatz wählen'), cx, cy + 30, COL.gold, 1, 1, '#000');
    }

    // Schnellleiste
    const sz = 18, gap = 2, n = 10, w = n * (sz + gap) - gap;
    const x0 = Math.round(VW / 2 - w / 2), y0 = VH - sz - 6;
    this.hotbarRect = [x0 - 3, y0 - 3, w + 6, sz + 6];
    ctx.fillStyle = 'rgba(20,12,8,0.55)'; ctx.fillRect(x0 - 3, y0 - 3, w + 6, sz + 6);
    for (let i = 0; i < n; i++) {
      const x = x0 + i * (sz + gap);
      this.slot(x, y0, sz, i === P.sel, false);
      this.item(P.inv[i], x, y0, sz);
      text((i + 1) % 10, x + 2, y0 + 2, i === P.sel ? COL.gold : 'rgba(243,227,195,0.5)', 1, 0, false);
    }
    if (P.sel !== this.lastSel) { this.lastSel = P.sel; this.selNameT = 90; }
    if (this.selNameT > 0 && P.inv[P.sel]) { this.selNameT--; ctx.globalAlpha = Math.min(1, this.selNameT / 30); text(IT[P.inv[P.sel].id].n, VW / 2, y0 - 21, COL.gold, 1, 1); ctx.globalAlpha = 1; }

    if (G.mode !== 'creative') Prog.hud(x0, y0 - 8, w);
    if (G.trial) { const q = G.trial; text('Prüfung · ' + (q.t > 0 ? (q.wave >= 3 ? 'geschafft!' : 'Welle ' + (q.wave + 1) + ' beginnt') : 'Welle ' + q.wave + ' von 3 · noch ' + (q.left || 0)), VW / 2, 14, '#ffb04a', 1, 1, '#000'); }
    if (!this.debug) this.drawMinimap(P);
    // Bossleiste
    if (G.boss && G.boss.alive) {
      const b = G.boss, bw2 = Math.min(220, VW - 140), bx = Math.round(VW / 2 - bw2 / 2), by = 10;
      text(BOSS_INFO[b.kind].name, VW / 2, by - 1, '#ff9a6a', 1, 1);
      ctx.fillStyle = COL.wood0; ctx.fillRect(bx - 1, by + 8, bw2 + 2, 7);
      ctx.fillStyle = '#3a1418'; ctx.fillRect(bx, by + 9, bw2, 5);
      ctx.fillStyle = b.phase2 ? '#ff5a3a' : '#e0303a'; ctx.fillRect(bx, by + 9, Math.round(bw2 * Math.max(0, b.hp / b.maxhp)), 5);
      ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(bx, by + 9, Math.round(bw2 * Math.max(0, b.hp / b.maxhp)), 1);
    }
    // Meldungen
    let ty = VH - 58;
    for (const t of G.toasts) {
      ctx.globalAlpha = Math.min(1, t.t / 30);
      const lines = wrapText(t.s, Math.min(300, VW - 40));
      for (let i = lines.length - 1; i >= 0; i--) { text(lines[i], VW / 2, ty, t.col, 1, 1, '#000'); ty -= 9; }
      ty -= 2;
    }
    ctx.globalAlpha = 1;
    if (G.title) {
      const a = Math.min(1, G.title.t / 40, (260 - G.title.t) / 20);
      ctx.globalAlpha = clamp(a, 0, 1);
      text(G.title.s, VW / 2, VH * 0.26, G.title.col, 3, 1, '#000');
      if (G.title.sub) text(G.title.sub, VW / 2, VH * 0.26 + 26, COL.ink, 1, 1, '#000');
      ctx.globalAlpha = 1;
    }
    // Schwebende Zahlen
    this.drawFloatTexts();
    // Tod
    if (P.dead) {
      ctx.fillStyle = `rgba(30,6,6,${Math.min(0.6, P.deadT / 80).toFixed(2)})`; ctx.fillRect(0, 0, VW, VH);
      if (P.deadT > 40) {
        text(P.deathMsg || 'Du bist vom Ast gefallen...', VW / 2, VH / 2 - 20, '#ff8a7a', 2, 1, '#000');
        if (P.deadT > 90) text('Klicke oder drücke Leertaste, um aufzuwachen', VW / 2, VH / 2 + 6, COL.ink, 1, 1, '#000');
      }
    }
    if (G.flash > 0) { ctx.fillStyle = `rgba(255,40,30,${(G.flash * 0.4).toFixed(2)})`; ctx.fillRect(0, 0, VW, VH); G.flash *= 0.9; if (G.flash < 0.02) G.flash = 0; }
  },
  drawQuest(x, y) {
    const q = QUESTS[G.quest];
    const w = 150;
    ctx.fillStyle = 'rgba(20,12,8,0.6)'; ctx.fillRect(x - 1, y - 1, w + 2, q ? 26 : 12);
    if (G.questFlash > 0) { G.questFlash--; ctx.fillStyle = `rgba(255,215,106,${(G.questFlash / 180).toFixed(2)})`; ctx.fillRect(x - 1, y - 1, w + 2, q ? 26 : 12); }
    if (!q) { text('Alle Aufgaben erledigt!', x + 3, y + 2, COL.gold, 1, 0); return; }
    text('Aufgabe ' + (G.quest + 1) + '/' + QUESTS.length, x + 3, y + 2, COL.gold, 1, 0);
    text(q.t, x + 3, y + 10, COL.ink, 1, 0);
    text(q.h, x + 3, y + 18, COL.dim, 1, 0, false);
  },
  // ---------- 3D-Text projizieren ----------
  _v: new THREE.Vector3(),
  project(x, y, z) {
    const v = this._v.set(x, y, z).project(R.camera);
    if (v.z > 1) return null;
    return [(v.x * 0.5 + 0.5) * VW, (-v.y * 0.5 + 0.5) * VH];
  },
  drawFloatTexts() {
    for (const t of G.texts) {
      const p = this.project(t.x, t.y, t.z);
      if (!p) continue;
      ctx.globalAlpha = Math.min(1, t.life / 20);
      text(t.s, p[0], p[1], t.col, t.big ? 2 : 1, 1, '#000');
    }
    ctx.globalAlpha = 1;
    // Sprechblase von Kuno
    const k = NPC.k;
    if (k && k.sayT > 0) {
      const p = this.project(k.x, k.y + 0.9, k.z);
      if (p && Math.hypot(k.x - G.P.x, k.z - G.P.z) < 14) {
        const lines = wrapText(k.say, 130);
        const w = Math.max(...lines.map(l => textW(l))) + 8, h = lines.length * 8 + 4;
        const bx = Math.round(clamp(p[0] - w / 2, 2, VW - w - 2)), by = Math.round(p[1] - h - 4);
        ctx.globalAlpha = Math.min(1, k.sayT / 20);
        ctx.fillStyle = '#1e120c'; ctx.fillRect(bx - 1, by - 1, w + 2, h + 2);
        ctx.fillStyle = '#f3e3c3'; ctx.fillRect(bx, by, w, h);
        ctx.fillRect(Math.round(p[0]) - 1, by + h, 3, 2);
        lines.forEach((l, i) => text(l, bx + 4, by + 3 + i * 8, '#3a2618', 1, 0, false));
        ctx.globalAlpha = 1;
      }
    }
  },

  // ---------- Minikarte (unendlich: Kacheln zu 256x256 Blöcken, entstehen beim Erkunden) ----------
  mapRegions: new Map(), mapDirty: true,
  buildMap() {
    this.mapRegions = new Map();
    World.onChunk = (cx, cz) => this.mapChunk(cx, cz);
    const C = World.colCX, Z = World.colCZ;
    for (let i = 0; i < C.length; i++) if (C[i] !== 0x7fffffff) this.mapChunk(C[i], Z[i]);
    this.mapFlush(true);
  },
  mapRegion(x, z, make) {
    const rx = x >> 8, rz = z >> 8, k = rx + ',' + rz;
    let r = this.mapRegions.get(k);
    if (!r && make) {
      const c = document.createElement('canvas'); c.width = c.height = 256;
      const g = c.getContext('2d');
      r = { c, g, img: g.createImageData(256, 256), rx, rz, dirty: true };
      this.mapRegions.set(k, r);
    }
    return r;
  },
  mapChunk(cx, cz) { for (let z = 0; z < 16; z++) for (let x = 0; x < 16; x++) this.mapPx(cx * 16 + x, cz * 16 + z); this.mapDirty = true; },
  mapPx(x, z) {
    if (!World.loadedAt(x, z)) return;
    let y = WY - 1, id = 0;
    while (y > 0) { id = World.get(x, y, z); if (id && (SOLID[id] || RT[id] === 2 || id === 28)) break; y--; }
    const t = T[id]; let c = t && t.map ? t.map : '#3a78c0';
    const n = parseInt(c.slice(1), 16);
    const f = 0.6 + (y - SEA) / 70;
    const r = this.mapRegion(x, z, true), k = (((z & 255) << 8) | (x & 255)) * 4, d = r.img.data;
    d[k] = clamp(((n >> 16) & 255) * f, 0, 255); d[k + 1] = clamp(((n >> 8) & 255) * f, 0, 255); d[k + 2] = clamp((n & 255) * f, 0, 255); d[k + 3] = 255;
    r.dirty = true;
  },
  mapUpdateAround(x, z) { for (let dz = -2; dz <= 2; dz++) for (let dx = -2; dx <= 2; dx++) this.mapPx(x + dx, z + dz); this.mapDirty = true; },
  mapFlush(force) {
    if (!this.mapDirty && !force) return;
    for (const r of this.mapRegions.values()) if (r.dirty) { r.g.putImageData(r.img, 0, 0); r.dirty = false; }
    this.mapDirty = false;
  },
  // Weltausschnitt (wx0, wz0, Breite ww/wh in Blöcken) in ein Bildschirmrechteck zeichnen
  mapBlit(wx0, wz0, ww, wh, sx, sy, scale) {
    for (let rz = Math.floor(wz0 / 256); rz <= Math.floor((wz0 + wh) / 256); rz++) for (let rx = Math.floor(wx0 / 256); rx <= Math.floor((wx0 + ww) / 256); rx++) {
      const r = this.mapRegions.get(rx + ',' + rz); if (!r) continue;
      ctx.drawImage(r.c, Math.round(sx + (rx * 256 - wx0) * scale), Math.round(sy + (rz * 256 - wz0) * scale), Math.ceil(256 * scale), Math.ceil(256 * scale));
    }
  },
  drawMinimap(P) {
    const mw = 84, mh = 84, mx = VW - mw - 6, my = 6;
    if (G.frame % 20 === 0) this.mapFlush();
    ctx.fillStyle = COL.wood0; ctx.fillRect(mx - 3, my - 3, mw + 6, mh + 6);
    ctx.fillStyle = COL.wood3; ctx.fillRect(mx - 2, my - 2, mw + 4, mh + 4);
    const sx = Math.round(P.x - mw / 2), sz = Math.round(P.z - mh / 2);
    ctx.fillStyle = '#10141c'; ctx.fillRect(mx, my, mw, mh);
    ctx.save(); ctx.beginPath(); ctx.rect(mx, my, mw, mh); ctx.clip(); ctx.imageSmoothingEnabled = false;
    this.mapBlit(sx, sz, mw, mh, mx, my, 1);
    ctx.restore();
    // Spieler-Pfeil (Blickrichtung)
    const px = mx + P.x - sx, pz = my + P.z - sz;
    const a = -cam.yaw;
    ctx.fillStyle = '#000'; ctx.fillRect(Math.round(px) - 2, Math.round(pz) - 2, 5, 5);
    ctx.fillStyle = '#ff3a3a'; ctx.fillRect(Math.round(px) - 1, Math.round(pz) - 1, 3, 3);
    ctx.fillStyle = '#fff'; ctx.fillRect(Math.round(px + Math.sin(a + Math.PI) * 4), Math.round(pz + Math.cos(a + Math.PI) * 4), 1, 1);
    if (NPC.k) { const kx = mx + NPC.k.x - sx, kz = my + NPC.k.z - sz; if (kx > mx && kz > my && kx < mx + mw && kz < my + mh) { ctx.fillStyle = '#7fa8e0'; ctx.fillRect(Math.round(kx) - 1, Math.round(kz) - 1, 3, 3); } }
    if (G.boss && G.boss.alive && (G.frame >> 3) % 2) { const c = G.boss.center(), bx = mx + c[0] - sx, bz = my + c[2] - sz; if (bx > mx && bz > my && bx < mx + mw && bz < my + mh) { ctx.fillStyle = '#ffb000'; ctx.fillRect(Math.round(bx) - 2, Math.round(bz) - 2, 4, 4); } }
    // Uhr, Biom, Höhe
    const t = G.time, hh = Math.floor(t * 24), mm = Math.floor((t * 24 - hh) * 6) * 10;
    text('Tag ' + G.day + '  ' + String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0'), mx + mw, my + mh + 6, isNightT() ? '#9ab0ff' : COL.gold, 1, 2, '#000');
    text(BIOMES[World.biomeAt(P.x, P.z)].n + ' · Höhe ' + Math.floor(P.y), mx + mw, my + mh + 15, COL.dim, 1, 2, '#000');
  },
  drawMap(P) {
    const pad = 16, legW = VW >= 420 ? 112 : 0;
    const w = VW - pad * 2 - (legW ? legW + 8 : 0), h = VH - pad * 2 - 10;
    this.panel(pad - 6, pad - 6, VW - pad * 2 + 12, h + 12, 'Karte');
    this.mapFlush();
    const z = Math.min(w, h) / 384 * (this.mapZoom || 1);
    if (mouse.wheel) { this.mapZoom = clamp((this.mapZoom || 1) * (mouse.wheel < 0 ? 1.25 : 0.8), 0.25, 6); }
    const cxm = P.x, czm = P.z;
    const ox = pad + w / 2 - cxm * z, oy = pad + h / 2 - czm * z;
    ctx.save(); ctx.beginPath(); ctx.rect(pad, pad, w, h); ctx.clip();
    ctx.fillStyle = '#10141c'; ctx.fillRect(pad, pad, w, h);
    ctx.imageSmoothingEnabled = false;
    this.mapBlit(cxm - w / 2 / z, czm - h / 2 / z, w / z, h / z, pad + w / 2 - (w / 2), pad + h / 2 - (h / 2), z);
    const mark = (x, y, col, s) => { ctx.fillStyle = '#000'; ctx.fillRect(Math.round(ox + x * z) - s - 1, Math.round(oy + y * z) - s - 1, s * 2 + 3, s * 2 + 3); ctx.fillStyle = col; ctx.fillRect(Math.round(ox + x * z) - s, Math.round(oy + y * z) - s, s * 2 + 1, s * 2 + 1); };
    for (const r of World.rooms || []) mark(r[0] + r[3] / 2, r[2] + r[4] / 2, MAPCOL.room, 1);
    for (const k in Prog.S.found) if (k[0] === 's') { const [, ty, sx, sz] = k.split(':'); mark(+sx, +sz, MAPCOL.struct, 1); if (z > 0.7) text(STRUCT[ty] || '', Math.round(ox + sx * z), Math.round(oy + sz * z) + 5, '#f0c8ff', 1, 1, '#000'); }
    mark(P.spawn[0], P.spawn[2], MAPCOL.sleep, 1);
    if (NPC.k) mark(NPC.k.x, NPC.k.z, MAPCOL.kuno, 1);
    if (G.boss && G.boss.alive) { const c = G.boss.center(); mark(c[0], c[2], MAPCOL.boss, 2); }
    if (MP.on) for (const p of MP.peers.values()) if (p.P && p.P.model && p.P.model.root.visible) { mark(p.P.x, p.P.z, MAPCOL.peer, 1); text(p.name, Math.round(ox + p.P.x * z), Math.round(oy + p.P.z * z) - 10, MAPCOL.peer, 1, 1, '#000'); }
    mark(P.x, P.z, (G.frame >> 4) % 2 ? MAPCOL.me : '#ffffff', 2);
    ctx.restore();
    if (legW) this.drawLegend(VW - pad - legW, pad, legW, h);
    text((this.touch ? 'Schließen: Knopf oben' : 'Mausrad: Zoom  ·  M: schließen'), pad + w / 2, VH - pad - 2, COL.dim, 1, 1);
  },
  // Legende rechts neben der Karte
  drawLegend(x, y, w, h) {
    ctx.fillStyle = 'rgba(18,10,6,0.55)'; ctx.fillRect(x, y, w, h);
    let yy = y + 5;
    const head = t => { text(t, x + 6, yy, COL.gold, 1, 0); yy += 11; };
    const row = (col, label, dot) => {
      if (yy > y + h - 10) return;
      ctx.fillStyle = '#000'; ctx.fillRect(x + 6, yy - 1, 9, 9);
      ctx.fillStyle = col; if (dot) ctx.fillRect(x + 8, yy + 1, 5, 5); else ctx.fillRect(x + 7, yy, 7, 7);
      text(label, x + 19, yy, COL.ink, 1, 0); yy += 10;
    };
    head('Zeichen');
    row(MAPCOL.me, 'Du', true);
    if (MP.on) row(MAPCOL.peer, 'Mitspieler', true);
    row(MAPCOL.sleep, 'Schlafplatz', true);
    row(MAPCOL.kuno, 'Kuno (Händler)', true);
    row(MAPCOL.room, 'Nest-Versteck', true);
    row(MAPCOL.struct, 'Entdecktes Bauwerk', true);
    if (G.boss && G.boss.alive) row(MAPCOL.boss, 'Boss', true);
    yy += 4; head('Gelände');
    for (const [c, l] of LEGEND_TERRAIN) row(c, l, false);
    if (yy < y + h - 22) { yy += 4; wrapText('Hell = hoch, dunkel = tief', w - 10).forEach(l => { if (yy < y + h - 8) { text(l, x + 6, yy, COL.dim, 1, 0); yy += 9; } }); }
  },

  // ============================================================
  //  Rucksack & Werkbank
  // ============================================================
  recipesVisible(P) { return RECIPES.filter(r => !r.u || P[r.u] === r.t - 1); },
  // Feuerstelle im Umkreis von 4 Blöcken? (einmal pro Bild berechnet)
  fireNear(P) {
    if (this.fireF === G.frame) return this.fireV;
    let v = false;
    const px = Math.floor(P.x), py = Math.floor(P.y), pz = Math.floor(P.z);
    for (let y = -2; y <= 3 && !v; y++) for (let z = -4; z <= 4 && !v; z++) for (let x = -4; x <= 4; x++) if (World.get(px + x, py + y, pz + z) === CAMPFIRE) { v = true; break; }
    this.fireF = G.frame; this.fireV = v;
    return v;
  },
  canCraft(P, r) { if (r.fire && !this.fireNear(P)) return false; for (const k in r.i) if (countItem(P.inv, k) < r.i[k]) return false; return true; },
  craft(P, r, hooks) {
    if (r.fire && !this.fireNear(P)) { toast('Dafür brauchst du eine Feuerstelle in der Nähe.', '#ffb070'); Snd.play('fail'); return; }
    if (!this.canCraft(P, r)) { Snd.play('fail'); return; }
    if (r.o && !canAdd(P.inv, r.o)) { toast('Kein Platz im Rucksack!', '#ffb070'); return; }
    for (const k in r.i) removeItem(P.inv, k, r.i[k]);
    if (r.u) {
      P[r.u] = r.t;
      const U = UPG[r.u][r.t];
      Snd.play('lvl'); toast('Neu: ' + U.n + '!', COL.gold);
      if (r.u === 'wings') P.sta = Prog.sta(U.sta);
      hooks.rebuildModel();
    } else {
      G.stats['craft_' + r.o] = 1;
      const left = addItem(P.inv, r.o, r.n);
      if (left) spawnDrop(r.o, left, P.x, P.y + 0.5, P.z);
      Snd.play('craft');
    }
    stat('crafted'); Prog.event('craft');
  },
  recipeName(r) { return r.u ? UPG[r.u][r.t].n : IT[r.o].n; },
  recipeIcon(r) { return r.u ? 'upg_' + r.u + '_' + r.t : r.o; },
  drawInventory(P, hooks) {
    const sz = 18, gap = 2, cols = 10, rows = 4;
    const iw = cols * (sz + gap) - gap + 12, ih = rows * (sz + gap) - gap + 14;
    const cw = this.chest ? 192 : 160, eh = 62;
    const totalW = iw + 10 + cw;
    const ix = Math.round(VW / 2 - totalW / 2), iy = Math.max(30, Math.round(VH / 2 - (ih + eh + 18) / 2) - 10);
    const cx = ix + iw + 10, cy = iy, ch = ih + 14 + eh;
    const ex = ix, ey = iy + ih + 14, ew = iw;
    this.layout = { ix, iy, iw, ih, cx, cy, cw, ch, ex, ey, ew, eh };
    this.tip = null;
    ctx.fillStyle = 'rgba(10,6,4,0.45)'; ctx.fillRect(0, 0, VW, VH);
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
    this.panel(ex, ey, ew, eh, 'Ausrüstung');
    const eq = [['beak', 'Schnabel', B => B.dmg + ' Schaden · Stufe ' + B.tier], ['armor', 'Gefieder', A => A.def + ' Verteidigung'], ['wings', 'Schwingen', W => W.sta + ' Ausdauer']];
    eq.forEach(([k, , st], i) => {
      const U = UPG[k][P[k]], y = ey + 8 + i * 15;
      ctx.drawImage(this.icon('upg_' + k + '_' + P[k]), ex + 8, y, 8, 8);
      text(U.n, ex + 20, y + 1, COL.ink, 1, 0);
      text(st(U), ex + ew - 8, y + 1, COL.dim, 1, 2);
    });
    const done = Object.values(G.bosses).reduce((a, b) => a + b, 0);
    text('Bosse ' + done + '/4', ex + 8, ey + eh - 11, COL.gold, 1, 0);
    ['queen', 'owl', 'worm', 'hawk'].forEach((k, i) => {
      const x = ex + 60 + i * 11, y = ey + eh - 12;
      ctx.fillStyle = COL.wood0; ctx.fillRect(x, y, 9, 9);
      ctx.fillStyle = G.bosses[k] ? '#ffd76a' : '#3a2a1c'; ctx.fillRect(x + 1, y + 1, 7, 7);
      if (this.inRect(x, y, 9, 9)) this.tip = { txt: BOSS_INFO[k].name, sub: G.bosses[k] ? 'Besiegt' : 'Noch nicht besiegt' };
    });
    text('Max. Leben ' + P.maxhp, ex + ew - 8, ey + eh - 11, '#ff8a9a', 1, 2);
    if (this.chest) this.drawChest(P, cx, cy, cw, ch);
    else if (G.mode === 'creative') this.drawCreative(P, cx, cy, cw, ch);
    else {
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
      if (r.fire) { ctx.fillStyle = this.fireNear(P) ? '#ff9a3a' : '#7a4a2a'; ctx.fillRect(x + 1, y + 6, 1, 6); ctx.fillRect(x, y + 8, 3, 3); ctx.fillStyle = this.fireNear(P) ? '#ffe07a' : '#8a6a48'; ctx.fillRect(x + 1, y + 9, 1, 2); }
      text(this.recipeName(r), x + 16, y + 4, ok ? COL.ink : '#7a6a58', 1, 0, ok ? undefined : false);
      if (r.n > 1) text('x' + r.n, x + cw - 15, y + 4, ok ? COL.green : '#6a5a48', 1, 2, false);
      if (hov) { this.tip = { recipe: r }; if (mouse.lp) this.craft(P, r, hooks); }
    }
    if (list.length > vis) {
      const sh = ch - 14, th = Math.max(8, sh * vis / list.length), tyy = cy + 7 + (sh - th) * this.scroll / (list.length - vis);
      ctx.fillStyle = '#2a1a10'; ctx.fillRect(cx + cw - 5, cy + 7, 2, sh);
      ctx.fillStyle = COL.wood4; ctx.fillRect(cx + cw - 5, Math.round(tyy), 2, Math.round(th));
    }
    }
    // daneben klicken = fallen lassen
    if (this.held && mouse.lp && !this.inRect(ix - 4, iy - 8, iw + 8, ih + 12) && !this.inRect(cx - 4, cy - 8, cw + 8, ch + 12) && !this.inRect(ex - 4, ey - 8, ew + 8, eh + 12)) {
      const d = spawnDrop(this.held.id, this.held.n, P.x + Math.sin(P.yaw) * 0.6, P.y + 0.5, P.z + Math.cos(P.yaw) * 0.6);
      d.age = -40; this.held = null;
    }
  },
  // ---------- Truhe ----------
  chestInv() { return this.chest && World.chests[this.chest.k]; },
  chestSync() { if (this.chest && MP.on) MP.send({ t: 'chest', k: this.chest.k, inv: World.chests[this.chest.k] || null }); },
  drawChest(P, cx, cy, cw, ch) {
    const inv = this.chestInv(); if (!inv) return;
    this.panel(cx, cy, cw, ch, 'Truhe');
    const sz = 18, gap = 2, cols = 9, shift = keys.ShiftLeft || keys.ShiftRight;
    for (let i = 0; i < 27; i++) {
      const x = cx + 6 + (i % cols) * (sz + gap), y = cy + 8 + Math.floor(i / cols) * (sz + gap), hov = this.inRect(x, y, sz, sz);
      this.slot(x, y, sz, false, hov);
      this.item(inv[i], x, y, sz);
      if (!hov) continue;
      if (inv[i]) this.tip = { item: inv[i].id };
      if (mouse.lp) {
        if (shift && inv[i] && !this.held) { const left = addItem(P.inv, inv[i].id, inv[i].n); inv[i] = left ? { id: inv[i].id, n: left } : null; Snd.play('ui'); }
        else this.arrClick(inv, i);
        this.chestSync();
      }
      if (mouse.rp) { this.arrRClick(inv, i); this.chestSync(); }
    }
    const by = cy + 8 + 3 * (sz + gap) + 6;
    if (this.btn(cx + 6, by, (cw - 18) / 2, 13, 'Alles einlagern')) {
      for (let i = 10; i < 40; i++) { const s = P.inv[i]; if (!s) continue; const left = addItem(inv, s.id, s.n); P.inv[i] = left ? { id: s.id, n: left } : null; }
      Snd.play('ui'); this.chestSync();
    }
    if (this.btn(cx + 12 + (cw - 18) / 2, by, (cw - 18) / 2, 13, 'Alles nehmen')) {
      for (let i = 0; i < 27; i++) { const s = inv[i]; if (!s) continue; const left = addItem(P.inv, s.id, s.n); inv[i] = left ? { id: s.id, n: left } : null; }
      Snd.play('ui'); this.chestSync();
    }
    const tips = ['Shift-Klick: verschieben', '"Einlagern" lässt die', 'Schnellleiste (1-0) liegen'];
    tips.forEach((t, i) => text(t, cx + cw / 2, by + 22 + i * 9, COL.dim, 1, 1));
  },
  arrClick(arr, i) {
    const s = arr[i];
    if (!this.held) { if (s) { this.held = s; arr[i] = null; Snd.play('ui'); } return; }
    if (!s) { arr[i] = this.held; this.held = null; }
    else if (s.id === this.held.id) { const k = Math.min(999 - s.n, this.held.n); s.n += k; this.held.n -= k; if (!this.held.n) this.held = null; }
    else { arr[i] = this.held; this.held = s; }
    Snd.play('ui');
  },
  arrRClick(arr, i) {
    const s = arr[i];
    if (!this.held && s && s.n > 1) { const h = Math.ceil(s.n / 2); this.held = { id: s.id, n: h }; s.n -= h; }
    else if (this.held && (!s || s.id === this.held.id)) { if (!s) arr[i] = { id: this.held.id, n: 1 }; else s.n++; this.held.n--; if (!this.held.n) this.held = null; }
    Snd.play('ui');
  },
  // Kreativ: alle Gegenstände zum Herausnehmen; etwas hineinlegen = löschen
  drawCreative(P, cx, cy, cw, ch) {
    this.panel(cx, cy, cw, ch, 'Alle Gegenstände');
    const all = allItems(), sz = 16, gap = 2, cols = Math.floor((cw - 12) / (sz + gap));
    const rowsVis = Math.floor((ch - 26) / (sz + gap)), rowsAll = Math.ceil(all.length / cols);
    if (this.inRect(cx, cy, cw, ch) && mouse.wheel) this.cscroll = clamp((this.cscroll || 0) + mouse.wheel, 0, Math.max(0, rowsAll - rowsVis));
    this.cscroll = clamp(this.cscroll || 0, 0, Math.max(0, rowsAll - rowsVis));
    for (let r = 0; r < rowsVis; r++) for (let c = 0; c < cols; c++) {
      const id = all[(r + this.cscroll) * cols + c]; if (!id) continue;
      const x = cx + 6 + c * (sz + gap), y = cy + 8 + r * (sz + gap), hov = this.inRect(x, y, sz, sz);
      this.slot(x, y, sz, false, hov);
      this.item({ id, n: 1 }, x, y, sz);
      if (hov) {
        this.tip = { item: id };
        if (mouse.lp) {
          if (this.held) { this.held = null; Snd.play('ui'); }
          else { const n = keys.ShiftLeft || keys.ShiftRight ? 999 : (IT[id].tile != null ? 64 : 1); this.held = { id, n }; Snd.play('ui'); }
        }
        if (mouse.rp && !this.held) { this.held = { id, n: 1 }; Snd.play('ui'); }
      }
    }
    text('Klick nehmen · Shift 999', cx + cw / 2, cy + ch - 12, COL.dim, 1, 1);
    // hier ablegen löscht den gehaltenen Gegenstand
    if (this.held && mouse.lp && this.inRect(cx, cy, cw, ch) && !this.tip) { this.held = null; Snd.play('ui'); }
  },
  clickSlot(P, i, shift) {
    const s = P.inv[i];
    if (shift && s && !this.held && this.chestInv()) {
      const left = addItem(this.chestInv(), s.id, s.n); P.inv[i] = left ? { id: s.id, n: left } : null;
      this.chestSync(); Snd.play('ui'); return;
    }
    if (shift && s && !this.held) {
      const from = i < 10 ? [10, 40] : [0, 10];
      const id = s.id, n = s.n; P.inv[i] = null;
      const tmp = P.inv.slice(from[0], from[1]);
      let left = addItem(tmp, id, n);
      for (let k = from[0]; k < from[1]; k++) P.inv[k] = tmp[k - from[0]];
      if (left) { P.inv[i] = { id, n: left }; }
      Snd.play('ui'); return;
    }
    if (!this.held) { if (s) { this.held = s; P.inv[i] = null; Snd.play('ui'); } return; }
    if (!s) { P.inv[i] = this.held; this.held = null; }
    else if (s.id === this.held.id) { const k = Math.min(999 - s.n, this.held.n); s.n += k; this.held.n -= k; if (!this.held.n) this.held = null; }
    else { P.inv[i] = this.held; this.held = s; }
    Snd.play('ui');
  },
  rclickSlot(P, i) {
    const s = P.inv[i];
    if (!this.held && s && s.n > 1) { const h = Math.ceil(s.n / 2); this.held = { id: s.id, n: h }; s.n -= h; }
    else if (this.held && (!s || s.id === this.held.id)) { if (!s) P.inv[i] = { id: this.held.id, n: 1 }; else s.n++; this.held.n--; if (!this.held.n) this.held = null; }
    Snd.play('ui');
  },
  closeInventory(P) {
    if (this.held) { const left = addItem(P.inv, this.held.id, this.held.n); if (left) spawnDrop(this.held.id, left, P.x, P.y + 0.5, P.z); this.held = null; }
    this.inv = false; this.chest = null;
  },
  drawTooltip(P) {
    const tp = this.tip; if (!tp) return;
    const lines = [];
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
      if (r.u) { const U = UPG[r.u][r.t]; lines.push([r.u === 'beak' ? 'Schaden ' + U.dmg + ' · bricht Stufe ' + U.tier : r.u === 'armor' ? 'Verteidigung ' + U.def : 'Ausdauer ' + U.sta + ' · Flattern kostet ' + U.flap, COL.green]); }
      else if (IT[r.o].d) wrapText(IT[r.o].d, 130).forEach(l => lines.push([l, COL.dim]));
      if (r.fire) lines.push([this.fireNear(P) ? 'Feuerstelle in der Nähe' : 'Braucht eine Feuerstelle in der Nähe', this.fireNear(P) ? COL.green : COL.red]);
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

  // ---------- Kunos Laden ----------
  canTrade(P, tr) { for (const id in tr.g) if (countItem(P.inv, id) < tr.g[id]) return false; if (tr.daily && G.stats.kunoHeart === G.day) return false; return true; },
  trade(P, tr) {
    if (!this.canTrade(P, tr)) { Snd.play('fail'); return; }
    if (!canAdd(P.inv, tr.o)) { toast('Kein Platz im Rucksack!', '#ffb070'); return; }
    for (const id in tr.g) removeItem(P.inv, id, tr.g[id]);
    const left = addItem(P.inv, tr.o, tr.n); if (left) spawnDrop(tr.o, left, P.x, P.y + 0.5, P.z);
    if (tr.daily) G.stats.kunoHeart = G.day;
    stat('traded'); Snd.play('pickup');
    const k = NPC.k; k.say = ['Gerne!', 'Ein gutes Geschäft.', 'Danke, Specht!', 'Beehre mich bald wieder.'][Math.random() * 4 | 0]; k.sayT = 100;
  },
  drawShop(P) {
    const rh = 19, w = 262, h = TRADES.length * rh + 30;
    const x = Math.round(VW / 2 - w / 2), y = Math.max(16, Math.round(VH / 2 - h / 2));
    this.layout = { shop: [x - 4, y - 8, w + 8, h + 12] };
    this.tip = null;
    ctx.fillStyle = 'rgba(10,6,4,0.4)'; ctx.fillRect(0, 0, VW, VH);
    this.panel(x, y, w, h, 'Kunos Laden');
    text('Bernstein: ' + countItem(P.inv, 'bernstein'), x + 8, y + 8, COL.gold, 1, 0, '#000');
    text('[E] Schließen', x + w - 8, y + 8, COL.dim, 1, 2, false);
    TRADES.forEach((tr, i) => {
      const ry = y + 20 + i * rh, ok = this.canTrade(P, tr);
      ctx.fillStyle = i % 2 ? 'rgba(0,0,0,0.12)' : 'rgba(255,220,160,0.04)'; ctx.fillRect(x + 5, ry - 1, w - 10, rh - 1);
      let gx = x + 8;
      for (const id in tr.g) {
        const have = countItem(P.inv, id) >= tr.g[id];
        ctx.drawImage(this.icon(id), gx, ry + 4, 8, 8);
        text(tr.g[id] + ' ' + IT[id].n, gx + 11, ry + 5, have ? COL.ink : '#c98a7a', 1, 0, false);
        gx += 11 + textW(tr.g[id] + ' ' + IT[id].n) + 4;
      }
      text('>', x + 120, ry + 5, COL.dim, 1, 1, false);
      ctx.drawImage(this.icon(tr.o), x + 128, ry + 4, 8, 8);
      text((tr.n > 1 ? tr.n + ' ' : '') + IT[tr.o].n, x + 139, ry + 5, COL.ink, 1, 0, false);
      if (this.inRect(x + 124, ry, 80, rh)) this.tip = { item: tr.o };
      const done = tr.daily && G.stats.kunoHeart === G.day;
      if (this.btn(x + w - 46, ry + 1, 38, 14, done ? 'Morgen' : 'Tausch', { disabled: !ok })) this.trade(P, tr);
    });
  },
  blocking() { return this.inv || this.map || this.shop || this.chatOpen || Prog.open; },
};
export function isNightT() { return G.time < 0.22 || G.time > 0.79; }
void ARMORS; void OPAQ; void mixHex; void kp;
