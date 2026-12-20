'use strict';
// ============================================================
//  PECKVENTURE – Launcher (Desktop-Version)
// ============================================================

const Launcher = {
  cfg: { fullscreen: true, width: 1280, height: 720, mode: '3d' },
  sizes: [[1280, 720], [1600, 900], [1920, 1080], [1024, 640]],
  news: [
    ['Version 2.0.2 - viel schneller', '#ffd76a'],
    ['3x weniger Grafikspeicher, kein Ruckeln', '#f3e3c3'],
    ['Grafikstufen, FPS-Anzeige (F3), Auto-Auflösung', '#f3e3c3'],
    ['· Bäume an der Wurzel fällen', '#a8937a'],
    ['· Klettern rund um den Stamm, Gleiten, Tauchen', '#a8937a'],
    ['· 4 Bosse mit zweiter Phase', '#a8937a'],
    ['· Regen, Gewitter und Schnee', '#a8937a'],
    ['· Kuno der Kleiber handelt in 3D', '#a8937a'],
    ['· 18 Erfolge, 14 Aufgaben', '#a8937a'],
    ['· Die 2D-Version bleibt spielbar', '#a8937a'],
  ],
  starting: 0,

  async boot() {
    resize();
    World.buildAtlas(); Sky.init(); UI.initHUD();
    Game.spr = buildPecker();
    Main.cursor = spriteFromMap(['K.....', 'KK....', 'KWK...', 'KWWK..', 'KWWWK.', 'KWWKKK', 'KKWK..', '..KK..'], { K: '#1a0c06', W: '#f3e3c3' });
    Main.readInfo();
    if (window.peckDesktop) { try { Object.assign(this.cfg, await window.peckDesktop.getCfg()); } catch (e) {} }
    Snd.setTrack('menu');
    let last = performance.now(), acc = 0;
    const loop = now => {
      acc += Math.min(100, now - last); last = now;
      const edges = { lp: mouse.lp, rp: mouse.rp };
      let steps = 0;
      while (acc >= 1000 / 60 && steps < 4) { Main.menuT++; acc -= 1000 / 60; steps++; }
      if (steps) { Object.assign(mouse, edges); this.draw(); endInput(); }
      else { mouse.lp = mouse.rp = false; this.draw(); Object.assign(mouse, edges); }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  },

  draw() {
    ctx.imageSmoothingEnabled = false;
    Main.drawMenuScene();
    // Fensterleiste
    ctx.fillStyle = 'rgba(18,10,6,0.75)'; ctx.fillRect(0, 0, VW, 13);
    ctx.drawImage(UI.icon('larve'), 4, 3, 8, 8);
    text('Peckventure Launcher', 16, 3, '#f3e3c3', 1, 0);
    if (this.winBtn(VW - 13, '×')) window.peckDesktop ? window.peckDesktop.quit() : null;
    if (this.winBtn(VW - 26, '-')) window.peckDesktop && window.peckDesktop.minimize();

    // Logo
    const sc = 4;
    if (Main.logoSc !== sc) { Main.logo = Main.makeLogo(sc); Main.logoSc = sc; }
    const lx = 14, ly = 30;
    ctx.drawImage(Main.logo, lx, ly + Math.round(Math.sin(Main.menuT * 0.02) * 1.5));
    text('Ein Specht-Abenteuer', lx + 4, ly + Main.logo.height + 2, '#ffe9c0', 1, 0, '#2a1208');

    // Neuigkeiten
    const nx = 14, ny = ly + Main.logo.height + 24, nw = 214, nh = this.news.length * 10 + 12;
    UI.panel(nx, ny, nw, nh, 'Neuigkeiten');
    this.news.forEach(([t, c], i) => text(t, nx + 8, ny + 8 + i * 10, c, 1, 0));

    // Rechte Spalte
    const rw = 170, rx = VW - rw - 14, ry = 30;
    UI.panel(rx, ry, rw, 128, 'Einstellungen');
    // Spielversion wählen
    const my = VH - 34 - 26 - 24;
    text('Version', rx + 10, my + 3, '#a8937a');
    if (UI.btn(rx + 60, my, 50, 14, '3D', { disabled: false }) ) this.cfg.mode = '3d';
    if (UI.btn(rx + 114, my, 50, 14, '2D')) this.cfg.mode = '2d';
    ctx.fillStyle = '#ffd76a'; ctx.fillRect(this.cfg.mode === '2d' ? rx + 114 : rx + 60, my + 15, 50, 2);
    text('Anzeige', rx + 10, ry + 12, '#a8937a');
    if (UI.btn(rx + 70, ry + 9, 90, 13, this.cfg.fullscreen ? 'Vollbild' : 'Fenster')) this.cfg.fullscreen = !this.cfg.fullscreen;
    text('Fenster', rx + 10, ry + 30, this.cfg.fullscreen ? '#5a4a3a' : '#a8937a');
    if (UI.btn(rx + 70, ry + 27, 90, 13, this.cfg.width + 'x' + this.cfg.height, { disabled: this.cfg.fullscreen })) {
      const i = this.sizes.findIndex(s => s[0] === this.cfg.width && s[1] === this.cfg.height);
      const n = this.sizes[(i + 1) % this.sizes.length]; this.cfg.width = n[0]; this.cfg.height = n[1];
    }
    text('Musik', rx + 10, ry + 49, '#a8937a'); opts.music = UI.slider(rx + 70, ry + 51, 90, opts.music, 'lm');
    text('Effekte', rx + 10, ry + 65, '#a8937a'); opts.sfx = UI.slider(rx + 70, ry + 67, 90, opts.sfx, 'ls');
    Snd.applyVol();
    if (UI.btn(rx + 10, ry + 84, rw - 20, 13, 'Spielstand-Ordner öffnen') && window.peckDesktop) window.peckDesktop.openSaves();
    const info = Main.info;
    text(info ? 'Spielstand: Tag ' + info.day + ' · Bosse ' + info.bosses + '/4' : 'Noch kein Spielstand', rx + rw / 2, ry + 108, info ? '#9ee07a' : '#7a6a58', 1, 1);

    // Großer Spielen-Knopf
    const bw = rw, bh = 34, bx = rx, by = VH - bh - 26;
    const hov = UI.inRect(bx, by, bw, bh) && !this.starting;
    const glow = 0.5 + 0.5 * Math.sin(Main.menuT * 0.06);
    ctx.fillStyle = '#120a06'; ctx.fillRect(bx - 2, by - 2, bw + 4, bh + 4);
    ctx.fillStyle = hov ? '#f2b040' : mixHex('#c8761e', '#e8902c', glow); ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = '#ffe9a0'; ctx.fillRect(bx, by, bw, 2);
    ctx.fillStyle = '#8a3e10'; ctx.fillRect(bx, by + bh - 3, bw, 3);
    text(this.starting ? 'Startet...' : 'Spielen ' + (this.cfg.mode === '2d' ? '2D' : '3D'), bx + bw / 2, by + 10, hov ? '#2a0e04' : '#3a1606', 2, 1, 'rgba(255,240,200,0.5)');
    if (hov && mouse.lp) {
      Snd.play('craft'); this.starting = 1; saveOpts();
      setTimeout(() => { if (window.peckDesktop) window.peckDesktop.play(this.cfg); else location.href = this.cfg.mode === '2d' ? 'index.html' : 'peck3d.html'; }, 250);
    }
    text('v2.0.2 · Windows & Linux', VW - 8, VH - 10, 'rgba(255,233,192,0.6)', 1, 2, false);
    if (mouse.x >= 0) ctx.drawImage(Main.cursor, Math.round(mouse.x), Math.round(mouse.y));
  },
  winBtn(x, label) {
    const hov = UI.inRect(x, 1, 12, 11);
    ctx.fillStyle = hov ? (label === '×' ? '#c0392b' : '#5a3820') : 'rgba(0,0,0,0)'; ctx.fillRect(x, 1, 12, 11);
    if (label === '×') { ctx.fillStyle = '#f3e3c3'; for (let i = 0; i < 5; i++) { ctx.fillRect(x + 4 + i, 4 + i, 1, 1); ctx.fillRect(x + 8 - i, 4 + i, 1, 1); } }
    else { ctx.fillStyle = '#f3e3c3'; ctx.fillRect(x + 3, 8, 6, 1); }
    return hov && mouse.lp;
  },
};
Launcher.boot();
