'use strict';
// ============================================================
//  PECKVENTURE – Aufgaben (roter Faden durch das Abenteuer)
// ============================================================

const QUESTS = [
  { t: 'Picke 5 Holz von einem Baum', h: 'Linksklick auf einen Stamm', ok: P => countItem(P.inv, 'holz') >= 5, r: [['harz', 2]] },
  { t: 'Kralle dich an einem Stamm fest', h: 'Am Stamm W drücken', ok: () => Game.stats.climbed, r: [['larve', 2]] },
  { t: 'Stelle Fackeln her', h: 'Tab: Werkbank · Holz + Harz', ok: () => Game.stats.craft_fackel, r: [['beere', 4]] },
  { t: 'Lecke eine Larve aus Morschholz', h: 'Q auf einen grauen, toten Baum', ok: () => Game.stats.licked, r: [['larve', 3]] },
  { t: 'Baue eine Schlafhöhle', h: '10 Holz + 10 Laub, dann setzen', ok: () => Game.stats.nest, r: [['fackel', 6]] },
  { t: 'Finde 8 Bernstein', h: 'Unter der Erde im Stein', ok: P => countItem(P.inv, 'bernstein') >= 8 || P.beak >= 1, r: [['harz', 3]] },
  { t: 'Stelle den Bernsteinschnabel her', h: 'Werkbank: 8 Bernstein + 4 Harz', ok: P => P.beak >= 1, r: [['larvenbrei', 1]] },
  { t: 'Besiege die Borkenkäfer-Königin', h: 'Borkenköder an der Oberfläche benutzen', ok: () => Game.bosses.queen, r: [['herzwurzel', 1]] },
  { t: 'Schmiede den Eisenschnabel', h: 'Eisen liegt tief · Marder kommen nachts', ok: P => P.beak >= 2, r: [['fackel', 10]] },
  { t: 'Besiege Nachtschwinge', h: 'Mondfeder nachts benutzen', ok: () => Game.bosses.owl, r: [['larvenbrei', 2]] },
  { t: 'Finde eine Herzwurzel in den Höhlen', h: 'Rot leuchtende Wurzeln picken', ok: P => P.maxhp >= 120, r: [['beere', 6]] },
  { t: 'Besiege den Erdwurm-Koloss', h: 'Wurmköder tief unter der Erde', ok: () => Game.bosses.worm, r: [['kristall', 5]] },
  { t: 'Stelle den Kristallschnabel her', h: 'Kristall bricht nur der Eisenschnabel', ok: P => P.beak >= 3, r: [['larvenbrei', 2]] },
  { t: 'Besiege den Habichtkönig', h: 'Sturmfeder am Tag unter freiem Himmel', ok: () => Game.bosses.hawk, r: [] },
];

const Quests = {
  update(P) {
    if (Game.quest >= QUESTS.length) return;
    const q = QUESTS[Game.quest];
    if (!q.ok(P)) return;
    for (const [id, n] of q.r) { const left = addItem(P.inv, id, n); if (left) spawnDrop(id, left, P.x, P.y); }
    toast('Aufgabe erfüllt: ' + q.t, '#9ee07a');
    if (q.r.length) toast('Belohnung: ' + q.r.map(([id, n]) => n + ' ' + IT[id].n).join(', '), '#ffd76a');
    Snd.play('lvl');
    burst(P.x + P.w / 2, P.y + 4, '#ffd76a', 14, 1.8);
    Prog.gain(35 + Game.quest * 12);
    Game.quest++;
    Game.questFlash = 90;
  },
  draw(x, y) {
    if (Game.quest >= QUESTS.length) { text('Alle Aufgaben erfüllt!', x, y, '#ffd76a', 1, 0); return; }
    const q = QUESTS[Game.quest];
    const w = Math.max(textW(q.t), textW(q.h)) + 12;
    const fl = Game.questFlash > 0 ? Game.questFlash-- : 0;
    ctx.fillStyle = 'rgba(18,10,6,0.62)'; ctx.fillRect(x - 3, y - 3, w, 30);
    ctx.fillStyle = fl && (fl >> 3) % 2 ? '#9ee07a' : '#8a5a33'; ctx.fillRect(x - 3, y - 3, 1, 30);
    text('Aufgabe ' + (Game.quest + 1) + '/' + QUESTS.length, x + 2, y, '#ffd76a', 1, 0);
    text(q.t, x + 2, y + 9, '#f3e3c3', 1, 0);
    text(q.h, x + 2, y + 18, '#a8937a', 1, 0);
  },
};
