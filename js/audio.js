'use strict';
// ============================================================
//  PECKVENTURE – Klang: synthetische Effekte + prozedurale Musik
// ============================================================

const Snd = {
  ac: null, master: null, sfxG: null, musG: null, echo: null, noiseBuf: null,
  track: null, wantTrack: 'menu', nextStep: 0, step: 0, phrase: null, phraseRng: null, timer: 0,

  unlock() {
    if (this.ac) { if (this.ac.state === 'suspended') this.ac.resume(); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ac = new AC();
    } catch (e) { return; }
    const ac = this.ac;
    this.master = ac.createGain(); this.master.gain.value = 0.9;
    // Begrenzer: viele Klänge auf einmal verzerren nicht
    const cp = ac.createDynamicsCompressor(); cp.threshold.value = -14; cp.knee.value = 18; cp.ratio.value = 5; cp.attack.value = 0.003; cp.release.value = 0.18;
    this.master.connect(cp); cp.connect(ac.destination);
    this.sfxG = ac.createGain(); this.sfxG.connect(this.master);
    this.musG = ac.createGain(); this.musG.connect(this.master);
    // Nachhall aus berechneter Raumantwort: im Wald kurz, in Höhlen lang
    const rl = Math.floor(ac.sampleRate * 2.4), ir = ac.createBuffer(2, rl, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const a = ir.getChannelData(c); let lpv = 0; for (let i = 0; i < rl; i++) { const t = i / rl; lpv += (Math.random() * 2 - 1 - lpv) * (0.75 - t * 0.6); a[i] = lpv * Math.pow(1 - t, 3.2); } }
    const cv0 = ac.createConvolver(); cv0.buffer = ir; const cvOut = ac.createGain(); cvOut.gain.value = 0.9; cv0.connect(cvOut); cvOut.connect(this.master);
    this.revS = ac.createGain(); this.revS.gain.value = 0.08; this.sfxG.connect(this.revS); this.revS.connect(cv0);
    this.revM = ac.createGain(); this.revM.gain.value = 0.22; this.musG.connect(this.revM); this.revM.connect(cv0);
    // Echo für die Melodie – klingt nach Wald
    const d = ac.createDelay(1); d.delayTime.value = 0.33;
    const fb = ac.createGain(); fb.gain.value = 0.32;
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200;
    d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(this.musG);
    this.echo = d;
    const len = ac.sampleRate * 1;
    this.noiseBuf = ac.createBuffer(1, len, ac.sampleRate);
    const ch = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
    // Umgebung: Wind, Regen, Wasser als Dauerrauschen, dessen Lautstärke env() steuert
    this.ambG = ac.createGain(); this.ambG.connect(this.master); this.lay = {};
    const loop = (n, type, freq, q) => { const b = ac.createBufferSource(); b.buffer = this.noiseBuf; b.loop = true; b.playbackRate.value = 0.8 + Math.random() * 0.3; const fl = ac.createBiquadFilter(); fl.type = type; fl.frequency.value = freq; fl.Q.value = q; const g = ac.createGain(); g.gain.value = 0; b.connect(fl); fl.connect(g); g.connect(this.ambG); b.start(); this.lay[n] = { g: g.gain, f: fl.frequency }; };
    loop('wind', 'bandpass', 320, 0.6); loop('rain', 'highpass', 1800, 0.3); loop('drops', 'bandpass', 700, 0.5); loop('water', 'bandpass', 520, 0.9); loop('cave', 'lowpass', 110, 1.2);
    this.applyVol();
    this.timer = setInterval(() => this.schedule(), 40);
  },
  applyVol() {
    if (!this.ac) return;
    this.sfxG.gain.value = opts.sfx;
    this.musG.gain.value = opts.music * 0.55;
    if (this.ambG) this.ambG.gain.value = opts.sfx;
  },

  // Umgebung setzen (alle paar Bilder): wind, rain, water, cave 0..1, night, birds; fight 0..1 lässt Trommeln einsteigen
  env(e) {
    this.fight = e.fight || 0;
    if (!this.ac || !this.lay) return;
    const t = this.ac.currentTime, L = this.lay, cave = e.cave || 0;
    const gust = 0.6 + 0.4 * Math.sin(t * 0.23) * Math.sin(t * 0.61 + 1.3) + 0.2 * Math.sin(t * 1.7);
    const set = (p, v) => p.setTargetAtTime(v, t, 0.5);
    set(L.wind.g, 0.11 * (e.wind || 0) * gust); set(L.wind.f, 230 + 260 * gust + 500 * Math.max(0, (e.wind || 0) - 1));
    set(L.rain.g, 0.1 * (e.rain || 0)); set(L.drops.g, 0.09 * (e.rain || 0)); set(L.water.g, 0.12 * (e.water || 0)); set(L.water.f, 480 + 90 * Math.sin(t * 2.1)); set(L.cave.g, 0.3 * cave);
    set(this.revS.gain, 0.07 + cave * 0.42);
    if (opts.sfx <= 0) return;
    const r = Math.random();
    if (e.night && !cave && !(e.rain > 0.3) && r < 0.3) { const p = Math.random() * 1.6 - 0.8, b = 4100 + Math.random() * 500, n = 3 + (Math.random() * 3 | 0); this.at(0.5, p, () => { for (let i = 0; i < n; i++) this.tone(b, 0.03, 'sine', 0.02, b * 0.98, i * 0.055); }); }
    else if (e.birds && !cave && r < 0.075) this.playAt('song', 0.35 + Math.random() * 0.5, Math.random() * 1.8 - 0.9);
    else if (cave > 0.4 && r < 0.07) { const b = 900 + Math.random() * 900; this.at(0.8, Math.random() * 1.8 - 0.9, () => { this.tone(b, 0.07, 'sine', 0.05, b * 1.5); this.tone(b * 1.4, 0.05, 'sine', 0.02, b * 1.9, 0.05); }); }
  },
  // alles, was fn abspielt, mit Lautstärke und Richtung (-1 links .. 1 rechts)
  at(vol, pan, fn) {
    if (!this.ac) return;
    const g = this.ac.createGain(); g.gain.value = Math.max(0, Math.min(1, vol));
    if (this.ac.createStereoPanner) { const p = this.ac.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan || 0)); g.connect(p); p.connect(this.sfxG); } else g.connect(this.sfxG);
    this.out = g; try { fn(); } finally { this.out = null; }
  },
  playAt(n, vol, pan, p) { if (vol > 0.02) this.at(vol, pan, () => this.play(n, p)); },

  // --- Grundbausteine ---
  tone(f, dur, type, vol, slide, delay, dest) {
    if (!this.ac) return;
    const ac = this.ac, t = ac.currentTime + (delay || 0);
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'square'; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, slide), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.1, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest || this.out || this.sfxG);
    o.start(t); o.stop(t + dur + 0.02);
  },
  noise(dur, vol, freq, q, type, delay, dest) {
    if (!this.ac) return;
    const ac = this.ac, t = ac.currentTime + (delay || 0);
    const s = ac.createBufferSource(); s.buffer = this.noiseBuf;
    const f = ac.createBiquadFilter(); f.type = type || 'bandpass'; f.frequency.value = freq || 1000; f.Q.value = q || 1;
    const g = ac.createGain();
    g.gain.setValueAtTime(vol || 0.3, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest || this.out || this.sfxG);
    s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
  },

  // --- Effekte ---
  play(n, p) {
    if (!this.ac || opts.sfx <= 0) return;
    const r = Math.random();
    switch (n) {
      case 'peck': this.noise(0.035, 0.55, 1900 + r * 900, 4); this.tone(760 + r * 200, 0.03, 'square', 0.05, 420); break;
      case 'peckWood': this.noise(0.05, 0.6, 1100 + r * 400, 5); this.tone(520 + r * 80, 0.045, 'triangle', 0.18, 300); break;
      case 'clank': this.tone(1500, 0.09, 'square', 0.07, 1300); this.noise(0.06, 0.3, 4000, 3); break;
      case 'break': this.noise(0.14, 0.5, 700, 0.8, 'lowpass'); this.tone(180, 0.08, 'triangle', 0.15, 90); break;
      case 'step': if (p) this.noise(0.03, 0.12, 2400 + r * 800, 2); else this.noise(0.045, 0.09, 900 + r * 500, 0.7, 'lowpass'); break;
      case 'leaves': this.noise(0.2, 0.25, 3000, 0.6, 'highpass'); break;
      case 'hit': this.noise(0.07, 0.6, 700, 1.5); this.tone(240, 0.1, 'square', 0.12, 90); break;
      case 'hurt': this.tone(520, 0.22, 'sawtooth', 0.12, 140); this.noise(0.1, 0.3, 500); break;
      case 'flap': this.noise(0.13, 0.38, 420 + r * 100, 0.7, 'lowpass'); break;
      case 'jump': this.tone(330, 0.09, 'triangle', 0.13, 620); break;
      case 'pickup': this.tone(990, 0.05, 'square', 0.05); this.tone(1480, 0.07, 'square', 0.05, null, 0.05); break;
      case 'craft': [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.12, 'triangle', 0.13, null, i * 0.06)); break;
      case 'ui': this.tone(640, 0.04, 'triangle', 0.18, 520); this.noise(0.02, 0.2, 2500, 3); break;
      case 'uiHover': this.tone(900, 0.02, 'triangle', 0.05); break;
      case 'eat': for (let i = 0; i < 3; i++) this.noise(0.05, 0.35, 900 + i * 200, 2, 'bandpass', i * 0.09); break;
      case 'boom': this.tone(130, 0.5, 'sine', 0.5, 35); this.noise(0.4, 0.5, 300, 0.7, 'lowpass'); break;
      case 'roar': this.tone(90, 1.1, 'sawtooth', 0.22, 45); this.tone(95, 1.1, 'square', 0.1, 48); this.noise(1.0, 0.35, 350, 0.6, 'lowpass'); break;
      case 'hoot': this.tone(330, 0.35, 'sine', 0.3, 300); this.tone(310, 0.5, 'sine', 0.3, 260, 0.4); break;
      case 'screech': this.tone(1800, 0.5, 'sawtooth', 0.09, 900); this.noise(0.4, 0.2, 3000, 2); break;
      case 'kill': this.tone(420, 0.16, 'square', 0.08, 110); this.noise(0.1, 0.3, 1500, 1); break;
      case 'tongue': this.tone(1300, 0.07, 'sine', 0.12, 700); break;
      case 'place': this.noise(0.05, 0.45, 900, 2); this.tone(200, 0.05, 'triangle', 0.12, 140); break;
      case 'heal': [660, 880, 1100].forEach((f, i) => this.tone(f, 0.1, 'sine', 0.1, null, i * 0.05)); break;
      case 'lvl': [392, 523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.18, 'square', 0.06, null, i * 0.08)); break;
      case 'shot': this.noise(0.08, 0.3, 2500, 1.5); this.tone(900, 0.06, 'triangle', 0.05, 500); break;
      case 'dig': this.noise(0.12, 0.25, 250, 0.8, 'lowpass'); break;
      case 'win': [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => this.tone(f, 0.25, 'square', 0.07, null, i * 0.14)); break;
      case 'bird': {
        const base = 2600 + r * 900, n = 2 + Math.floor(r * 4);
        for (let i = 0; i < n; i++) this.tone(base + (i % 2) * 400, 0.07, 'sine', 0.035, base + 900, i * 0.11);
        break;
      }
      case 'owlFar': this.tone(300, 0.3, 'sine', 0.05, 280); this.tone(290, 0.45, 'sine', 0.05, 250, 0.45); break;
      case 'level': [392, 494, 587, 784, 988, 1175].forEach((f, i) => { this.tone(f, 0.4, 'triangle', 0.1, null, i * 0.07); this.tone(f * 2, 0.25, 'sine', 0.03, null, i * 0.07 + 0.02); }); this.noise(0.7, 0.06, 6000, 0.7, 'highpass', 0.35); break;
      case 'perk': [587, 740, 880].forEach((f, i) => this.tone(f, 0.22, 'triangle', 0.1, null, i * 0.05)); break;
      case 'discover': [[440, 0], [554, 0.14], [659, 0.28], [880, 0.46]].forEach(([f, d]) => { this.tone(f, 0.7, 'sine', 0.1, null, d); this.tone(f * 1.5, 0.5, 'triangle', 0.03, null, d); }); break;
      case 'dash': this.noise(0.18, 0.4, 900, 0.8, 'bandpass'); this.tone(500, 0.12, 'sine', 0.06, 900); break;
      case 'dive': this.noise(0.35, 0.25, 1600, 1.2); this.tone(900, 0.3, 'sine', 0.05, 300); break;
      case 'slam': this.tone(110, 0.4, 'sine', 0.55, 32); this.noise(0.25, 0.55, 420, 0.7, 'lowpass'); this.noise(0.1, 0.3, 2400, 1); break;
      case 'crit': this.noise(0.05, 0.5, 3200, 2); this.tone(1200, 0.1, 'square', 0.06, 500); this.tone(180, 0.12, 'triangle', 0.25, 80); break;
      case 'splash': this.noise(0.3, 0.35, 900, 0.6); this.noise(0.4, 0.15, 3500, 0.6, 'highpass', 0.05); break;
      case 'croak': this.tone(170, 0.16, 'sawtooth', 0.08, 120); this.tone(150, 0.2, 'sawtooth', 0.08, 100, 0.2); break;
      case 'trial': [196, 196, 262, 196].forEach((f, i) => { this.tone(f, 0.5, 'sawtooth', 0.06, null, i * 0.16); this.tone(f / 2, 0.3, 'sine', 0.3, f / 4, i * 0.16); }); break;
      case 'song': { // fünf verschiedene Vogelstimmen
        const k = Math.floor(Math.random() * 5), b = 2300 + r * 1300;
        if (k === 0) for (let i = 0; i < 3 + r * 3; i++) this.tone(b + (i % 2) * 500, 0.07, 'sine', 0.05, b + 900, i * 0.12);
        else if (k === 1) { this.tone(b, 0.22, 'sine', 0.05, b * 1.3); this.tone(b * 1.15, 0.3, 'sine', 0.05, b * 0.85, 0.28); }
        else if (k === 2) for (let i = 0; i < 9; i++) this.tone(b * (1.3 - i * 0.03), 0.04, 'sine', 0.045, b * (1.2 - i * 0.03), i * 0.05);
        else if (k === 3) { this.tone(780, 0.16, 'sine', 0.06, 760); this.tone(620, 0.24, 'sine', 0.06, 610, 0.24); }
        else for (let i = 0; i < 14; i++) this.noise(0.018, 0.25, 1500, 7, 'bandpass', i * 0.045);
        break;
      }
      case 'fail': this.tone(200, 0.12, 'square', 0.08, 120); break;
      // --- Tiere (p = Lautstärke 0..1 je nach Entfernung) ---
      case 'quail': { // dreisilbiger Ruf: kurz, lang ansteigend, kurz
        const v = 0.05 * (p || 1), b = 1900 + r * 200;
        this.tone(b, 0.06, 'sine', v, b * 1.05);
        this.tone(b * 1.1, 0.16, 'sine', v, b * 1.45, 0.12);
        this.tone(b * 1.2, 0.07, 'sine', v, b * 1.15, 0.34);
        break;
      }
      case 'squirrel': { // schnelles Keckern
        const v = 0.06 * (p || 1), n = 5 + Math.floor(r * 5);
        for (let i = 0; i < n; i++) { this.noise(0.025, v * 3, 3200 + r * 600, 6, 'bandpass', i * 0.055); this.tone(2600 + (i % 2) * 300, 0.02, 'square', v * 0.35, 2000, i * 0.055); }
        break;
      }
      case 'hedgehog': { // Schnüffeln und Grunzen
        const v = 0.14 * (p || 1);
        for (let i = 0; i < 3; i++) this.noise(0.07, v, 500 + r * 200, 1.5, 'bandpass', i * 0.12);
        this.tone(140 + r * 30, 0.08, 'triangle', v * 0.5, 110, 0.36);
        break;
      }
      case 'snail': this.noise(0.18, 0.05 * (p || 1), 300, 0.7, 'lowpass'); break;
      case 'quailHurt': this.tone(2600, 0.12, 'sine', 0.06 * (p || 1), 1500); break;
      case 'squirrelHurt': this.tone(3200, 0.1, 'square', 0.03 * (p || 1), 2000); this.tone(3000, 0.08, 'square', 0.03 * (p || 1), 1800, 0.09); break;
      case 'hedgehogHurt': this.tone(420, 0.14, 'sawtooth', 0.05 * (p || 1), 260); break;
      case 'snailHurt': this.noise(0.1, 0.1 * (p || 1), 400, 1, 'lowpass'); break;
    }
  },

  // --- Musik ---
  setTrack(n) { this.wantTrack = n; },
  TRACKS: {
    menu:  { bpm: 78, root: 62, prog: [[0, 'M'], [9, 'm'], [5, 'M'], [7, 'M']], scale: [0, 2, 4, 7, 9], dens: 0.42, inst: 'triangle', pad: 0.025, bass: 'sine', arp: 0.03 },
    day:   { bpm: 92, root: 60, prog: [[0, 'M'], [5, 'M'], [9, 'm'], [7, 'M']], scale: [0, 2, 4, 7, 9], dens: 0.5, inst: 'triangle', pad: 0.02, bass: 'sine', arp: 0.025 },
    night: { bpm: 68, root: 57, prog: [[0, 'm'], [8, 'M'], [3, 'M'], [10, 'M']], scale: [0, 3, 5, 7, 10], dens: 0.3, inst: 'sine', pad: 0.028, bass: 'sine', arp: 0.018 },
    cave:  { bpm: 60, root: 50, prog: [[0, 'm'], [0, 'm'], [3, 'M'], [10, 'M']], scale: [0, 2, 3, 7, 9], dens: 0.18, inst: 'sine', pad: 0.03, bass: 'sine', drip: true },
    snow:  { bpm: 74, root: 64, prog: [[0, 'M'], [7, 'M'], [9, 'm'], [5, 'M']], scale: [0, 2, 4, 7, 11], dens: 0.32, inst: 'sine', pad: 0.026, bass: 'sine', arp: 0.03 },
    moor:  { bpm: 66, root: 55, prog: [[0, 'm'], [5, 'M'], [0, 'm'], [10, 'M']], scale: [0, 2, 3, 7, 9], dens: 0.3, inst: 'triangle', pad: 0.028, bass: 'sine', drip: true },
    dunes: { bpm: 84, root: 57, prog: [[0, 'M'], [1, 'M'], [0, 'M'], [10, 'm']], scale: [0, 1, 4, 5, 7, 8, 10], dens: 0.5, inst: 'triangle', pad: 0.018, bass: 'sine', arp: 0.02 },
    cherry: { bpm: 80, root: 62, prog: [[0, 'M'], [9, 'm'], [2, 'm'], [7, 'M']], scale: [0, 2, 4, 7, 9], dens: 0.46, inst: 'sine', pad: 0.026, bass: 'sine', arp: 0.034 },
    glow:  { bpm: 70, root: 58, prog: [[0, 'M'], [2, 'M'], [9, 'm'], [5, 'M']], scale: [0, 2, 4, 6, 7, 9, 11], dens: 0.34, inst: 'sine', pad: 0.032, bass: 'sine', arp: 0.03, drip: true },
    boss:  { bpm: 138, root: 45, prog: [[0, 'm'], [0, 'm'], [8, 'M'], [10, 'M']], scale: [0, 3, 5, 7, 10], dens: 0.45, inst: 'square', pad: 0, bass: 'sawtooth', drums: true },
    victory: { bpm: 100, root: 60, prog: [[0, 'M'], [5, 'M'], [7, 'M'], [0, 'M']], scale: [0, 2, 4, 7, 9], dens: 0.6, inst: 'square', pad: 0.02, bass: 'sine', drums: true },
  },
  // Melodie mit Aufbau: ein Motiv, seine Antwort, eine Wiederholung und ein Schluss (A B A' C, acht Takte).
  // Betonte Töne liegen auf dem Akkord, dazwischen Schritte in der Tonleiter.
  makePhrase(tr) {
    const R = Math.random, scale = [];
    for (let o = 0; o < 3; o++) for (const x of tr.scale) scale.push(x + 12 * o);
    const near = (n, set) => { let b = set[0]; for (const x of set) if (Math.abs(x - n) < Math.abs(b - n)) b = x; return b; };
    const chord = i => { const [cr, q] = tr.prog[i % 4], out = []; for (let o = -1; o < 4; o++) for (const iv of [0, q === 'M' ? 4 : 3, 7]) out.push(cr + iv + 12 * o); return out; };
    const rhythm = () => { const r = []; for (let i = 0; i < 16; i += 2) if (i === 0 ? R() < 0.85 : R() < tr.dens * (i % 4 ? 0.8 : 1.25)) r.push(i); return r; };
    const shape = r => { let v = 0; return r.map(() => (v += [-2, -1, -1, 1, 1, 2, 3][Math.floor(R() * 7)], v)); };
    const rA = rhythm(), rB = rhythm(), sA = shape(rA), sB = shape(rB);
    const base = 12 + Math.floor(R() * 5);
    const bar = (r, sh, ci, lift, end) => {
      const out = new Array(16).fill(null), ch = chord(ci);
      r.forEach((st, i) => { const raw = base + lift + sh[i] * 1.8; out[st] = st % 8 === 0 || (end && i === r.length - 1) ? near(raw, ch) : near(raw, scale); });
      return out;
    };
    return [bar(rA, sA, 0, 0), bar(rB, sB, 1, 0), bar(rA, sA, 2, 2), bar(rB, sB, 3, 0, true), bar(rA, sA, 0, 0), bar(rB, sB, 1, 3), bar(rA, sA.map(v => -v), 2, 4), bar([0, 4, 8], [2, 1, 0], 3, 0, true)];
  },
  mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); },
  schedule() {
    if (!this.ac) return;
    const ac = this.ac;
    if (this.track !== this.wantTrack) {
      this.track = this.wantTrack; this.step = 0; this.nextStep = ac.currentTime + 0.1;
      this.phrase = null; this.phraseCount = 0;
    }
    const tr = this.TRACKS[this.track];
    if (!tr || opts.music <= 0) { this.nextStep = ac.currentTime + 0.1; return; }
    const sd = 60 / tr.bpm / 4;
    if (this.nextStep < ac.currentTime - 0.3) this.nextStep = ac.currentTime + 0.05;
    while (this.nextStep < ac.currentTime + 0.25) {
      const t = this.nextStep - ac.currentTime;
      const s = this.step % 16, b8 = Math.floor(this.step / 16) % 8, bar = b8 % 4;
      if (s === 0 && b8 === 0) {
        if (!this.phrase || this.phraseCount++ % 2 === 0) this.phrase = this.makePhrase(tr);
      }
      const [cr, cq] = tr.prog[bar];
      const root = tr.root + cr;
      const third = cq === 'M' ? 4 : 3;
      if (s === 0) {
        this.tone(this.mtof(root - 12), sd * 14, tr.bass, tr.drums ? 0.05 : 0.11, null, t, this.musG);
        if (tr.pad) for (const iv of [0, third, 7]) this.pad(this.mtof(root + iv), sd * 16, tr.pad, t);
      }
      // sanfte Begleitung: gebrochener Akkord, in der zweiten Hälfte dichter
      if (tr.arp && s % (b8 > 3 ? 2 : 4) === 2 - (b8 > 3 ? 2 : 0) && Math.random() < 0.8) this.pluck(this.mtof(root + 12 + [0, third, 7, 12, 7, third][(this.step >> 1) % 6]), 'sine', t, tr.arp, sd);
      // Kampf in der Nähe: Trommeln steigen ein
      if (!tr.drums && this.fight > 0.2) {
        const v = Math.min(1, this.fight);
        if (s % 8 === 0) this.tone(95, 0.2, 'sine', 0.3 * v, 42, t, this.musG);
        if (s % 8 === 6 || s === 11) this.tone(140, 0.12, 'sine', 0.16 * v, 70, t, this.musG);
        if (s % 4 === 2) this.noise(0.04, 0.05 * v, 3800, 1.2, 'bandpass', t, this.musG);
      }
      if (tr.drums) {
        if (s % 2 === 0) this.tone(this.mtof(root - 12 + (s % 8 === 6 ? 12 : 0)), sd * 1.6, 'sawtooth', 0.05, null, t, this.musG);
        if (s % 4 === 0) this.tone(120, 0.16, 'sine', 0.45, 40, t, this.musG);
        if (s % 8 === 4) this.noise(0.14, 0.22, 1800, 0.8, 'bandpass', t, this.musG);
        if (s % 2 === 1) this.noise(0.03, 0.08, 7000, 1, 'highpass', t, this.musG);
      } else if (s === 8) {
        this.tone(this.mtof(root - 12 + 7), sd * 6, tr.bass, 0.06, null, t, this.musG);
      }
      const n = this.phrase[b8][s];
      if (n != null) this.pluck(this.mtof(tr.root + n), tr.inst, t, tr.drums ? 0.035 : 0.07, sd);
      if (tr.drip && Math.random() < 0.05) this.tone(this.mtof(tr.root + 36 + pick(tr.scale)), 0.25, 'sine', 0.03, null, t, this.echo);
      this.nextStep += sd; this.step++;
    }
  },
  pluck(f, type, t, vol, sd) {
    const ac = this.ac, st = ac.currentTime + t;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, st);
    g.gain.exponentialRampToValueAtTime(vol, st + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, st + Math.max(0.3, sd * 3));
    o.connect(g); g.connect(this.musG); g.connect(this.echo);
    o.start(st); o.stop(st + sd * 3 + 0.4);
  },
  pad(f, dur, vol, t) {
    const ac = this.ac, st = ac.currentTime + t;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'triangle'; o.frequency.value = f; o.detune.value = Math.random() * 10 - 5;
    g.gain.setValueAtTime(0.0001, st);
    g.gain.linearRampToValueAtTime(vol, st + dur * 0.3);
    g.gain.linearRampToValueAtTime(0.0001, st + dur);
    o.connect(g); g.connect(this.musG);
    o.start(st); o.stop(st + dur + 0.05);
  },
};
