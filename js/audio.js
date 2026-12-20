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
    this.master = ac.createGain(); this.master.gain.value = 0.9; this.master.connect(ac.destination);
    this.sfxG = ac.createGain(); this.sfxG.connect(this.master);
    this.musG = ac.createGain(); this.musG.connect(this.master);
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
    this.applyVol();
    this.timer = setInterval(() => this.schedule(), 40);
  },
  applyVol() {
    if (!this.ac) return;
    this.sfxG.gain.value = opts.sfx;
    this.musG.gain.value = opts.music * 0.55;
  },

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
    o.connect(g); g.connect(dest || this.sfxG);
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
    s.connect(f); f.connect(g); g.connect(dest || this.sfxG);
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
    menu:  { bpm: 78, root: 62, prog: [[0, 'M'], [9, 'm'], [5, 'M'], [7, 'M']], scale: [0, 2, 4, 7, 9], dens: 0.38, inst: 'triangle', pad: 0.025, bass: 'sine' },
    day:   { bpm: 92, root: 60, prog: [[0, 'M'], [5, 'M'], [9, 'm'], [7, 'M']], scale: [0, 2, 4, 7, 9], dens: 0.5, inst: 'triangle', pad: 0.02, bass: 'sine' },
    night: { bpm: 68, root: 57, prog: [[0, 'm'], [8, 'M'], [3, 'M'], [10, 'M']], scale: [0, 3, 5, 7, 10], dens: 0.3, inst: 'sine', pad: 0.028, bass: 'sine' },
    cave:  { bpm: 60, root: 50, prog: [[0, 'm'], [0, 'm'], [3, 'M'], [10, 'M']], scale: [0, 2, 3, 7, 9], dens: 0.18, inst: 'sine', pad: 0.03, bass: 'sine', drip: true },
    boss:  { bpm: 138, root: 45, prog: [[0, 'm'], [0, 'm'], [8, 'M'], [10, 'M']], scale: [0, 3, 5, 7, 10], dens: 0.45, inst: 'square', pad: 0, bass: 'sawtooth', drums: true },
    victory: { bpm: 100, root: 60, prog: [[0, 'M'], [5, 'M'], [7, 'M'], [0, 'M']], scale: [0, 2, 4, 7, 9], dens: 0.6, inst: 'square', pad: 0.02, bass: 'sine', drums: true },
  },
  makePhrase(tr) {
    const rng = Math.random;
    const notes = [];
    for (let o = 0; o < 2; o++) for (const s of tr.scale) notes.push(12 + o * 12 + s);
    let idx = 4 + Math.floor(rng() * 3);
    const bars = [];
    for (let b = 0; b < 4; b++) {
      const bar = new Array(16).fill(null);
      for (let s = 0; s < 16; s += 2) {
        if (rng() < tr.dens || (s === 0 && rng() < 0.7)) {
          idx = clamp(idx + Math.floor(rng() * 5) - 2, 0, notes.length - 1);
          bar[s] = notes[idx];
          if (rng() < 0.15 && s + 1 < 16) bar[s + 1] = notes[clamp(idx + 1, 0, notes.length - 1)];
        }
      }
      bars.push(bar);
    }
    return bars;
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
      const s = this.step % 16, bar = Math.floor(this.step / 16) % 4;
      if (s === 0 && bar === 0) {
        if (!this.phrase || this.phraseCount++ % 2 === 0) this.phrase = this.makePhrase(tr);
      }
      const [cr, cq] = tr.prog[bar];
      const root = tr.root + cr;
      const third = cq === 'M' ? 4 : 3;
      if (s === 0) {
        this.tone(this.mtof(root - 12), sd * 14, tr.bass, tr.drums ? 0.05 : 0.11, null, t, this.musG);
        if (tr.pad) for (const iv of [0, third, 7]) this.pad(this.mtof(root + iv), sd * 16, tr.pad, t);
      }
      if (tr.drums) {
        if (s % 2 === 0) this.tone(this.mtof(root - 12 + (s % 8 === 6 ? 12 : 0)), sd * 1.6, 'sawtooth', 0.05, null, t, this.musG);
        if (s % 4 === 0) this.tone(120, 0.16, 'sine', 0.45, 40, t, this.musG);
        if (s % 8 === 4) this.noise(0.14, 0.22, 1800, 0.8, 'bandpass', t, this.musG);
        if (s % 2 === 1) this.noise(0.03, 0.08, 7000, 1, 'highpass', t, this.musG);
      } else if (s === 8) {
        this.tone(this.mtof(root - 12 + 7), sd * 6, tr.bass, 0.06, null, t, this.musG);
      }
      const n = this.phrase[bar][s];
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
