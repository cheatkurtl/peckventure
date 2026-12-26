'use strict';
// ============================================================
//  PECKVENTURE – Launcher (Desktop-Version)
// ============================================================

const Launcher = {
  cfg: { fullscreen: true, width: 1280, height: 720, mode: '3d' },
  sizes: [[1280, 720], [1600, 900], [1920, 1080], [1024, 640]],
  news: [
    ['Version 3.2.1 - Dreimal so lange fliegen', '#ffd76a'],
    ['Neue 3D-Scans, viermal so fein', '#f3e3c3'],
    ['Fels, Rinde und Boden mit Tiefe', '#f3e3c3'],
    ['Specht und Tiere neu modelliert', '#f3e3c3'],
    ['Scharfes Bild auch auf alten PCs', '#f3e3c3'],
    ['· Stufen, 17 Talente, Aufträge (K)', '#a8937a'],
    ['· Rolle (R), Sturzflug (C)', '#a8937a'],
    ['· Leuchtwald, Dünen, Kirschhain', '#a8937a'],
    ['· Ruinen, Pyramiden, Nestriesen', '#a8937a'],
    ['· Klettern, Gleiten, Tauchen', '#a8937a'],
    ['· 4 Bosse mit zweiter Phase', '#a8937a'],
    ['· Regen, Gewitter und Schnee', '#a8937a'],
    ['· Kuno der Kleiber handelt in 3D', '#a8937a'],
    ['· Viele Erfolge, 14 Aufgaben', '#a8937a'],
    ['Natürlichere Farben und Licht', '#9ee07a'],
  ],
  starting: 0,

  async boot() {
    resize();
    // Zuerst Einstellungen und Update-Suche: Selbst wenn die Kulisse einmal nicht lädt, bleibt das Update erreichbar
    if (window.peckDesktop) { try { Object.assign(this.cfg, await window.peckDesktop.getCfg()); } catch (e) {} }
    if (this.cfg.updates !== false) this.checkUpdate(); else this.upd = { state: 'off' };
    World.buildAtlas(); Sky.init(); UI.initHUD();
    Game.spr = buildPecker();
    Main.cursor = spriteFromMap(['K.....', 'KK....', 'KWK...', 'KWWK..', 'KWWWK.', 'KWWKKK', 'KKWK..', '..KK..'], { K: '#1a0c06', W: '#f3e3c3' });
    Main.readInfo();
    // solange der Launcher offen ist, alle 10 Minuten erneut nachsehen
    setInterval(() => { const st = this.upd && this.upd.state; if (this.cfg.updates !== false && (st === 'current' || st === 'offline')) this.checkUpdate(true); }, 10 * 60 * 1000);
    Snd.setTrack('menu');
    let last = performance.now(), acc = 0;
    const loop = now => {
      this.frames = (this.frames || 0) + 1;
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
    // Update-Prüfung (fragt nur GitHub nach der neuesten Version) - abschaltbar
    const autoUpd = this.cfg.updates !== false;
    text('Updates', rx + 10, ry + 84, '#a8937a');
    if (UI.btn(rx + 70, ry + 81, 90, 13, autoUpd ? 'Automatisch' : 'Aus')) {
      this.cfg.updates = !autoUpd;
      if (window.peckDesktop && window.peckDesktop.setCfg) window.peckDesktop.setCfg({ updates: this.cfg.updates });
      if (this.cfg.updates) this.checkUpdate(); else this.upd = { state: 'off' };
    }
    if (UI.btn(rx + 10, ry + 98, rw - 20, 13, 'Spielstand-Ordner öffnen') && window.peckDesktop) window.peckDesktop.openSaves();
    const info = Main.info;
    text(info ? 'Spielstand: Tag ' + info.day + ' · Bosse ' + info.bosses + '/4' : 'Noch kein Spielstand', rx + rw / 2, ry + 117, info ? '#9ee07a' : '#7a6a58', 1, 1);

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
    this.drawUpdate(rx, ry + 140, rw);
    text('v' + (this.version || '2.1') + ' · Windows & Linux', VW - 8, VH - 10, 'rgba(255,233,192,0.6)', 1, 2, false);
    if (mouse.x >= 0) ctx.drawImage(Main.cursor, Math.round(mouse.x), Math.round(mouse.y));
  },
  // ---------- Update-Prüfung ----------
  upd: null, version: '',
  async checkUpdate(quiet) {
    const D = window.peckDesktop;
    if (!D || !D.checkUpdate) return;
    try { this.version = await D.version(); } catch (e) {}
    if (this.upd && this.upd.state === 'checking') return;
    if (!quiet) this.upd = { state: 'checking' };
    if (!this.listening) {
      this.listening = true;
      if (D.onUpdateProgress) D.onUpdateProgress(p => { if (this.upd) this.upd.prog = p; });
      if (D.onUpdateState) D.onUpdateState(st => { if (this.upd) this.upd.state = st; });
    }
    const r = await D.checkUpdate();
    if (r.error) this.upd = { state: 'offline' };
    else if (r.available) {
      this.upd = { state: 'available', latest: r.latest, notes: r.notes };
      if (r.auto) this.installUpdate(); // nur für automatische Tests
    } else this.upd = { state: 'current' };
  },
  async installUpdate() {
    const D = window.peckDesktop;
    this.upd.state = 'loading'; this.upd.prog = 0;
    const r = await D.installUpdate();
    if (!r.ok) this.upd = { state: 'failed', latest: this.upd.latest, err: r.error };
    else if (r.installing) this.upd.state = 'installing';
    else this.upd.state = r.folder ? 'downloaded' : 'opened';
  },
  drawUpdate(x, y, w) {
    const u = this.upd;
    if (!u) return;
    if (u.state === 'off') { if (UI.btn(x + 30, y - 3, w - 60, 13, 'Jetzt nach Updates suchen')) this.checkUpdate(); return; }
    if (u.state === 'checking') { text('Suche nach Updates...', x + w / 2, y, '#a8937a', 1, 1); return; }
    if (u.state === 'current' || u.state === 'offline') {
      text(u.state === 'current' ? 'Peckventure ist aktuell' : 'Update-Prüfung nicht möglich (offline?)', x + w / 2, y - 3, u.state === 'current' ? '#9ee07a' : '#7a6a58', 1, 1);
      if (UI.btn(x + 50, y + 8, w - 100, 12, 'Nochmal suchen')) this.checkUpdate();
      return;
    }
    // Update-Hinweis als eigenes Feld
    const bh = 40, by = y - 4;
    const pulse = 0.5 + 0.5 * Math.sin(Main.menuT * 0.08);
    ctx.fillStyle = '#120a06'; ctx.fillRect(x - 2, by - 2, w + 4, bh + 4);
    ctx.fillStyle = mixHex('#2d5a1e', '#3c7a26', u.state === 'available' ? pulse : 0); ctx.fillRect(x, by, w, bh);
    ctx.fillStyle = '#9ee07a'; ctx.fillRect(x, by, w, 1);
    text('Neue Version ' + u.latest + ' verfügbar!', x + w / 2, by + 5, '#e9ffd8', 1, 1, '#0c1a06');
    if (u.state === 'available' || u.state === 'failed') {
      if (UI.btn(x + 8, by + 20, w - 16, 14, u.state === 'failed' ? 'Nochmal versuchen' : 'Jetzt aktualisieren')) { Snd.play('craft'); this.installUpdate(); }
      if (u.state === 'failed') text('Fehler: ' + String(u.err).slice(0, 30), x + w / 2, by + bh + 4, '#ff8a7a', 1, 1);
    } else if (u.state === 'loading') {
      ctx.fillStyle = '#0c1a06'; ctx.fillRect(x + 8, by + 22, w - 16, 10);
      ctx.fillStyle = '#9ee07a'; ctx.fillRect(x + 9, by + 23, Math.round((w - 18) * (u.prog || 0)), 8);
      text('Lädt... ' + Math.round((u.prog || 0) * 100) + ' %', x + w / 2, by + 24, '#e9ffd8', 1, 1, '#0c1a06');
    } else if (u.state === 'installing') {
      const dots = '.'.repeat(1 + (Math.floor(Main.menuT / 20) % 3));
      text('Wird installiert' + dots, x + w / 2, by + 20, '#e9ffd8', 1, 1);
      text('Peckventure startet gleich neu', x + w / 2, by + 29, '#b8e0a0', 1, 1);
    }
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
