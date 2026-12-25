'use strict';
// ============================================================
//  PECKVENTURE – Erfolge (gelten für alle Welten)
// ============================================================

const ACH = [
  { id: 'pick', n: 'Erster Pick', d: 'Picke deinen ersten Block ab.', ok: s => s.broke >= 1 },
  { id: 'wood', n: 'Holzwurm', d: 'Picke 150 Holzblöcke.', ok: s => s.wood >= 150 },
  { id: 'night', n: 'Nachtschwärmer', d: 'Überstehe deine erste Nacht.', ok: s => s.days >= 1 },
  { id: 'deep', n: 'Tiefbohrer', d: 'Erreiche 150 Meter Tiefe.', ok: s => s.depth >= 150 },
  { id: 'nest', n: 'Nesträuber', d: 'Plündere 10 Vogelnester.', ok: s => s.nests >= 10 },
  { id: 'drum', n: 'Trommelwirbel', d: 'Besiege 10 Gegner mit der Schockwelle.', ok: s => s.drumKills >= 10 },
  { id: 'tongue', n: 'Lange Zunge', d: 'Triff 25 Mal mit der Zunge.', ok: s => s.tongue >= 25 },
  { id: 'eat', n: 'Feinschmecker', d: 'Iss 40 Mal etwas Leckeres.', ok: s => s.eaten >= 40 },
  { id: 'hunt', n: 'Waldwächter', d: 'Besiege 100 Gegner.', ok: () => Game.kills >= 100 },
  { id: 'heart', n: 'Großes Herz', d: 'Erreiche 200 maximales Leben.', ok: () => Game.P.maxhp >= 200 },
  { id: 'queen', n: 'Königsmörder', d: 'Besiege die Borkenkäfer-Königin.', ok: () => Game.bosses.queen },
  { id: 'owl', n: 'Lichtbringer', d: 'Besiege Nachtschwinge.', ok: () => Game.bosses.owl },
  { id: 'worm', n: 'Wurmfänger', d: 'Besiege den Erdwurm-Koloss.', ok: () => Game.bosses.worm },
  { id: 'hawk', n: 'Herr der Lüfte', d: 'Besiege den Habichtkönig.', ok: () => Game.bosses.hawk },
  { id: 'star', n: 'Sternschnabel', d: 'Stelle den Sternschnabel her.', ok: () => Game.P.beak >= 4 },
  { id: 'build', n: 'Baumeister', d: 'Setze 200 Blöcke.', ok: s => s.placed >= 200 },
  { id: 'trade', n: 'Handelsvogel', d: 'Tausche 10 Mal bei Kuno.', ok: s => s.traded >= 10 },
  { id: 'fish', n: 'Zungenangler', d: 'Angle 10 Fische mit der Zunge.', ok: s => s.fish >= 10 },
  { id: 'slam', n: 'Fallbeil', d: 'Triff 25 Mal mit dem Sturzflug.', ok: s => s.slams >= 25 },
  { id: 'dodge', n: 'Nicht erwischt', d: 'Weiche 20 Treffern mit der Rolle aus.', ok: s => s.dodged >= 20 },
  { id: 'elite', n: 'Alphajäger', d: 'Besiege 5 Alpha-Tiere.', ok: s => s.elites >= 5 },
  { id: 'trial', n: 'Geprüft', d: 'Bestehe 3 Prüfungen am Trommelstein.', ok: s => s.trials >= 3 },
  { id: 'explore', n: 'Weltenbummler', d: 'Entdecke 10 Bauwerke.', ok: s => s.structs >= 10 },
  { id: 'biomes', n: 'Alle Lüfte', d: 'Besuche alle neun Gebiete.', ok: s => s.prog && s.prog.found && [0, 1, 2, 3, 4, 5, 6, 7, 8].every(b => s.prog.found['b' + b]) },
  { id: 'lvl10', n: 'Trommler', d: 'Erreiche Stufe 10.', ok: s => s.prog && s.prog.lvl >= 10 },
  { id: 'lvl25', n: 'Altmeister', d: 'Erreiche Stufe 25.', ok: s => s.prog && s.prog.lvl >= 25 },
  { id: 'sleep', n: 'Siebenschläfer', d: 'Verschlafe 3 Nächte in deiner Schlafhöhle.', ok: s => s.slept >= 3 },
];

const Ach = {
  got: {}, pop: [],
  load() { try { this.got = JSON.parse(lsGet('peckventure_ach') || '{}'); } catch (e) { this.got = {}; } },
  stat(k, n) { Game.stats[k] = (Game.stats[k] || 0) + (n == null ? 1 : n); },
  max(k, v) { if (!(Game.stats[k] >= v)) Game.stats[k] = v; },
  check() {
    const s = Game.stats;
    for (const a of ACH) {
      if (this.got[a.id]) continue;
      let ok = false; try { ok = !!a.ok(s); } catch (e) {}
      if (ok) {
        this.got[a.id] = Date.now();
        lsSet('peckventure_ach', JSON.stringify(this.got));
        this.pop.push({ a, t: 260 });
        Snd.play('win');
      }
    }
  },
  count() { return ACH.filter(a => this.got[a.id]).length; },
  drawPopups() {
    if (!this.pop.length) return;
    const p = this.pop[0];
    p.t--;
    const slide = Math.min(1, (260 - p.t) / 15, p.t / 15);
    const w = Math.max(120, textW(p.a.n) + 34), h = 26;
    const x = Math.round(VW - (w + 6) * slide), y = 112;
    ctx.fillStyle = '#1e120c'; ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
    ctx.fillStyle = '#3a2618'; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#ffd76a'; ctx.fillRect(x, y, w, 1);
    this.trophy(x + 5, y + 5, true);
    text('Erfolg!', x + 24, y + 5, '#ffd76a', 1, 0);
    text(p.a.n, x + 24, y + 15, '#f3e3c3', 1, 0);
    if (p.t <= 0) this.pop.shift();
  },
  trophy(x, y, on) {
    ctx.fillStyle = on ? '#ffd76a' : '#4a3a2c';
    ctx.fillRect(x + 2, y, 10, 6); ctx.fillRect(x + 4, y + 6, 6, 2); ctx.fillRect(x + 6, y + 8, 2, 4); ctx.fillRect(x + 3, y + 12, 8, 3);
    ctx.fillRect(x, y + 1, 2, 4); ctx.fillRect(x + 12, y + 1, 2, 4);
    ctx.fillStyle = on ? '#fff3c0' : '#5a4a3a'; ctx.fillRect(x + 4, y + 1, 2, 3);
  },
  drawScreen() {
    const cols = VW >= 420 ? 2 : 1, rows = Math.ceil(ACH.length / cols);
    const cw = Math.floor(Math.min(240, (VW - 24) / cols)), w = cw * cols + 16, rh = Math.min(22, Math.floor((VH - 62) / rows)), h = rows * rh + 36;
    const x = Math.round(VW / 2 - w / 2), y = Math.round(Math.max(24, VH / 2 - h / 2));
    UI.panel(x, y, w, h, 'Erfolge ' + this.count() + '/' + ACH.length);
    ACH.forEach((a, i) => {
      const ax = x + 8 + (i % cols) * cw, ay = y + 10 + Math.floor(i / cols) * rh, on = !!this.got[a.id];
      this.trophy(ax, ay + 1, on);
      text(a.n, ax + 19, ay + 1, on ? '#ffd76a' : '#8a7a68', 1, 0);
      if (rh >= 18) text(a.d, ax + 19, ay + 10, on ? '#c9b8a0' : '#6a5a48', 1, 0, false);
    });
    return UI.btn(VW / 2 - 40, y + h - 20, 80, 13, 'Zurück') || kp.Escape;
  },
};
Ach.load();
