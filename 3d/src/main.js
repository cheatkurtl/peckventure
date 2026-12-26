// ============================================================
//  PECKVENTURE 3D – Hauptprogramm
// ============================================================
/* global T, cv, ctx, VW, VH, resize, text, textW, wrapText, keys, kp, mouse, endInput, Snd, opts, saveOpts, clamp, rnd, pick,
   IT, BEAKS, ARMORS, WINGS, UPG, AIR, LEAVES, GRASS, TALLGRASS, SLEEPNEST, spriteFromMap, Prog, AMBER, IRON, CRYSTAL */
import * as THREE from 'three';
import './blocks.js';
import { World, WY, SEA, BIOMES, STRUCT } from './world.js';
import { RT, WATER, OPAQ, CHEST, CAMPFIRE } from './blocks.js';
import { R } from './render.js';
import { texCanvas, TEX_NAMES } from './textures.js';
import { G, addItem, countItem, toast, titleCard, floatText, Parts, stat, statMax } from './state.js';
import { newPlayer, attachModel, playerUpdate, playerVisual, updateCamera, respawn, look, cam, breakBlock, killPlayer, hungerUpdate } from './player.js';
import { spawnEnemy, enemyUpdate, spawnTick, spawnDrop, dropsUpdate, lootNest, projsUpdate, drumShock, hurtEnemy, NPC, removeEnemy, slam, startTrial, trialUpdate, makeElite } from './enemies.js';
import { trySummon, BOSS_INFO } from './bosses.js';
import { UI, COL, QUESTS, questsUpdate, Ach, ACH3, isNightT } from './ui3.js';
import { Menu3D, refreshMenuTextures } from './menu.js';
import { Photos } from './photopack.js';
import { TexPacks, makeTemplate, sheetToTextures, imageToTexture } from './texpacks.js';
import { SHADER_PACKS, ShaderPacks } from './shaderpacks.js';
import { AnimalSync } from './animalsync.js';
import { MP, MP_PORT, LanScan } from './mp.js';
import { Debug, Commands, takeScreenshot, setMode, allItems } from './sandbox.js';

// ---------- Texteingabe (Name, Adresse, Chat) ----------
const TextIn = {
  field: null, val: {}, max: { chat: 100, name: 16, addr: 40, srv: 24, seed: 20 }, enter: null, esc: null,
  focus(k) { this.field = k; this.enter = this.esc = null; },
  draw(x, y, w, k, ph) {
    const foc = this.field === k, v = this.val[k] || '';
    ctx.fillStyle = COL.wood0; ctx.fillRect(x - 1, y - 1, w + 2, 15);
    ctx.fillStyle = foc ? '#2a1a10' : '#1e130c'; ctx.fillRect(x, y, w, 13);
    if (v) text(v + (foc && (Date.now() >> 9) % 2 ? '_' : ''), x + 4, y + 3, COL.ink, 1, 0);
    else text(foc ? '_' : ph, x + 4, y + 3, '#6a5a48', 1, 0);
    if (mouse.lp) {
      if (mouse.x >= x && mouse.x < x + w && mouse.y >= y && mouse.y < y + 13) {
        if (Touch.active && typeof prompt === 'function') { mouse.l = false; const r = prompt(ph, v); if (r != null) this.val[k] = r.slice(0, this.max[k] || 24); if (k === 'chat') this.enter = 'chat'; }
        else this.focus(k);
      } else if (foc && k !== 'chat') this.field = null;
    }
  },
};
addEventListener('keydown', e => {
  const k = TextIn.field;
  if (!k) { if (e.key === '/' && Main.state === 'game') Main.wantSlash = true; return; }
  let v = TextIn.val[k] || '';
  if (e.key === 'Backspace') { v = v.slice(0, -1); e.preventDefault(); }
  else if (e.key === 'Enter') TextIn.enter = k;
  else if (e.key === 'Escape') TextIn.esc = k;
  else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v') { navigator.clipboard && navigator.clipboard.readText().then(t => { TextIn.val[k] = ((TextIn.val[k] || '') + t.trim()).slice(0, TextIn.max[k] || 24); }).catch(() => {}); }
  else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { if (k === 'chat') { const h = Commands.recall(e.key === 'ArrowUp' ? -1 : 1); if (h != null) v = h; } e.preventDefault(); }
  else if (e.key.length === 1 && v.length < (TextIn.max[k] || 24)) { v += e.key; e.preventDefault(); }
  TextIn.val[k] = v;
});

const VERSION = '3.2.0';
const DESKTOP = !!window.peckDesktop;
// Welt öffnen: am PC über den Desktop-Prozess, am Handy über das native PeckNet-Plugin
const HostNet = {
  can() { return !!((DESKTOP && window.peckDesktop.mpHost) || window.PeckNet); },
  async host(port) {
    if (DESKTOP) return window.peckDesktop.mpHost(port);
    try { const r = await window.PeckNet.start({ port }); return { ok: true, port: r.port, ips: r.ips || [] }; }
    catch (e) { return { ok: false, error: e.message || String(e) }; }
  },
  stop() { try { if (DESKTOP) window.peckDesktop.mpStop(); else if (window.PeckNet) window.PeckNet.stop(); } catch (e) {} },
  async ips() {
    try {
      if (DESKTOP && window.peckDesktop.lanIPs) return await window.peckDesktop.lanIPs();
      if (window.PeckNet) return (await window.PeckNet.info()).ips || [];
    } catch (e) {}
    return [];
  },
};

// ---------- IndexedDB ----------
const DB = {
  db: null,
  open() { return new Promise(res => { try { const r = indexedDB.open('peckventure3d', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => { this.db = r.result; res(true); }; r.onerror = () => res(false); } catch (e) { res(false); } }); },
  put(k, v) { return new Promise(res => { if (!this.db) return res(false); const tx = this.db.transaction('s', 'readwrite'); tx.objectStore('s').put(v, k); tx.oncomplete = () => res(true); tx.onerror = () => res(false); }); },
  get(k) { return new Promise(res => { if (!this.db) return res(null); const tx = this.db.transaction('s', 'readonly'); const r = tx.objectStore('s').get(k); r.onsuccess = () => res(r.result || null); r.onerror = () => res(null); }); },
  del(k) { return new Promise(res => { if (!this.db) return res(false); const tx = this.db.transaction('s', 'readwrite'); tx.objectStore('s').delete(k); tx.oncomplete = () => res(true); }); },
};

const TIPS = [
  'Halte W an einem Stamm, um dich festzukrallen und zu klettern.',
  'Leertaste in der Luft: flattern. Halten: gleiten.',
  'Q schleudert deine Zunge: Larven aus Morschholz, Harz aus Stämmen.',
  'Pickst du einen Baum an der Wurzel, fällt der ganze Baum.',
  'Am Stamm lässt F eine Schockwelle durch den Wald rollen.',
  'Bernstein glüht im Gestein - er ist die Währung bei Kuno.',
  'Nachts kannst du in deiner Schlafhöhle bis zum Morgen schlafen.',
  'V wechselt in die Ich-Perspektive. Shift + Mausrad zoomt die Kamera.',
  'Goldkäfer fliehen - aber sie tragen Schätze.',
  'R macht eine Ausweichrolle: In diesem Moment trifft dich nichts.',
  'C im Flug: Sturzflug. Je tiefer du fällst, desto stärker der Aufprall.',
  'Vier Treffer hintereinander: Der vierte ist ein Wuchtpick.',
  'K öffnet Talente und Aufträge. Jede Stufe bringt einen Punkt.',
  'Leuchtende Trommelsteine in Ruinen und Pyramiden rufen drei Wellen herbei.',
  'Alpha-Tiere sind größer und zäher, lassen aber immer Bernstein fallen.',
  'Nestriesen sind innen hohl. Oben in der Krone liegen Nester.',
  'Tief unten leuchten Kristalle. Dafür brauchst du einen Eisenschnabel.',
];

// Aufträge der 3D-Welt
const BOUNTY = [
  { k: 'kill', n: 8, xp: 40, t: 'Besiege %n Gegner' }, { k: 'kill', id: 'beetle', n: 4, xp: 34, t: 'Besiege %n Borkenkäfer' }, { k: 'kill', id: 'wasp', n: 3, xp: 34, t: 'Besiege %n Wespen' },
  { k: 'kill', id: 'marten', n: 2, xp: 50, am: 2, lvl: 3, t: 'Besiege %n Marder bei Nacht' }, { k: 'kill', id: 'spider', n: 3, xp: 50, am: 2, lvl: 3, t: 'Besiege %n Höhlenspinnen' }, { k: 'kill', id: 'scorpion', n: 3, xp: 55, am: 2, lvl: 4, t: 'Besiege %n Skorpione im Dünenland' }, { k: 'kill', id: 'moth', n: 3, xp: 55, am: 2, lvl: 4, t: 'Besiege %n Leuchtmotten im Leuchtwald' },
  { k: 'elite', n: 1, fix: 1, xp: 70, am: 3, lvl: 4, t: 'Besiege ein Alpha-Tier' }, { k: 'slam', n: 3, xp: 40, t: 'Triff %n Mal mit dem Sturzflug (C)' }, { k: 'dodge', n: 3, xp: 40, t: 'Weiche %n Treffern mit der Rolle (R) aus' },
  { k: 'wood', n: 25, xp: 26, t: 'Picke %n Holzblöcke' }, { k: 'fell', n: 3, xp: 28, t: 'Fälle %n Bäume an der Wurzel' }, { k: 'ore', id: AMBER, n: 6, xp: 40, t: 'Baue %n Bernstein ab' }, { k: 'ore', id: IRON, n: 6, xp: 50, am: 2, lvl: 3, t: 'Baue %n Eisen ab' }, { k: 'ore', id: CRYSTAL, n: 4, xp: 70, am: 3, lvl: 8, t: 'Baue %n Kristalle ab' },
  { k: 'nest', n: 3, xp: 34, t: 'Plündere %n Nester' }, { k: 'flower', n: 8, xp: 22, t: 'Pflücke %n Blumen' }, { k: 'eat', n: 5, xp: 24, t: 'Iss %n Mal etwas' }, { k: 'place', n: 30, xp: 26, t: 'Setze %n Blöcke' }, { k: 'craft', n: 5, xp: 28, t: 'Stelle %n Dinge her' },
  { k: 'find', n: 1, fix: 1, xp: 60, am: 2, lvl: 2, t: 'Entdecke ein neues Gebiet oder Bauwerk' }, { k: 'trial', n: 1, fix: 1, xp: 120, am: 5, lvl: 5, t: 'Bestehe eine Prüfung am Trommelstein' },
];
const DAYTRACK = { 2: 'snow', 3: 'moor', 6: 'dunes', 7: 'cherry', 8: 'glow' };

// ---------- Wetter ----------
const Weather = {
  rain: 0, target: 0, t: 0, mesh: null, drops: [], flashT: 0,
  init(scene) {
    const n = 700;
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.02, 0.45, 0.02), new THREE.MeshBasicMaterial({ color: 0xa8c8f0, transparent: true, opacity: 0.55 }), n);
    this.mesh.frustumCulled = false; this.mesh.count = 0; scene.add(this.mesh);
    this.drops = []; for (let i = 0; i < n; i++) this.drops.push([rnd(-14, 14), rnd(0, 18), rnd(-14, 14), rnd(0.8, 1.2)]);
    this.dm = new THREE.Object3D();
  },
  reset() { this.rain = 0; this.target = 0; this.t = 60 * 60 * 3; },
  update(P) {
    if (--this.t <= 0) {
      this.t = 60 * 60 * (2 + Math.random() * 4);
      this.target = Math.random() < 0.35 ? rnd(0.5, 1) : 0;
      if (this.target > 0) toast(isNightT() ? 'Ein Gewitter zieht auf...' : 'Es beginnt zu regnen.', '#9ad0ff');
    }
    this.rain += (this.target - this.rain) * 0.004;
    if (this.rain > 0.6 && isNightT() && Math.random() < 0.002) { this.flashT = 12; setTimeout(() => Snd.play('boom'), 400 + Math.random() * 900); }
    if (this.flashT > 0) this.flashT--;
    R.uniforms.uFlash.value = this.flashT > 0 ? (this.flashT % 4 < 2 ? 0.9 : 0.3) : 0;
    // Tropfen um die Kamera
    const c = R.camera.position, n = Math.floor(this.drops.length * this.rain);
    const snow = World.biomeAt(c.x, c.z) === 2;
    let i = 0;
    if (n > 0) for (let k = 0; k < n; k++) {
      const d = this.drops[k];
      d[1] -= (snow ? 0.06 : 0.5) * d[3];
      if (snow) { d[0] += Math.sin(G.frame * 0.02 + k) * 0.01; }
      if (d[1] < -8) { d[1] = rnd(10, 18); d[0] = rnd(-14, 14); d[2] = rnd(-14, 14); }
      const x = c.x + d[0], y = c.y + d[1], z = c.z + d[2];
      const hx = Math.floor(x), hz = Math.floor(z);
      if (World.heightAt(hx, hz) >= y) continue;
      this.dm.position.set(x, y, z); this.dm.scale.set(snow ? 4 : 1, snow ? 0.12 : 1, snow ? 4 : 1); this.dm.updateMatrix();
      this.mesh.setMatrixAt(i++, this.dm.matrix);
    }
    this.mesh.count = i; this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.material.color.set(snow ? 0xffffff : 0xa8c8f0);
    // Vogelgesang / Eulen
    if (G.frame % 240 === 0 && P.y > World.surfaceY(P.x, P.z) - 4 && Math.random() < 0.4) {
      if (isNightT()) Snd.playAt('owlFar', 1, Math.random() * 1.6 - 0.8);
    }
  },
};


// ---------- Gamepad ----------
const Pad = {
  prev: [], active: false, held: {},
  setKey(k, on) { if (on && !keys[k]) kp[k] = true; if (on) { keys[k] = true; this.held[k] = 1; } else if (this.held[k]) { keys[k] = false; delete this.held[k]; } },
  poll() {
    const list = navigator.getGamepads ? navigator.getGamepads() : [];
    let gp = null; for (const g of list) if (g && g.connected) { gp = g; break; }
    if (!gp) return;
    const b = i => !!(gp.buttons[i] && gp.buttons[i].pressed);
    const ax = i => { const v = gp.axes[i] || 0; return Math.abs(v) > 0.18 ? v : 0; };
    const press = i => b(i) && !this.prev[i];
    const any = gp.buttons.some(x => x.pressed) || gp.axes.some(v => Math.abs(v) > 0.3);
    if (any && !this.active) { this.active = true; Snd.unlock && Snd.unlock(); }
    if (!this.active) return;
    const inGame = Main.state === 'game' && !Main.paused && !UI.blocking() && !(G.winShown && !G.winAck);
    const lx = ax(0), ly = ax(1), rx = ax(2), ry = ax(3);
    if (inGame) {
      this.setKey('KeyA', lx < -0.35); this.setKey('KeyD', lx > 0.35);
      this.setKey('KeyW', ly < -0.35); this.setKey('KeyS', ly > 0.35);
      this.setKey('Space', b(0));
      look.dx += Math.sign(rx) * rx * rx * 16; look.dy += Math.sign(ry) * ry * ry * 12;
      const peck = b(7) || b(2), place = b(6);
      if (peck && !mouse.l) mouse.lp = true; mouse.l = peck;
      if (place && !mouse.r) mouse.rp = true; mouse.r = place;
      if (press(3)) kp.KeyQ = true;
      if (press(5)) kp.KeyF = true;
      if (press(4) || press(14)) mouse.wheel -= 1;
      if (press(15)) mouse.wheel += 1;
      if (press(12)) kp.KeyV = true;
      if (press(13)) kp.KeyE = true;
      if (press(11)) kp.KeyM = true;
      if (press(10)) kp.KeyC = true;
      if (press(1)) kp.KeyR = true;
    } else {
      ['KeyA', 'KeyD', 'KeyW', 'KeyS', 'Space'].forEach(k => this.setKey(k, false));
      if (mouse.x < 0) { mouse.x = VW / 2; mouse.y = VH / 2; }
      mouse.x = clamp(mouse.x + (lx + rx) * 3.2, 0, VW - 1); mouse.y = clamp(mouse.y + (ly + ry) * 3.2, 0, VH - 1);
      if (press(0)) mouse.lp = true; mouse.l = b(0);
      if (press(1)) kp.Escape = true;
      if (press(2)) mouse.rp = true;
      if (b(12)) mouse.wheel -= press(12) ? 1 : 0; if (press(13)) mouse.wheel += 1;
    }
    if (press(9)) kp.Escape = true;
    if (press(8)) kp.Tab = true;
    for (let i = 0; i < gp.buttons.length; i++) this.prev[i] = b(i);
  },
};

// ---------- Touch-Steuerung (Handy/Tablet) ----------
const IS_MOBILE = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
const Touch = {
  active: IS_MOBILE, stick: null, look: null, btns: {}, menuId: null,
  layout() {
    const b = (x, y, r, label, k) => ({ x, y, r, label, k });
    return [
      b(VW - 32, VH - 42, 19, 'Flug', 'jump'),
      b(VW - 78, VH - 28, 16, 'Pick', 'peck'),
      b(VW - 72, VH - 70, 13, 'Setz', 'place'),
      b(VW - 30, VH - 90, 12, 'Q', 'tongue'),
      b(VW - 112, VH - 58, 12, 'F', 'drum'),
      b(VW - 112, VH - 28, 12, 'Rolle', 'dash'),
      b(VW - 104, VH - 88, 11, 'Sturz', 'dive'),
    ];
  },
  topBtns() { const w = 38, g = 4, n = 4, x0 = Math.round(VW / 2 - (n * w + (n - 1) * g) / 2); return [['Tasche', 'inv'], ['Karte', 'map'], ['Talente', 'perks'], ['Pause', 'pause']].map(([l, k], i) => ({ x: x0 + i * (w + g), y: 3, w, h: 14, label: l, k })); },
  closeVisible() { return this.active && Main.state === 'game' && !Main.paused && UI.blocking() && !UI.chatOpen; },
  closeBtn() { return { x: Math.round(VW / 2 - 30), y: 2, w: 60, h: 14 }; },
  inGame() { return Main.state === 'game' && !Main.paused && !UI.blocking() && !(G.winShown && !G.winAck) && !(G.P && G.P.dead); },
  pos(t) { const r = cv.getBoundingClientRect(); return [(t.clientX - r.left) / SCALE, (t.clientY - r.top) / SCALE]; },
  init() {
    cv.style.touchAction = 'none';
    const opt = { passive: false };
    cv.addEventListener('touchstart', e => { e.preventDefault(); this.activate(); for (const t of e.changedTouches) this.start(t); }, opt);
    cv.addEventListener('touchmove', e => { e.preventDefault(); for (const t of e.changedTouches) this.move(t); }, opt);
    const end = e => { e.preventDefault(); for (const t of e.changedTouches) this.end(t); };
    cv.addEventListener('touchend', end, opt); cv.addEventListener('touchcancel', end, opt);
  },
  activate() {
    if (!this.active) this.active = true;
    UI.touch = true;
    Main.noLock = true; Snd.unlock();
  },
  start(t) {
    const [x, y] = this.pos(t), id = t.identifier;
    if (this.closeVisible()) { const c = this.closeBtn(); if (x >= c.x && x < c.x + c.w && y >= c.y && y < c.y + c.h) { kp.Escape = true; return; } }
    if (!this.inGame()) {
      // Menüs: Finger wie Maus
      this.menuId = id; mouse.x = x; mouse.y = y; mouse.l = true; mouse.lp = true;
      return;
    }
    // Knöpfe oben
    for (const b of this.topBtns()) if (x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h) {
      if (b.k === 'inv') kp.Tab = true; else if (b.k === 'map') kp.KeyM = true; else if (b.k === 'perks') kp.KeyK = true; else kp.Escape = true;
      return;
    }
    // Schnellleiste antippen
    const hr = UI.hotbarRect;
    if (hr && x >= hr[0] && x < hr[0] + hr[2] && y >= hr[1] && y < hr[1] + hr[3]) { G.P.sel = clamp(Math.floor((x - hr[0] - 3) / 20), 0, 9); return; }
    for (const b of this.layout()) if (Math.hypot(x - b.x, y - b.y) < b.r + 4) { this.press(b.k, true); this.btns[id] = b.k; return; }
    if (x < VW * 0.42 && !this.stick) { this.stick = { id, ox: x, oy: y, x, y }; return; }
    if (!this.look) this.look = { id, x, y };
  },
  move(t) {
    const [x, y] = this.pos(t), id = t.identifier;
    if (this.menuId === id) { mouse.x = x; mouse.y = y; return; }
    if (this.stick && this.stick.id === id) { this.stick.x = x; this.stick.y = y; this.applyStick(); return; }
    if (this.look && this.look.id === id) { look.dx += (x - this.look.x) * SCALE * 1.5; look.dy += (y - this.look.y) * SCALE * 1.5; this.look.x = x; this.look.y = y; }
  },
  end(t) {
    const id = t.identifier;
    if (this.menuId === id) { mouse.l = false; this.menuId = null; return; }
    if (this.btns[id]) { this.press(this.btns[id], false); delete this.btns[id]; return; }
    if (this.stick && this.stick.id === id) { this.stick = null; this.applyStick(); return; }
    if (this.look && this.look.id === id) this.look = null;
  },
  applyStick() {
    const s = this.stick;
    let dx = 0, dy = 0;
    if (s) { dx = s.x - s.ox; dy = s.y - s.oy; const l = Math.hypot(dx, dy); if (l > 26) { s.ox = s.x - dx / l * 26; s.oy = s.y - dy / l * 26; } }
    keys.KeyA = dx < -6; keys.KeyD = dx > 6; keys.KeyW = dy < -6; keys.KeyS = dy > 6;
  },
  press(k, on) {
    if (k === 'jump') { if (on && !keys.Space) kp.Space = true; keys.Space = on; }
    else if (k === 'peck') { if (on) mouse.lp = true; mouse.l = on; }
    else if (k === 'place') { if (on) mouse.rp = true; mouse.r = on; }
    else if (k === 'tongue' && on) kp.KeyQ = true;
    else if (k === 'drum' && on) kp.KeyF = true;
    else if (k === 'dash' && on) kp.KeyR = true;
    else if (k === 'dive') { if (on) kp.KeyC = true; keys.KeyC = on; }
  },
  // nicht mehr im Spiel: gehaltene Eingaben lösen
  release() {
    if (!this.stick && !Object.keys(this.btns).length) return;
    this.stick = null; this.look = null; this.btns = {}; keys.KeyA = keys.KeyD = keys.KeyW = keys.KeyS = keys.Space = false; mouse.l = mouse.r = false;
  },
  draw() {
    if (!this.active) return;
    if (this.closeVisible()) { const c = this.closeBtn(); ctx.fillStyle = COL.wood0; ctx.fillRect(c.x - 1, c.y - 1, c.w + 2, c.h + 2); ctx.fillStyle = '#8a3a22'; ctx.fillRect(c.x, c.y, c.w, c.h); text('Schließen', c.x + c.w / 2, c.y + 4, '#ffe9c0', 1, 1); }
    if (!this.inGame()) { this.release(); return; }
    ctx.save();
    // Stick
    const s = this.stick;
    const bx = s ? s.ox : 46, by = s ? s.oy : VH - 52;
    ctx.globalAlpha = s ? 0.5 : 0.25; ctx.fillStyle = '#120a06';
    ctx.beginPath(); ctx.arc(bx, by, 26, 0, 7); ctx.fill();
    ctx.globalAlpha = s ? 0.85 : 0.4; ctx.fillStyle = '#f3e3c3';
    ctx.beginPath(); ctx.arc(s ? s.x : bx, s ? s.y : by, 10, 0, 7); ctx.fill();
    // Knöpfe
    const held = new Set(Object.values(this.btns));
    for (const b of this.layout()) {
      ctx.globalAlpha = held.has(b.k) ? 0.75 : 0.42; ctx.fillStyle = held.has(b.k) ? '#c8761e' : '#120a06';
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill();
      ctx.globalAlpha = 0.9; ctx.strokeStyle = '#f3e3c3'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(b.x, b.y, b.r - 0.5, 0, 7); ctx.stroke();
      ctx.globalAlpha = 1; text(b.label, Math.round(b.x), Math.round(b.y - 3), '#ffe9c0', 1, 1, '#000');
    }
    for (const b of this.topBtns()) { ctx.globalAlpha = 0.55; ctx.fillStyle = '#120a06'; ctx.fillRect(b.x, b.y, b.w, b.h); ctx.globalAlpha = 1; text(b.label, b.x + b.w / 2, b.y + 4, '#ffe9c0', 1, 1); }
    ctx.restore();
  },
};

// ---------- Hooks für Spieler-Aktionen ----------
const hooks = {
  invOpen: false,
  hitEnemy(e, dmg, P, light) { if (e === G.boss) G.boss.hurt(dmg, P); else hurtEnemy(e, dmg, P, light); },
  spawnDrop, lootNest,
  drumShock, slam,
  shrine(tg) { startTrial(tg); },
  rebuildModel() { attachModel(G.P); },
  sleep(tg) { Main.sleep(tg); },
  openChest(tg) {
    const k = World.chestKey(tg.x, tg.y, tg.z);
    if (!World.chests[k]) World.chests[k] = new Array(27).fill(null);
    UI.chest = { k, x: tg.x, y: tg.y, z: tg.z }; UI.inv = true; Main.unlock(); Snd.play('ui');
  },
  chestChanged(k) { if (MP.on) MP.send({ t: 'chest', k, inv: World.chests[k] || null }); },
  useItem(P, slot, it) {
    if (it.heal || it.food) {
      const food = (it.food != null ? it.food : Math.ceil((it.heal || 0) / 5)) * Prog.food(), heal = Math.round((it.heal || 0) * Prog.food());
      if (P.hp >= P.maxhp && (P.food == null || P.food >= 19.5 || G.mode === 'creative')) { toast('Du bist satt.', '#c9e88a'); return; }
      P.hp = Math.min(P.maxhp, P.hp + heal); P.food = Math.min(20, (P.food == null ? 20 : P.food) + food);
      slot.n--; if (!slot.n) P.inv[P.sel] = null;
      Snd.play('eat'); floatText(P.x, P.y + 0.9, P.z, heal ? '+' + heal : '+' + Math.round(food), '#9ee07a'); stat('eaten'); Prog.event('eat'); stat('ate_' + it.id);
      Parts.burst(P.x, P.y + 0.5, P.z, '#9ee07a', 6, 1.5);
    } else if (it.use === 'maxhp') {
      if (P.maxhp >= 300) { toast('Dein Herz ist schon riesig.', '#ffb070'); return; }
      P.maxhp += 20; P.hp += 20; slot.n--; if (!slot.n) P.inv[P.sel] = null;
      Snd.play('heal'); toast('+20 maximales Leben!', '#ff8a9a');
    } else if (it.summon) {
      if (trySummon(it.summon, P)) { slot.n--; if (!slot.n) P.inv[P.sel] = null; }
    }
  },
};

function mpSetup() {
  MP.handlers.mapAround = (x, z) => UI.mapUpdateAround(x, z);
  MP.handlers.timeMsg = () => ({ t: 'time', time: G.time, day: G.day, rain: Weather.target });
  MP.handlers.weather = r => { Weather.target = r || 0; };
  MP.handlers.needWorld = m => {
    MP.send({ t: 'world', to: m.id, world: World.serialize(), meta: World.metaOut(), time: G.time, day: G.day, rain: Weather.target });
    toast(m.name + ' kommt dazu...', '#9ee07a');
  };
  MP.handlers.world = m => Main.receiveWorld(m);
  MP.handlers.lost = () => {
    if (Main.state === 'menu') return;
    if (MP.isHost) { toast('Mehrspieler-Verbindung beendet.', '#ff9c7a'); return; }
    Main.mpErr = MP.dedicated ? 'Die Verbindung zum Server wurde getrennt.' : 'Die Verbindung zum Host wurde getrennt.';
    Main.toMenu(); Main.screen = 'mp';
  };
}

export const Main = {
  version: VERSION, weather: () => Weather,
  state: 'menu', screen: 'main', paused: false, pauseScreen: 'main', gen: null, genMsg: '', genP: 0, tip: TIPS[0], tipT: 0,
  hasSave: false, info: null, savedFlash: 0, autosaveT: 0, last: 0, acc: 0, menuT: 0, logo: null,

  async boot() {
    AnimalSync.init();
    // 2.7: realistische HD-Grafik als Standard (Handy: HD 64 ohne Schatten)
    if (opts.gfxV !== 32) { opts.gfxV = 32; Object.assign(opts, IS_MOBILE ? { hd3: opts.hd3 === undefined ? 1 : opts.hd3 } : { hd3: 3, shadows3: true }); saveOpts(); }
    resize();
    await Photos.init(opts.hd3 >= 3 ? 512 : 256);
    R.init(document.getElementById('gl'));
    G.scene = R.scene;
    Parts.init(R.scene);
    Weather.init(R.scene);
    UI.init(); Ach.load(); mpSetup(); Touch.init();
    if (IS_MOBILE && !opts.mobileInit) { Object.assign(opts, { mobileInit: 1, rd3: 64, res3: 0.75, bloom3: false, shadows3: false }); saveOpts(); R.applyOpts(); }
    if (IS_MOBILE) { this.noLock = true; UI.touch = true; }
    TextIn.val.name = opts.mpName || ('Specht' + (100 + Math.floor(Math.random() * 900))); TextIn.val.addr = opts.mpAddr || '';
    TexPacks.apply('standard');
    Menu3D.build();
    const bg = this.makeMenuBg(); Menu3D.scene.background = bg;
    this.menuPass();
    await DB.open();
    // Texturpakete und Shader vom letzten Mal
    try { const cp = await DB.get('texpacks'); if (Array.isArray(cp)) TexPacks.custom = cp; } catch (e) {}
    if (opts.texpack && opts.texpack !== 'standard') { TexPacks.apply(opts.texpack); refreshMenuTextures(); }
    if (opts.shaderpack && opts.shaderpack !== 'standard') ShaderPacks.apply(opts.shaderpack);
    this.info = await DB.get('info');
    this.hasSave = !!this.info;
    this.tip = pick(TIPS);
    Snd.setTrack('menu');
    // Maus-Blick per Pointer-Lock
    addEventListener('keydown', () => { Pad.active = false; });
    addEventListener('mousemove', e => {
      if (Math.abs(e.movementX) + Math.abs(e.movementY) > 2) Pad.active = false;
      if (document.pointerLockElement === cv) { look.dx += e.movementX; look.dy += e.movementY; }
      else if (this.noLock && this.state === 'game' && !this.paused && !UI.blocking()) { look.dx += e.movementX * 1.4; look.dy += e.movementY * 1.4; }
    });
    document.addEventListener('pointerlockchange', () => {
      if (!this.noLock && document.pointerLockElement !== cv && this.state === 'game' && !UI.blocking() && !G.P.dead && !this.paused && !G.sleepT) { this.paused = true; this.pauseScreen = 'main'; }
    });
    cv.addEventListener('mousedown', () => { if (this.state === 'game' && !this.paused && !UI.blocking() && !this.locked()) this.lock(); });
    const loop = now => {
      const dtMs = Math.min(100, now - (this.last || now)); this.last = now;
      if (this.state === 'game' && !this.paused && !document.hidden) R.autoScale(dtMs);
      this.fpsT = (this.fpsT || 0) + dtMs; this.fpsN = (this.fpsN || 0) + 1;
      if (this.fpsT >= 500) { this.fps = Math.round(this.fpsN * 1000 / this.fpsT); this.fpsT = 0; this.fpsN = 0; }
      this.acc += dtMs;
      let steps = 0;
      Pad.poll();
      const edges = { lp: mouse.lp, rp: mouse.rp, mp: mouse.mp, wheel: mouse.wheel };
      while (this.acc >= 1000 / 60 && steps < 4) { this.update(1 / 60); endInput(); this.acc -= 1000 / 60; steps++; }
      if (steps === 4) this.acc = 0;
      if (steps > 0) { Object.assign(mouse, edges); this.render(dtMs / 1000); mouse.lp = mouse.rp = mouse.mp = false; mouse.wheel = 0; }
      else { Object.assign(mouse, { lp: false, rp: false, mp: false, wheel: 0 }); this.render(dtMs / 1000); Object.assign(mouse, edges); }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    const q = /quick(\d*)/.exec(location.hash);
    if (q) this.newWorld(+q[1] || 12345);
  },
  // Maus fangen; geht das nicht (eingebettete Fenster, manche Browser), steuert die Mausbewegung trotzdem die Kamera
  locked() { return this.noLock || Pad.active || document.pointerLockElement === cv; },
  lock() {
    if (this.noLock) return;
    const fail = () => { this.noLock = true; toast('Maus kann nicht gefangen werden - bewege die Maus zum Umschauen.', '#c9e88a'); };
    try {
      const p = cv.requestPointerLock({ unadjustedMovement: true });
      if (p && p.catch) p.catch(() => { try { const p2 = cv.requestPointerLock(); if (p2 && p2.catch) p2.catch(fail); } catch (e) { fail(); } });
    } catch (e) { try { cv.requestPointerLock(); } catch (e2) { fail(); } }
  },
  unlock() { if (document.pointerLockElement) document.exitPointerLock(); },
  makeMenuBg() {
    const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#3a4a8a'); gr.addColorStop(0.45, '#c87a6a'); gr.addColorStop(0.75, '#f0a070'); gr.addColorStop(1, '#f0c890');
    g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  },
  menuPass() { R.composer.passes[0].scene = Menu3D.scene; this.inMenuScene = true; },
  gamePass() { R.composer.passes[0].scene = R.scene; this.inMenuScene = false; },

  // ---------- Spielstart ----------
  newWorld(seed) {
    this.state = 'loading'; this.unlock();
    this.gen = World.generate(seed || ((Math.random() * 1e9) | 0));
    this.genMsg = 'Samen werden gepflanzt'; this.genP = 0; this.loadPhase = 'gen';
    this.fresh = true;
  },
  async continueGame() {
    this.state = 'loading'; this.genMsg = 'Spielstand wird geladen'; this.genP = 0.1; this.loadPhase = 'wait';
    const data = await DB.get('save');
    if (!data) { toast('Kein Spielstand gefunden.', '#ff9c7a'); this.state = 'menu'; return; }
    setTimeout(() => {
      try {
        World.deserialize(data.world, data.meta);
        Object.assign(G, { mode: data.mode || 'survival', cheats: !!data.cheats, time: data.time, day: data.day, bosses: data.bosses, won: data.won, winShown: data.won, winAck: data.winAck !== false, playTime: data.playTime || 0, kills: data.kills || 0, stats: data.stats || {}, quest: data.quest || 0 });
        const P = newPlayer(); Object.assign(P, data.P);
        this.fresh = false; this.pendingP = P;
        this.loadPhase = 'mesh'; this.genMsg = 'Wald wird aufgebaut';
      } catch (e) { console.error(e); toast('Spielstand beschädigt.', '#ff9c7a'); this.state = 'menu'; }
    }, 30);
  },
  startGame() {
    // alte Objekte aufräumen
    for (const e of G.enemies.slice()) removeEnemy(e);
    for (const d of G.drops) G.scene.remove(d.sprite);
    if (G.boss) G.boss.remove();
    Object.assign(G, { enemies: [], drops: [], projs: [], boss: null, toasts: [], texts: [], title: null, frame: 0, shake: 0, sleepT: 0 });
    if (this.fresh) {
      Object.assign(G, { mode: this.newMode || 'survival', cheats: this.newMode === 'creative', time: 0.3, day: 1, stats: {}, quest: 0, bosses: { queen: 0, owl: 0, worm: 0, hawk: 0 }, won: false, winShown: false, winAck: false, playTime: 0, kills: 0 });
      G.P = newPlayer();
      titleCard('Peckventure', 'Ein neuer Morgen im ' + BIOMES[World.biomeAt(World.spawn[0], World.spawn[2])].n, '#ffe08a');
      setTimeout(() => toast('Tipp: Tab öffnet Rucksack und Werkbank. Klick ins Spiel, um die Maus zu fangen.', '#c9e88a'), 4500);
    } else G.P = this.pendingP;
    // Dauerserver: eigenen Fortschritt vom letzten Besuch übernehmen
    const back = this.mpJoin && this.mpJoin.player;
    if (back && back.P) {
      Object.assign(G.P, back.P);
      for (const k of ['bosses', 'stats', 'quest', 'kills', 'playTime', 'won', 'winAck']) if (back[k] !== undefined) G[k] = back[k];
      G.winShown = !!G.won;
    }
    G.trial = null; G.hitStop = 0;
    Prog.bind(G.stats, {
      toast, title: titleCard,
      reward: (id, n) => { const left = addItem(G.P.inv, id, n); if (left) spawnDrop(id, left, G.P.x, G.P.y + 0.5, G.P.z); },
      level: () => { const P = G.P; P.sta = Prog.sta(WINGS[P.wings].sta); if (!P.dead) P.hp = P.maxhp; for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283; Parts.add(P.x, P.y + 0.2, P.z, Math.cos(a) * 3, 2.5 + (i % 3), Math.sin(a) * 3, i % 2 ? '#ffe27a' : '#c8e04a', 0.06, 50, { grav: 5, glow: true }); } },
    }, BOUNTY);
    { const b0 = World.biomeAt(G.P.x, G.P.z); if (this.fresh) Prog.S.found['b' + b0] = 1; }
    attachModel(G.P);
    NPC.init();
    UI.buildMap();
    World.onChange = (x, y, z, id) => { UI.mapUpdateAround(x, z); MP.queueBlock(x, y, z, id); };
    // Startblick: Kamera mit freiem Raum dahinter
    cam.pitch = -0.2; cam.cx = 0; cam.curDist = 0;
    let best = 0, bestD = -1;
    for (let i = 0; i < 16; i++) {
      const yw = i / 16 * Math.PI * 2, dx = Math.sin(yw), dz = Math.cos(yw);
      const h = World.raycast(G.P.x, G.P.y + 0.6, G.P.z, dx, 0.2, dz, 6, id => OPAQ[id] === 1);
      const d = h ? h.t : 6;
      if (d > bestD + 0.01) { bestD = d; best = yw; }
    }
    cam.yaw = best; G.P.yaw = best + Math.PI;
    UI.inv = UI.map = UI.shop = false; UI.held = null;
    if (!this.mpJoin) MP.chat.length = 0;
    if (this.mpJoin) G.mode = 'survival';
    setMode(G.P, G.mode || 'survival');
    this.paused = false; this.state = 'game'; this.autosaveT = 0; Weather.reset();
    this.gamePass();
    Snd.setTrack('day');
    this.lock();
    if (this.mpJoin) {
      const m = this.mpJoin; this.mpJoin = null;
      G.time = m.time; G.day = m.day; Weather.target = m.rain || 0;
      G.title = null;
      if (MP.dedicated) titleCard(m.server || 'Server', back ? 'Willkommen zurück!' : 'Willkommen auf dem Server', '#9ee07a');
      else titleCard('Mehrspieler', 'Willkommen in der Welt deines Freundes', '#9ee07a');
      MP.ready = true; MP.flushPending();
    }
    if (this.pendingServer) { const ps = this.pendingServer; this.pendingServer = null; this.finishServer(ps); }
  },
  // ---------- Dauerserver ----------
  playerData() {
    const P = G.P;
    return { P: { x: P.x, y: P.y, z: P.z, hp: Math.max(1, P.hp), maxhp: P.maxhp, food: P.food, inv: P.inv, beak: P.beak, armor: P.armor, wings: P.wings, spawn: P.spawn, sel: P.sel, yaw: P.yaw },
      bosses: G.bosses, stats: G.stats, quest: G.quest, kills: G.kills, playTime: G.playTime, won: G.won, winAck: G.winAck };
  },
  // Welt ist geladen (neu oder Spielstand) -> als Server-Welt übergeben, Server starten und beitreten
  async finishServer(ps) {
    titleCard('Server wird erstellt', 'einen Moment...', '#9ee07a');
    const owner = (TextIn.val.name || opts.mpName || '').trim() || 'Specht';
    const r = await window.peckDesktop.serverCreate({
      name: ps.name, owner, player: ps.fromSave ? this.playerData() : null,
      world: World.serialize(), meta: World.metaOut(), time: G.time, day: G.day,
    });
    if (!r.ok) { toast('Server-Fehler: ' + r.error, '#ff6a5a'); return; }
    this.srv = r;
    toast('Server "' + r.name + '" läuft - auch wenn du das Spiel schließt.', '#9ee07a');
    for (const e of G.enemies.slice()) removeEnemy(e);
    if (G.boss) G.boss.remove();
    R.clearSections();
    this.joinGame('127.0.0.1:' + r.port);
  },
  async refreshServer() { if (DESKTOP && window.peckDesktop.serverStatus) { try { this.srv = await window.peckDesktop.serverStatus(); } catch (e) { this.srv = null; } } },
  drawServerMenu() {
    const w = 300, h = Math.min(VH - 30, 232), x = Math.round(VW / 2 - w / 2), y = Math.round(Math.max(24, VH / 2 - h / 2 + 12));
    UI.panel(x, y, w, h, 'Eigener Server');
    if (!this.srvAsked) { this.srvAsked = true; this.refreshServer(); }
    const st = this.srv, busy = this.srvBusy;
    let yy = y + 12;
    const para = (t, col) => { wrapText(t, w - 24).forEach(l => { text(l, x + 12, yy, col || COL.dim, 1, 0); yy += 9; }); yy += 3; };
    const act = async f => { if (this.srvBusy) return; this.srvBusy = true; this.mpErr = null; try { await f(); } finally { this.srvBusy = false; } };
    if (!st) para('Server-Status wird gelesen...');
    else if (st.running) {
      text('Dein Server "' + st.name + '" läuft', x + 12, yy, '#9ee07a', 1, 0); yy += 12;
      para('Freunde verbinden sich mit ' + (st.ips[0] || 'deiner IP') + ' (oder finden ihn unter Mehrspieler). Er läuft weiter, auch wenn du Peckventure schließt.');
      if (UI.btn(x + 12, yy, 130, 15, 'Beitreten')) this.joinGame('127.0.0.1:' + st.port);
      if (UI.btn(x + w - 142, yy, 130, 15, busy ? 'bitte warten...' : 'Server stoppen')) act(async () => { this.srv = await window.peckDesktop.serverStop(); });
      yy += 22;
    } else if (st.exists) {
      text('Server-Welt "' + st.name + '" (gestoppt)', x + 12, yy, COL.gold, 1, 0); yy += 12;
      if (UI.btn(x + 12, yy, w - 24, 15, busy ? 'startet...' : 'Server starten')) act(async () => { const r = await window.peckDesktop.serverStart(); if (!r.ok) this.mpErr = r.error; await this.refreshServer(); });
      yy += 22;
    }
    if (st && st.canAutostart && st.exists) {
      if (UI.btn(x + 12, yy, w - 24, 14, (st.autostart ? '[x]' : '[ ]') + ' Beim Start des Computers mitstarten')) act(async () => { this.srv = await window.peckDesktop.serverAutostart(!st.autostart); });
      yy += 20;
    }
    if (st && !st.running) {
      text(st.exists ? 'Oder neu erstellen (ersetzt die Server-Welt)' : 'Neuen Server erstellen', x + 12, yy, COL.gold, 1, 0); yy += 12;
      text('Name', x + 12, yy + 3, COL.dim, 1, 0);
      if (TextIn.val.srv == null) TextIn.val.srv = ((TextIn.val.name || opts.mpName || 'Specht').trim()) + 's Server';
      TextIn.draw(x + 60, yy, w - 72, 'srv', 'Name des Servers'); yy += 18;
      const half = (w - 30) / 2, name = (TextIn.val.srv || '').trim() || 'Peckventure-Server';
      if (UI.btn(x + 12, yy, half, 15, 'Mit neuer Welt')) { this.pendingServer = { name, fromSave: false }; TextIn.field = null; this.newMode = 'survival'; this.newWorld(); }
      if (this.hasSave && UI.btn(x + 18 + half, yy, half, 15, 'Mit meinem Spielstand')) { this.pendingServer = { name, fromSave: true }; TextIn.field = null; this.continueGame(); }
      yy += 22;
    }
    if (this.mpErr) wrapText(this.mpErr, w - 24).slice(0, 2).forEach((l, i) => text(l, x + w / 2, yy + i * 9, '#ff8a7a', 1, 1));
    if (UI.btn(x + w / 2 - 50, y + h - 20, 100, 14, 'Zurück') || TextIn.esc) { TextIn.esc = null; TextIn.field = null; this.screen = 'mp'; this.scanStarted = false; return true; }
    return false;
  },
  // ---------- Mehrspieler ----------
  async openToFriends() {
    if (!HostNet.can()) { toast('Welt öffnen geht in der PC- und der Handy-App.', '#ff9c7a'); return; }
    const r = await HostNet.host(MP_PORT);
    if (!r.ok) { toast('Server-Fehler: ' + r.error, '#ff6a5a'); return; }
    try { await MP.connect('ws://127.0.0.1:' + r.port, (TextIn.val.name || opts.mpName || '').trim() || 'Host', true); }
    catch (e) { toast('Server-Fehler: ' + e.message, '#ff6a5a'); HostNet.stop(); return; }
    MP.ips = r.ips; MP.port = r.port;
    MP.say(null, 'Welt geöffnet! Freunde verbinden sich mit: ' + (r.ips[0] || 'deiner IP') + (r.port !== MP_PORT ? ':' + r.port : ''), '#9ee07a');
    toast('Welt ist offen für Freunde im Netzwerk.', '#9ee07a');
    Snd.play('lvl');
  },
  async joinGame(direct) {
    LanScan.stop();
    let addr = (direct || TextIn.val.addr || '').trim().replace(/^wss?:\/\//, '');
    const name = (TextIn.val.name || '').trim() || 'Specht';
    if (!addr) { this.mpErr = 'Bitte die Adresse des Hosts eingeben.'; return; }
    opts.mpName = name; if (!direct) opts.mpAddr = addr; saveOpts();
    if (!/:\d+$/.test(addr)) addr += ':' + MP_PORT;
    this.mpErr = null;
    this.state = 'loading'; this.loadPhase = 'wait'; this.genMsg = 'Verbinde mit ' + addr; this.genP = 0.05;
    try { await MP.connect('ws://' + addr, name, false); }
    catch (e) { this.state = 'menu'; this.screen = 'mp'; this.mpErr = e.message + (location.protocol === 'https:' ? ' (im Browser über https nicht möglich - nutze die Desktop-App)' : ''); return; }
    this.genMsg = 'Welt wird empfangen'; this.genP = 0.2;
  },
  receiveWorld(m) {
    this.genMsg = 'Welt wird aufgebaut'; this.genP = 0.5;
    setTimeout(() => {
      try {
        World.deserialize(m.world, m.meta);
        this.fresh = true; this.mpJoin = m;
        this.loadPhase = 'mesh'; this.genMsg = 'Wald wird aufgebaut';
      } catch (e) { console.error(e); MP.close(); this.state = 'menu'; this.screen = 'mp'; this.mpErr = 'Welt konnte nicht geladen werden.'; }
    }, 30);
  },
  leaveMP() {
    if (MP.isHost) HostNet.stop();
    MP.close();
  },
  startScan() { this.scanStarted = true; HostNet.ips().then(ips => LanScan.start(ips)); },
  drawMPMenu() {
    if (!this.scanStarted) this.startScan();
    const w = 300, h = Math.min(VH - 30, 232), x = Math.round(VW / 2 - w / 2), y = Math.round(Math.max(24, VH / 2 - h / 2 + 12));
    UI.panel(x, y, w, h, 'Mehrspieler');
    text('Dein Name', x + 12, y + 14, COL.dim, 1, 0);
    TextIn.draw(x + 90, y + 10, w - 102, 'name', 'Specht');
    // gefundene Welten
    let yy = y + 32;
    text('Offene Welten im WLAN', x + 12, yy, COL.gold, 1, 0);
    if (LanScan.busy) text('suche... ' + Math.round(LanScan.progress * 100) + '%', x + w - 12, yy, COL.dim, 1, 2);
    else if (UI.btn(x + w - 80, yy - 3, 68, 13, 'Neu suchen')) this.startScan();
    yy += 12;
    const listTop = yy, found = LanScan.found.slice(0, 4);
    if (!found.length) {
      const msg = LanScan.busy ? 'Noch nichts gefunden - die Suche läuft.' : 'Keine offene Welt gefunden. Der Host muss im selben WLAN sein und seine Welt geöffnet haben.';
      wrapText(msg, w - 24).slice(0, 2).forEach((l, i) => text(l, x + 12, yy + 3 + i * 9, COL.dim, 1, 0));
    } else {
      for (const f of found) {
        const label = (f.dedicated ? 'Server: ' + f.name : (f.name || 'Specht') + 's Welt') + '  ·  ' + f.players + '/' + f.max + ' Spieler' + (f.local ? '  ·  dieses Gerät' : '');
        if (UI.btn(x + 12, yy, w - 24, 15, label)) this.joinGame(f.local ? '127.0.0.1' : f.host);
        yy += 18;
      }
    }
    yy = listTop + Math.max(2, found.length) * 18 + 4;
    if (DESKTOP && window.peckDesktop.serverStatus && UI.btn(x + 12, listTop + Math.max(2, found.length) * 18 + 4, w - 24, 15, 'Server erstellen (läuft dauerhaft)')) { LanScan.stop(); this.screen = 'server'; this.srvAsked = false; this.mpErr = null; return false; }
    if (DESKTOP && window.peckDesktop.serverStatus) yy += 20;
    // Adresse von Hand
    text('Oder Adresse', x + 12, yy + 4, COL.dim, 1, 0);
    TextIn.draw(x + 90, yy, w - 160, 'addr', 'z. B. 192.168.0.20');
    if (UI.btn(x + w - 64, yy, 52, 13, 'Beitreten') || TextIn.enter === 'addr') { TextIn.enter = null; TextIn.field = null; this.joinGame(); }
    yy += 18;
    if (this.mpErr) { wrapText(this.mpErr, w - 24).slice(0, 2).forEach((l, i) => text(l, x + w / 2, yy + i * 9, '#ff8a7a', 1, 1)); yy += 20; }
    const hint = HostNet.can() ? 'Selbst eine Welt öffnen: Welt starten, Pause und "Für Freunde öffnen" wählen. PC und Handy können zusammen spielen.' : 'Selbst hosten geht in der PC- und der Handy-App. Hier kannst du beitreten.';
    wrapText(hint, w - 24).slice(0, 3).forEach((l, i) => { if (yy + i * 9 < y + h - 26) text(l, x + 12, yy + i * 9, COL.dim, 1, 0); });
    if (UI.btn(x + w / 2 - 50, y + h - 20, 100, 14, 'Zurück') || TextIn.esc) { TextIn.esc = null; TextIn.field = null; LanScan.stop(); this.scanStarted = false; this.screen = 'main'; return true; }
    return false;
  },
  drawChat() {
    if (!MP.on && !MP.chat.length && !UI.chatOpen) return;
    const now = performance.now(), open = UI.chatOpen;
    const list = MP.chat.filter(c => open || now - c.t < 10000).slice(-7);
    let y = VH - 56 - (open ? 16 : 0);
    for (let i = list.length - 1; i >= 0; i--) {
      const c = list[i], a = open ? 1 : Math.min(1, (10000 - (now - c.t)) / 1500);
      const line = (c.name ? c.name + ': ' : '') + c.msg;
      const tw = Math.min(textW(line) + 6, VW * 0.55);
      ctx.globalAlpha = a * 0.55; ctx.fillStyle = '#120a06'; ctx.fillRect(4, y - 2, tw, 11); ctx.globalAlpha = a;
      text(line, 7, y, c.col || COL.ink, 1, 0); y -= 11;
    }
    ctx.globalAlpha = 1;
    if (open) { TextIn.draw(4, VH - 58, Math.min(260, VW * 0.5), 'chat', MP.on ? 'Nachricht oder /befehl (Enter senden, Esc schließen)' : '/befehl eingeben, /help zeigt alle (Esc schließen)'); }
    // Namensschilder
    for (const p of MP.peers.values()) {
      const R2 = p.P; if (!R2 || !R2.model || !R2.model.root.visible) continue;
      const d = Math.hypot(R2.x - G.P.x, R2.y - G.P.y, R2.z - G.P.z);
      if (d > 48) continue;
      const sp = UI.project(R2.x, R2.y + 0.95, R2.z); if (!sp) continue;
      const tw = textW(p.name) + 6;
      ctx.globalAlpha = 0.6; ctx.fillStyle = '#120a06'; ctx.fillRect(Math.round(sp[0] - tw / 2), Math.round(sp[1] - 2), tw, 11); ctx.globalAlpha = 1;
      text(p.name, Math.round(sp[0]), Math.round(sp[1]), '#ffe9c0', 1, 1);
      // Lebensbalken, wenn verletzt
      if (R2.maxhp && R2.hp < R2.maxhp) {
        const bw = 26, bx = Math.round(sp[0] - bw / 2), by = Math.round(sp[1] + 10), f = Math.max(0, R2.hp / R2.maxhp);
        ctx.fillStyle = '#120a06'; ctx.fillRect(bx - 1, by - 1, bw + 2, 4);
        ctx.fillStyle = f > 0.5 ? '#7ad05a' : f > 0.25 ? '#e8c040' : '#e05040'; ctx.fillRect(bx, by, Math.round(bw * f), 2);
      }
    }
    // Status unter der Uhr
    if (MP.on) text((MP.dedicated ? 'Server ' + MP.server : MP.isHost ? 'Offen' + (MP.ips[0] ? ': ' + MP.ips[0] : ' im Netzwerk') : 'Mehrspieler') + ' · ' + (MP.peers.size + 1) + ' Spieler', VW - 8, 122, '#9ee07a', 1, 2, '#000');
  },
  async save(silent) {
    if (MP.on && MP.dedicated) { if (G.P && !G.P.dead) { MP.send({ t: 'psave', d: this.playerData() }); if (!silent) this.savedFlash = 120; } return; }
    if (MP.on && !MP.isHost) { if (!silent) toast('Im Mehrspieler speichert der Host die Welt.', '#ffb070'); return; }
    const P = G.P;
    if (!P || P.dead) return;
    const data = {
      v: 1, world: World.serialize(), meta: World.metaOut(),
      time: G.time, day: G.day, mode: G.mode, cheats: !!G.cheats, bosses: G.bosses, won: G.won, winAck: G.winAck, playTime: G.playTime, kills: G.kills, stats: G.stats, quest: G.quest,
      P: { x: P.x, y: P.y, z: P.z, hp: Math.max(1, P.hp), maxhp: P.maxhp, food: P.food, inv: P.inv, beak: P.beak, armor: P.armor, wings: P.wings, spawn: P.spawn, sel: P.sel, yaw: P.yaw },
    };
    const ok = await DB.put('save', data);
    this.info = { day: G.day, bosses: Object.values(G.bosses).reduce((a, b) => a + b, 0), time: Date.now(), quest: G.quest };
    await DB.put('info', this.info);
    this.hasSave = true;
    if (ok) this.savedFlash = 120; else if (!silent) toast('Speichern fehlgeschlagen!', '#ff6a5a');
  },
  sleep(tg) {
    const P = G.P;
    P.spawn = [tg.x, tg.y + 1, tg.z];
    const near = G.enemies.some(e => e.type !== 'goldbeetle' && !e.passive && Math.hypot(e.x - P.x, e.z - P.z) < 14);
    if (MP.on && !MP.isHost && isNightT()) { toast(MP.dedicated ? 'Schlafhöhle gewählt. Auf dem Server läuft die Nacht für alle weiter.' : 'Schlafhöhle gewählt. Die Nacht überspringen kann nur der Host.', '#ffe08a'); return; }
    if (isNightT() && !G.boss && !near && !G.sleepT) { G.sleepT = 150; Snd.play('heal'); stat('slept'); }
    else if (isNightT()) { toast(G.boss ? 'Du kannst nicht schlafen, solange ein Boss wütet.' : 'Feinde in der Nähe - an Schlaf ist nicht zu denken.', '#ff9c7a'); Snd.play('fail'); }
    else { toast('Schlafhöhle gewählt: Hier wachst du künftig auf. Nachts kannst du hier schlafen.', '#ffe08a'); Snd.play('heal'); }
  },

  // ---------- Update ----------
  update(dt) {
    if (++this.tipT > 60 * 8) { this.tipT = 0; this.tip = pick(TIPS); }
    if (this.savedFlash > 0) this.savedFlash--;
    if (this.state === 'loading') { this.loadingUpdate(); return; }
    if (this.state === 'menu') { if (kp.Escape && this.screen !== 'main') { this.screen = 'main'; TextIn.field = null; } return; }
    this.gameUpdate(dt);
  },
  loadingUpdate() {
    if (this.loadPhase === 'gen' && this.gen) {
      const t0 = performance.now();
      while (performance.now() - t0 < 30) {
        const r = this.gen.next();
        if (r.done) { this.gen = null; this.loadPhase = 'mesh'; this.genMsg = 'Wald wird aufgebaut'; break; }
        [this.genMsg, this.genP] = r.value;
      }
    } else if (this.loadPhase === 'mesh') {
      const s = this.fresh ? World.spawn : [this.pendingP.x, 0, this.pendingP.z];
      R.buildBudget = 25;
      R.updateChunks(s[0], s[2]);
      const p = R.pendingNear(s[0], s[2]);
      this.genP = 0.9 + p * 0.1;
      if (p >= 1) { R.buildBudget = 6; this.startGame(); }
    }
  },
  gameUpdate(dt) {
    const P = G.P;
    if (UI.chatOpen) {
      if (TextIn.enter === 'chat') {
        const msg = (TextIn.val.chat || '').trim();
        if (msg.startsWith('/')) Commands.run(msg, { P, main: this, weather: () => Weather, killPlayer });
        else if (msg && MP.on) MP.sendChat(msg);
        else if (msg) MP.say(MP.name || 'Du', msg, '#ffe08a');
        UI.chatOpen = false;
      } else if (TextIn.esc === 'chat') UI.chatOpen = false;
      if (!UI.chatOpen) { TextIn.field = null; TextIn.enter = TextIn.esc = null; this.lock(); }
      for (const k in kp) kp[k] = false;
    } else if ((kp.KeyT || kp.Enter || this.wantSlash) && !UI.blocking() && !this.paused && !P.dead) {
      UI.chatOpen = true; TextIn.focus('chat'); TextIn.val.chat = this.wantSlash ? '/' : ''; Commands.hi = -1;
      for (const k in kp) kp[k] = false;
      this.unlock();
    }
    this.wantSlash = false;
    // Funktionstasten
    if (!UI.chatOpen) {
      Debug.input(keys, kp);
      if (kp.F1) this.hideHud = !this.hideHud;
      if (kp.F2) this.shotReq = true;
      if (kp.F11) { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); }
    }
    if (kp.Escape) {
      if (Prog.open) Prog.open = false;
      else if (UI.map) UI.map = false;
      else if (UI.shop) UI.shop = false;
      else if (UI.inv) { UI.closeInventory(P); }
      else { this.paused = !this.paused; this.pauseScreen = 'main'; if (!this.paused) this.lock(); }
      if (!this.paused && !UI.blocking()) this.lock(); else this.unlock();
    }
    if (this.paused) return;
    if (G.winShown && !G.winAck) return;
    if ((kp.Tab || kp.KeyI) && !UI.shop && !Prog.open) { if (UI.inv) { UI.closeInventory(P); this.lock(); } else { UI.inv = true; this.unlock(); } }
    if (kp.KeyK && !UI.shop && !UI.inv && !UI.map) { Prog.open = !Prog.open; Snd.play('ui'); if (Prog.open) this.unlock(); else this.lock(); }
    if (kp.KeyM && !UI.shop && !Prog.open) { UI.map = !UI.map; if (UI.map) this.unlock(); else if (!UI.blocking()) this.lock(); }
    if (kp.KeyE && !UI.inv && !UI.map && !Prog.open) {
      if (UI.shop) { UI.shop = false; this.lock(); }
      else if (NPC.near(P)) { UI.shop = true; this.unlock(); Snd.play('bird'); NPC.k.say = G.stats.traded ? 'Wieder da? Schau, was ich habe!' : 'Ein Specht! Lass uns handeln.'; NPC.k.sayT = 180; }
    }
    if (UI.shop && !NPC.near(P)) { UI.shop = false; this.lock(); }
    // Truhe schließen, wenn sie weg ist oder man sich entfernt
    if (UI.chest && (World.get(UI.chest.x, UI.chest.y, UI.chest.z) !== CHEST || Math.hypot(UI.chest.x + 0.5 - P.x, UI.chest.y + 0.5 - P.y, UI.chest.z + 0.5 - P.z) > 7)) { UI.closeInventory(P); if (!UI.blocking()) this.lock(); }
    hooks.invOpen = UI.inv;
    // Schlafen
    if (G.sleepT > 0) {
      G.sleepT--; G.frame++;
      if (G.sleepT === 75) {
        if (G.time > 0.5) { G.day++; stat('days'); }
        G.time = 0.24; P.hp = P.maxhp;
        for (const e of G.enemies.slice()) if (e.type !== 'goldbeetle' && !e.passive) removeEnemy(e);
        Weather.target = 0; this.save(true);
      }
      if (G.sleepT === 0) titleCard('Guten Morgen', 'Tag ' + G.day + ' - ausgeruht und geheilt', '#ffe08a');
      updateCamera(P, dt); playerVisual(P, dt);
      return;
    }
    G.frame++; G.playTime++;
    G.time += 1 / (60 * 60 * 12);
    if (G.time >= 1) { G.time -= 1; G.day++; stat('days'); toast('Tag ' + G.day + ' beginnt.', '#ffe08a'); }
    if (P.dead) { if (P.deadT > 90 && (mouse.lp || kp.Space)) { respawn(P); this.lock(); } }
    // unendliche Welt: die Gegend unter dem Spieler muss da sein, bevor er sich bewegt
    if (!World.ready(Math.floor(P.x) >> 4, Math.floor(P.z) >> 4)) {
      World.ensure(P.x, P.z, 1, 1e9);
      if (World.solidAt(Math.floor(P.x), Math.floor(P.y), Math.floor(P.z))) P.y = World.topSolid(P.x, P.z) + 1.02;
    }
    playerUpdate(P, dt, UI.blocking() || !this.locked(), hooks);
    // Gleitstatistik
    if (P.gliding) { this.glideRun = (this.glideRun || 0) + 1; statMax('glideMax', this.glideRun); } else this.glideRun = 0;
    if (P.y < 20) G.stats.deep = 1; if (P.y < 10) G.stats.deep10 = 1;
    const night = isNightT();
    // kurzer Halt bei harten Treffern: nur die Gegner frieren ein, die Steuerung läuft weiter
    G.camYaw = cam.yaw; Prog.tick();
    if (G.hitStop > 0) G.hitStop--; else for (const e of G.enemies.slice()) enemyUpdate(e, dt, P, night);
    trialUpdate(P, dt);
    if (G.frame % 30 === 0) this.explore(P);
    if (G.frame % 15 === 0) this.soundscape(P, night);
    hungerUpdate(P, dt);
    // Feuerstellen in der Nähe: Rauch und Funken
    if (G.frame % 60 === 0) {
      this.fires = [];
      const px = Math.floor(P.x), py = Math.floor(P.y), pz = Math.floor(P.z);
      for (let z = -12; z <= 12; z++) for (let x = -12; x <= 12; x++) for (let y = -6; y <= 6; y++) if (World.get(px + x, py + y, pz + z) === CAMPFIRE) this.fires.push([px + x, py + y, pz + z]);
    }
    if (this.fires && G.frame % 5 === 0) for (const [fx, fy, fz] of this.fires) {
      if (World.get(fx, fy, fz) !== CAMPFIRE) continue;
      Parts.add(fx + 0.5 + (Math.random() - 0.5) * 0.3, fy + 0.7, fz + 0.5 + (Math.random() - 0.5) * 0.3, (Math.random() - 0.5) * 0.2, 0.8 + Math.random() * 0.4, (Math.random() - 0.5) * 0.2, Math.random() < 0.25 ? '#ffb040' : '#6a6460', 0.08 + Math.random() * 0.06, 70, { grav: 0, drag: 0.99, glow: Math.random() < 0.25 });
    }
    if (G.boss) G.boss.update(dt, P);
    projsUpdate(dt, P);
    dropsUpdate(dt, P);
    NPC.update(P, dt, UI.shop);
    Parts.update(dt);
    for (const t of G.texts) { t.y += t.vy * dt; t.life--; }
    G.texts = G.texts.filter(t => t.life > 0);
    for (const t of G.toasts) t.t--;
    G.toasts = G.toasts.filter(t => t.t > 0);
    if (G.title && --G.title.t <= 0) G.title = null;
    for (const p of Ach.pop) p.t--; Ach.pop = Ach.pop.filter(p => p.t > 0);
    spawnTick(P, night);
    Weather.update(P);
    this.ambient(P, night);
    if (G.frame % 20 === 0) questsUpdate(P);
    if (G.frame % 60 === 0) Ach.check();
    updateCamera(P, dt);
    playerVisual(P, dt);
    MP.tick(P, dt);
    AnimalSync.tick();
    // Musik
    const under = P.y < World.surfaceY(P.x, P.z) - 10;
    const bio = World.biomeAt(P.x, P.z);
    const trk = G.boss && G.boss.state !== 'flee' ? 'boss' : under ? 'cave' : bio === 8 ? 'glow' : night ? 'night' : DAYTRACK[bio] || 'day';
    // an Gebietsgrenzen nicht ständig umschalten
    if (trk !== this.trk) { if (++this.trkT > 240 || trk === 'boss' || this.trk === 'boss' || !this.trk) { this.trk = trk; this.trkT = 0; } } else this.trkT = 0;
    Snd.setTrack(this.trk);
    if (++this.autosaveT > 60 * 180) { this.autosaveT = 0; this.save(true); }
  },
  // Entdeckungen: neue Gebiete und Bauwerke
  explore(P) {
    if (G.playTime < 400 || P.dead) return;
    const b = World.biomeAt(P.x, P.z);
    if (!Prog.S.found['b' + b]) { if (this.bioT === b) { Prog.discover('b' + b, BIOMES[b].n, 25); Prog.event('find'); } this.bioT = b; return; }
    for (const st of World.structsNear(P.x, P.z, 14)) if (Math.abs(st.y - P.y) < 30 && Prog.discover('s:' + st.type + ':' + st.x + ':' + st.z, STRUCT[st.type], 60)) { Prog.event('find'); stat('structs'); break; }
  },
  // Umgebungsklang aus Wetter, Höhe, Höhle, Wasser und Gegnern
  soundscape(P, night) {
    const fx = Math.floor(P.x), fy = Math.floor(P.y), fz = Math.floor(P.z), depth = World.surfaceY(fx, fz) - P.y;
    const cave = clamp((depth - 5) / 8, 0, 1) * (1 - (World.light(fx, fy + 1, fz) >> 4) / 15);
    let water = 0;
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, r = 3 + (i % 3) * 4, y = Math.min(SEA, Math.max(3, fy)); if (World.get(Math.floor(fx + Math.cos(a) * r), y, Math.floor(fz + Math.sin(a) * r)) === WATER) water++; }
    const fight = G.enemies.reduce((n, e) => n + (!e.passive && e.dmg > 0 && Math.hypot(e.x - P.x, e.y - P.y, e.z - P.z) < 13 ? (e.elite ? 0.8 : 0.34) : 0), 0);
    Snd.env({ wind: (1 - cave) * (0.5 + clamp((P.y - 45) / 30, 0, 0.8) + (P.gliding ? 0.5 : 0) + (P.diving ? 1.4 : 0)), rain: Weather.rain * (1 - cave), water: Math.min(1, water / 6), cave, night, birds: !night && Weather.rain < 0.3 && World.biomeAt(P.x, P.z) !== 6, fight: Math.min(1, fight) });
  },
  ambient(P, night) {
    // Leuchtwald: schwebende Sporen; Dünen: Sandschleier
    const bio = World.biomeAt(P.x, P.z);
    if ((bio === 8 || bio === 6) && P.y > World.surfaceY(P.x, P.z) - 6) for (let i = 0; i < (bio === 8 ? 1 : 2); i++) {
      if (Math.random() < 0.4) continue;
      const x = P.x + rnd(-13, 13), z = P.z + rnd(-13, 13), y = World.surfaceY(x, z) + (bio === 8 ? rnd(1, 7) : rnd(0.1, 0.9));
      if (World.get(Math.floor(x), Math.floor(y), Math.floor(z)) !== AIR) continue;
      if (bio === 8) Parts.add(x, y, z, rnd(-0.2, 0.2), rnd(0.05, 0.3), rnd(-0.2, 0.2), Math.random() < 0.5 ? '#7af0e0' : '#b8a0ff', 0.05, 220, { grav: -0.03, drag: 0.995, glow: true });
      else Parts.add(x, y, z, 2.4, 0.15, 0.9, '#e4d09a', 0.035, 70, { grav: 0.1, drag: 0.999 });
    }
    // fallende Blätter aus Baumkronen, Glühwürmchen nachts
    for (let i = 0; i < 3; i++) {
      const x = Math.floor(P.x + rnd(-14, 14)), z = Math.floor(P.z + rnd(-14, 14)), y = Math.floor(P.y + rnd(-2, 12));
      const id = World.get(x, y, z);
      if (RT[id] === 2 && World.get(x, y - 1, z) === AIR && Math.random() < 0.35) Parts.add(x + Math.random(), y - 0.05, z + Math.random(), rnd(-0.3, 0.3), 0, rnd(-0.3, 0.3), T3col(id), 0.07, 260, { grav: 0.35, drag: 0.995 });
    }
    if (night && Math.random() < 0.25) {
      const x = P.x + rnd(-12, 12), z = P.z + rnd(-12, 12), y = World.topSolid(x, z) + rnd(1, 3);
      if (Math.abs(y - P.y) < 10 && World.get(Math.floor(x), Math.floor(y), Math.floor(z)) === AIR) Parts.add(x, y, z, rnd(-0.3, 0.3), rnd(-0.1, 0.2), rnd(-0.3, 0.3), '#e8ff8a', 0.05, 200, { grav: -0.02, drag: 0.99, glow: true });
    }
  },

  // ---------- Zeichnen ----------
  render(dt) {
    // Sparstufe: Anzeige nur jedes zweite Bild neu zeichnen
    if (R.lite && this.state === 'game' && !this.paused && !UI.blocking() && !this.shotReq && !this.shotFlash && (this.uiSkip = !this.uiSkip)) { this.render3D(dt); return; }
    ctx.clearRect(0, 0, VW, VH);
    ctx.imageSmoothingEnabled = false;
    if (this.state === 'game') {
      const P = G.P;
      this.render3D(dt);
      this.drawGameUI(P);
      if (this.shotReq) { this.shotReq = false; takeScreenshot(!this.hideHud); Snd.play('ui'); this.shotFlash = 8; }
      if (this.shotFlash > 0) { ctx.fillStyle = 'rgba(255,255,255,' + (this.shotFlash / 10).toFixed(2) + ')'; ctx.fillRect(0, 0, VW, VH); this.shotFlash--; }
    } else {
      const peckHit = Menu3D.update(R.camera, dt);
      if (peckHit && this.state === 'menu' && this.screen === 'main' && Math.random() < 0.3) Snd.play('peckWood');
      R.composer.render();
      if (this.state === 'menu') this.drawMenu(); else this.drawLoading();
    }
    if (this.savedFlash > 0) { ctx.globalAlpha = Math.min(1, this.savedFlash / 30); text('Gespeichert', VW - 8, VH - 12, '#9ee07a', 1, 2); ctx.globalAlpha = 1; }
    const showCursor = this.state !== 'game' || this.paused || UI.blocking() || (G.winShown && !G.winAck) || !this.locked();
    if (showCursor && mouse.x >= 0) {
      if (UI.held) UI.item(UI.held, Math.round(mouse.x) - 4, Math.round(mouse.y) - 4, 18);
      ctx.drawImage(UI.cursor, Math.round(mouse.x), Math.round(mouse.y));
    }
  },
  render3D(dt) {
    const P = G.P;
    R.setTime(G.time, Weather.rain, R.camera.position);
    R.updateChunks(P.x, P.z);
    this.updateDamageOverlay();
    Debug.update3D(P);
    R.renderer.info.autoReset = false; R.renderer.info.reset();
    R.render(this.paused ? 0 : dt, R.camera.position);
  },
  // Risse auf dem angepickten Block
  updateDamageOverlay() {
    if (!this.crack) {
      this.crack = new THREE.Mesh(new THREE.BoxGeometry(1.004, 1.004, 1.004), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0, depthWrite: false }));
      this.crackWire = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.01, 1.01, 1.01)), new THREE.LineBasicMaterial({ color: 0x1a0c06, transparent: true, opacity: 0.55 }));
      R.scene.add(this.crack); R.scene.add(this.crackWire);
    }
    const tg = G.P.target;
    if (tg && tg.kind === 'block' && !UI.blocking() && !this.paused && !this.hideHud) {
      this.crackWire.visible = true; this.crackWire.position.set(tg.x + 0.5, tg.y + 0.5, tg.z + 0.5);
      const d = World.dmg.get(World.idx(tg.x, tg.y, tg.z));
      const t = T_(tg.id);
      if (d && t) { this.crack.visible = true; this.crack.position.copy(this.crackWire.position); this.crack.material.opacity = 0.12 + 0.45 * Math.min(1, d / t.hard); }
      else this.crack.visible = false;
    } else { this.crackWire.visible = false; this.crack.visible = false; }
  },
  drawGameUI(P) {
    if (G.sleepT > 0) {
      const t = G.sleepT, a = t > 75 ? (150 - t) / 40 : t / 50;
      UI.drawHUD(P);
      ctx.fillStyle = `rgba(8,8,20,${clamp(a, 0, 1).toFixed(2)})`; ctx.fillRect(0, 0, VW, VH);
      if (t > 40 && t < 130) { ctx.globalAlpha = clamp(Math.min(t - 40, 130 - t) / 20, 0, 1); text('Z z z', VW / 2, VH / 2 - 4 - (t % 30) / 10, '#c9d4ff', 2, 1); ctx.globalAlpha = 1; }
      return;
    }
    // Unterwasser-Tönung
    if (R.uniforms.uUnder.value) { ctx.fillStyle = 'rgba(20,60,120,0.25)'; ctx.fillRect(0, 0, VW, VH); }
    const bare = this.hideHud && !UI.blocking() && !this.paused && !P.dead;
    if (!bare) {
      UI.debug = Debug.on;
      UI.drawHUD(P);
      this.drawAchPopups();
      this.drawChat();
      if (!UI.blocking()) Debug.draw(P, this);
    }
    if (!bare && !Debug.on && opts.fps3) text((this.fps || '--') + ' FPS' + (R.dynScale < 1 ? ' · ' + Math.round(R.dynScale * 100) + '%' : ''), 6, VH - 12, !this.fps || this.fps >= 50 ? '#9fdc7a' : this.fps >= 30 ? '#ffd76a' : '#ff7a6a', 1, 0);
    if (UI.shop && !UI.inv) { UI.drawShop(P); UI.drawTooltip(P); }
    if (UI.inv) { UI.drawInventory(P, hooks); UI.drawTooltip(P); }
    if (UI.map) UI.drawMap(P);
    if (Prog.open && Prog.draw(UI, COL)) { Prog.open = false; this.lock(); }
    if (!UI.blocking() && !this.paused && !this.locked() && !P.dead) {
      ctx.fillStyle = 'rgba(10,6,4,0.45)'; ctx.fillRect(0, VH / 2 - 14, VW, 22);
      text('Klicke ins Spiel, um zu spielen', VW / 2, VH / 2 - 6, COL.gold, 1, 1, '#000');
    }
    Touch.draw();
    if (G.winShown && !G.winAck) this.drawVictory();
    if (this.paused) this.drawPause();
  },
  drawAchPopups() {
    let y = 112;
    for (const p of Ach.pop) {
      const a = Math.min(1, p.t / 30, (300 - p.t) / 15);
      ctx.globalAlpha = clamp(a, 0, 1);
      const w = 150, x = VW - w - 8;
      UI.panel(x, y, w, 26);
      text('Erfolg!', x + 8, y + 6, COL.gold, 1, 0);
      text(p.a.n, x + 8, y + 15, COL.ink, 1, 0);
      ctx.globalAlpha = 1; y += 32;
    }
  },
  drawVictory() {
    ctx.fillStyle = 'rgba(10,6,4,0.65)'; ctx.fillRect(0, 0, VW, VH);
    const w = 280, h = 140, x = Math.round(VW / 2 - w / 2), y = Math.round(VH / 2 - h / 2);
    UI.panel(x, y, w, h, 'Sieg!');
    text('Der Himmel gehört wieder den Spechten!', VW / 2, y + 16, COL.gold, 1, 1);
    const lines = wrapText('Der Habichtkönig ist besiegt. Der Wald atmet auf, und überall hörst du das Trommeln deiner Artgenossen. Die Welt bleibt offen - spiel weiter, so lange du willst.', w - 30);
    lines.forEach((l, i) => text(l, VW / 2, y + 34 + i * 10, COL.ink, 1, 1));
    const mins = Math.floor(G.playTime / 3600);
    text('Spielzeit ' + mins + ' Min. · ' + G.kills + ' Gegner · Tag ' + G.day, VW / 2, y + h - 38, COL.dim, 1, 1);
    if (UI.btn(VW / 2 - 50, y + h - 24, 100, 16, 'Weiterspielen')) { G.winAck = true; this.lock(); }
  },
  drawPause() {
    ctx.fillStyle = 'rgba(10,6,4,0.55)'; ctx.fillRect(0, 0, VW, VH);
    if (this.pauseScreen === 'controls') { if (this.drawControls()) this.pauseScreen = 'main'; return; }
    if (this.pauseScreen === 'options') { if (this.drawOptions()) this.pauseScreen = 'main'; return; }
    if (this.pauseScreen === 'packs') { if (this.drawPacks()) this.pauseScreen = 'main'; return; }
    if (this.pauseScreen === 'ach') { if (this.drawAch()) this.pauseScreen = 'main'; return; }
    const items = [['Weiterspielen', () => { this.paused = false; this.lock(); }], ['Talente & Aufträge', () => { this.paused = false; Prog.open = true; }], ['Steuerung', () => { this.pauseScreen = 'controls'; }], ['Optionen', () => { this.pauseScreen = 'options'; }], ['Texturen & Shader', () => { this.pauseScreen = 'packs'; }], ['Erfolge', () => { this.pauseScreen = 'ach'; }]];
    if (MP.on && !MP.isHost) { if (MP.dedicated) items.push(['Speichern', () => this.save()]); items.push(['Welt verlassen', () => this.toMenu()]); }
    else {
      if (HostNet.can() && !MP.on) items.push(['Für Freunde öffnen', () => { this.openToFriends(); this.paused = false; this.lock(); }]);
      items.push(['Speichern', () => this.save()], ['Speichern & Menü', async () => { await this.save(); this.toMenu(); }]);
    }
    if (DESKTOP) items.push(['Spiel beenden', async () => { await this.save(true); if (MP.on) await new Promise(r => setTimeout(r, 400)); window.peckDesktop.quit(); }]);
    const rh = Math.min(20, Math.floor((VH - 50) / items.length)), w = 150, h = items.length * rh + 24, x = Math.round(VW / 2 - w / 2), y = Math.round(VH / 2 - h / 2);
    UI.panel(x, y, w, h, 'Pause');
    items.forEach(([l, f], i) => { if (UI.btn(x + 12, y + 12 + i * rh, w - 24, rh - 4, l)) f(); });
    if (MP.on && MP.isHost) {
      const ip = (MP.ips.length ? MP.ips.join(' / ') : 'keine Netzwerk-IP gefunden') + (MP.port !== MP_PORT ? ':' + MP.port : '');
      text('Freunde verbinden sich mit: ' + ip, VW / 2, y + h + 8, '#9ee07a', 1, 1, '#000');
      text((MP.peers.size + 1) + ' Spieler in der Welt', VW / 2, y + h + 18, COL.ink, 1, 1, '#000');
    }
  },
  toMenu() {
    if (MP.on && MP.dedicated) this.save(true);
    if (MP.on) this.leaveMP();
    UI.chatOpen = false; TextIn.field = null;
    this.state = 'menu'; this.screen = 'main'; this.paused = false; this.unlock();
    for (const e of G.enemies.slice()) removeEnemy(e);
    if (G.boss) G.boss.remove();
    R.clearSections();
    this.menuPass(); Snd.setTrack('menu');
  },
  drawControls() {
    const rows = [
      ['W A S D', 'Laufen (relativ zur Kamera)'], ['Maus', 'Umschauen'], ['Leertaste', 'Springen · in der Luft flattern · halten: gleiten'],
      ['W am Stamm', 'Festkrallen, W/S klettern, A/D um den Stamm'], ['Linksklick', 'Picken: Blöcke abbauen, angreifen'],
      ['Rechtsklick', 'Block setzen · essen · benutzen · schlafen'], ['Q / Mittelklick', 'Zunge: Larven, Harz, Beute greifen'],
      ['F (am Stamm)', 'Trommelwirbel: Schockwelle'], ['R', 'Ausweichrolle: kurz unverwundbar'], ['C in der Luft', 'Sturzflug mit Aufprallwelle'], ['K', 'Talente und Aufträge'], ['1-0 / Mausrad', 'Schnellleiste'], ['Tab / I', 'Rucksack und Werkbank'],
      ['E', 'Mit Kuno handeln'], ['M', 'Karte'], ['V / F5', 'Kameraperspektive wechseln'], ['Shift + Mausrad', 'Kamera-Abstand'], ['Esc', 'Pause'],
      ['Strg / 2x W', 'Sprinten'], ['T / Enter / /', 'Chat und Befehle (/help)'], ['F1 · F2 · F3', 'Anzeige aus · Bildschirmfoto · Debug (F3+Q Hilfe)'],
      ['F11', 'Vollbild'], ['2x Leertaste', 'Kreativ: Fliegen (Leertaste hoch, Shift runter)'],
      ['Gamepad', 'A springen, B rollen, RT picken, LT setzen, Y Zunge, RB trommeln'],
    ];
    const rh = Math.min(11, Math.floor((VH - 50) / rows.length)), w = Math.min(440, VW - 20), h = rows.length * rh + 34, x = Math.round(VW / 2 - w / 2), y = Math.round(VH / 2 - h / 2);
    UI.panel(x, y, w, h, 'Steuerung');
    rows.forEach(([k, d], i) => { text(k, x + 12, y + 12 + i * rh, COL.gold, 1, 0); text(d, x + 100, y + 12 + i * rh, COL.ink, 1, 0); });
    return UI.btn(x + w / 2 - 40, y + h - 22, 80, 15, 'Zurück') || kp.Escape;
  },
  // ---------- Texturpakete & Shader ----------
  drawPacks() {
    const w = Math.min(470, VW - 12), h = Math.min(VH - 16, 262), x = Math.round(VW / 2 - w / 2), y = Math.round(VH / 2 - h / 2);
    if (this.state === 'game') { ctx.fillStyle = 'rgba(10,6,4,0.25)'; ctx.fillRect(0, 0, VW, VH); }
    UI.panel(x, y, w, h, 'Texturen & Shader');
    const tab = this.packTab || 'tex';
    if (UI.btn(x + 10, y + 8, 110, 14, 'Texturpakete')) { this.packTab = 'tex'; this.packScroll = 0; }
    if (UI.btn(x + 124, y + 8, 110, 14, 'Shader')) { this.packTab = 'sh'; this.packScroll = 0; }
    ctx.fillStyle = '#ffd76a'; ctx.fillRect(tab === 'tex' ? x + 10 : x + 124, y + 23, 110, 2);
    const list = tab === 'tex' ? TexPacks.all() : SHADER_PACKS, cur = tab === 'tex' ? TexPacks.cur : ShaderPacks.cur;
    text(list.length + (tab === 'tex' ? ' Pakete' : ' Shader') + ' · Klick = sofort anwenden', x + w - 10, y + 12, COL.dim, 1, 2);
    const rh = 22, top = y + 30, bottom = y + h - 26, vis = Math.max(1, Math.floor((bottom - top) / rh));
    const maxS = Math.max(0, list.length - vis);
    if (UI.inRect(x, top, w, bottom - top) && mouse.wheel) { this.packScroll = clamp((this.packScroll || 0) + Math.sign(mouse.wheel), 0, maxS); mouse.wheel = 0; }
    this.packScroll = clamp(this.packScroll || 0, 0, maxS);
    const rw = w - 22;
    for (let k = 0; k < vis && k + this.packScroll < list.length; k++) {
      const p = list[k + this.packScroll], rx = x + 8, ry = top + k * rh, on = p.id === cur, hov = UI.inRect(rx, ry, rw, rh - 2);
      ctx.fillStyle = on ? '#5a3c22' : hov ? '#3e2a1c' : k % 2 ? 'rgba(0,0,0,0.14)' : 'rgba(0,0,0,0)'; ctx.fillRect(rx, ry, rw, rh - 2);
      if (on) { ctx.fillStyle = COL.gold; ctx.fillRect(rx, ry, 2, rh - 2); }
      let tx = rx + 8;
      if (tab === 'tex') { ctx.imageSmoothingEnabled = false; ctx.drawImage(TexPacks.preview(p.id), rx + 6, ry + 2, 64, 16); tx = rx + 76; }
      else { for (let i = 0; i < 3; i++) { ctx.fillStyle = i < (p.cost || 0) ? (p.cost >= 3 ? '#ff8a6a' : p.cost === 2 ? '#ffd76a' : '#9ee07a') : '#2a1a10'; ctx.fillRect(rx + 6 + i * 5, ry + 13, 4, 4); } tx = rx + 26; }
      text(p.n, tx, ry + 3, on ? COL.gold : COL.ink, 1, 0);
      text(p.d, tx, ry + 12, COL.dim, 1, 0);
      if (p.custom && UI.btn(rx + rw - 18, ry + 3, 14, 14, 'x')) { this.deleteTexPack(p.id); return false; }
      else if (hov && mouse.lp && !on) {
        Snd.play('ui');
        if (tab === 'tex') { TexPacks.apply(p.id); refreshMenuTextures(); opts.texpack = p.id; }
        else { ShaderPacks.apply(p.id); opts.shaderpack = p.id; }
        saveOpts();
      }
    }
    if (list.length > vis) {
      const sh = bottom - top - 2, th = Math.max(8, sh * vis / list.length), ty = top + (sh - th) * this.packScroll / maxS;
      ctx.fillStyle = '#2a1a10'; ctx.fillRect(x + w - 10, top, 3, sh);
      ctx.fillStyle = COL.wood4; ctx.fillRect(x + w - 10, Math.round(ty), 3, Math.round(th));
    }
    const by = y + h - 20;
    if (tab === 'tex') {
      if (UI.btn(x + 10, by, 110, 14, 'Eigenes laden')) this.importTexPack();
      if (UI.btn(x + 124, by, 110, 14, 'Vorlage speichern')) this.exportTexTemplate();
    } else text('Punkte: Leistungsbedarf', x + 12, by + 4, COL.dim, 1, 0);
    if (this.packMsg && this.packMsg[2] > Date.now()) text(this.packMsg[0], x + w / 2, by - 9, this.packMsg[1], 1, 1, '#000');
    return UI.btn(x + w - 90, by, 80, 14, 'Fertig') || kp.Escape;
  },
  async importTexPack() {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'image/png,image/*'; inp.multiple = true;
    inp.onchange = async () => {
      const files = [...inp.files]; if (!files.length) return;
      const stem = f => f.name.replace(/\.[^.]+$/, '');
      const load = f => new Promise(res => { const img = new Image(); img.onload = () => res(img); img.onerror = () => res(null); img.src = URL.createObjectURL(f); });
      const names = new Set(TEX_NAMES);
      let tex = {};
      if (files.length === 1 && !names.has(stem(files[0]))) { const img = await load(files[0]); if (img) tex = sheetToTextures(img); }
      else for (const f of files) { if (!names.has(stem(f))) continue; const img = await load(f); if (img) tex[stem(f)] = imageToTexture(img); }
      const n = Object.keys(tex).length;
      if (!n) { this.packMsg = ['Keine passenden Bilder gefunden (Vorlage oder Texturnamen benutzen)', '#ff8a7a', Date.now() + 5000]; return; }
      const pack = { id: 'custom_' + Date.now(), n: (files.length === 1 ? stem(files[0]) : 'Eigenes Paket ' + (TexPacks.custom.length + 1)).slice(0, 24), tex };
      TexPacks.custom.push(pack);
      await DB.put('texpacks', TexPacks.custom);
      TexPacks.apply(pack.id); refreshMenuTextures(); opts.texpack = pack.id; saveOpts();
      this.packMsg = ['"' + pack.n + '" geladen: ' + n + ' Texturen', '#9ee07a', Date.now() + 5000];
    };
    inp.click();
  },
  async deleteTexPack(id) {
    TexPacks.custom = TexPacks.custom.filter(c => c.id !== id);
    await DB.put('texpacks', TexPacks.custom);
    if (TexPacks.cur === id) { TexPacks.apply('standard'); refreshMenuTextures(); opts.texpack = 'standard'; saveOpts(); }
  },
  exportTexTemplate() {
    const url = makeTemplate().toDataURL('image/png'), name = 'Peckventure-Texturvorlage.png';
    if (DESKTOP && window.peckDesktop.saveShot) window.peckDesktop.saveShot(name, url).then(r => { this.packMsg = [r && r.ok ? 'Gespeichert in Bilder/Peckventure: ' + name : 'Speichern fehlgeschlagen', r && r.ok ? '#9ee07a' : '#ff8a7a', Date.now() + 6000]; });
    else { const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); this.packMsg = ['Vorlage heruntergeladen: ' + name, '#9ee07a', Date.now() + 5000]; }
  },
  drawOptions() {
    const w = 260, h = 281, x = Math.round(VW / 2 - w / 2), y = Math.round(VH / 2 - h / 2);
    UI.panel(x, y, w, h, 'Optionen');
    let yy = y + 14;
    const row = (l) => { text(l, x + 12, yy, COL.ink, 1, 0); };
    const PRE = [['Niedrig', { rd3: 64, res3: 0.75, bloom3: false, shadows3: false, hd3: 0 }], ['Mittel', { rd3: 96, res3: 1, bloom3: true, shadows3: false, hd3: 1 }], ['Hoch', { rd3: 128, res3: 1, bloom3: true, shadows3: true, hd3: 2 }], ['Ultra', { rd3: 192, res3: 1, bloom3: true, shadows3: true, hd3: 3 }]];
    const cur = PRE.findIndex(([, o]) => Object.keys(o).every(k => (opts[k] === undefined ? { rd3: 96, res3: 1, bloom3: true, shadows3: false, hd3: 2 }[k] : opts[k]) === o[k]));
    row('Grafikstufe'); if (UI.btn(x + 120, yy - 3, 120, 13, cur < 0 ? 'Eigene' : PRE[cur][0])) { Object.assign(opts, PRE[(cur + 1) % PRE.length][1]); R.dynScale = 1; R.applyOpts(); R.setHD(opts.hd3); } yy += 17;
    const HDN = ['Einfach (schnell)', 'Mittel', 'Fein', 'Foto mit Tiefe'];
    row('Texturen'); if (UI.btn(x + 120, yy - 3, 120, 13, HDN[R.hd])) { opts.hd3 = (R.hd + 1) % 4; R.setHD(opts.hd3); } yy += 17;
    row('Musik'); opts.music = UI.slider(x + 120, yy + 2, 120, opts.music, 'mu'); yy += 16;
    row('Effekte'); opts.sfx = UI.slider(x + 120, yy + 2, 120, opts.sfx, 'sf'); yy += 16;
    row('Mausempfindlichkeit'); opts.sens3 = 0.3 + UI.slider(x + 120, yy + 2, 120, ((opts.sens3 || 1) - 0.3) / 2.2, 'se') * 2.2; yy += 16;
    row('Sichtfeld ' + Math.round(opts.fov3 || 72)); const fv = 55 + UI.slider(x + 120, yy + 2, 120, ((opts.fov3 || 72) - 55) / 45, 'fv') * 45; if (Math.abs(fv - (opts.fov3 || 72)) > 0.5) { opts.fov3 = fv; R.camera.fov = fv; R.camera.updateProjectionMatrix(); } yy += 18;
    const rds = [64, 96, 128, 160, 192];
    row('Sichtweite'); if (UI.btn(x + 120, yy - 3, 120, 13, (opts.rd3 || 96) + ' Blöcke')) { const i = rds.indexOf(opts.rd3 || 96); opts.rd3 = rds[(i + 1) % rds.length]; R.applyOpts(); } yy += 17;
    const res = [0.6, 0.75, 1];
    row('Auflösung'); if (UI.btn(x + 120, yy - 3, 120, 13, Math.round((opts.res3 || 1) * 100) + ' %')) { const i = res.indexOf(opts.res3 || 1); opts.res3 = res[(i + 1) % res.length]; R.applyOpts(); } yy += 17;
    row('Leuchten (Bloom)'); if (UI.btn(x + 120, yy - 3, 120, 13, opts.bloom3 === false ? 'Aus' : 'An')) { opts.bloom3 = opts.bloom3 === false; R.applyOpts(); } yy += 17;
    row('Sonnenschatten'); if (UI.btn(x + 120, yy - 3, 120, 13, opts.shadows3 === true ? 'An' : 'Aus')) opts.shadows3 = opts.shadows3 !== true; yy += 17;
    row('Auto-Auflösung'); if (UI.btn(x + 120, yy - 3, 120, 13, opts.auto3 === false ? 'Aus' : 'An')) { opts.auto3 = opts.auto3 === false; R.dynScale = 1; R.applyScale(); } yy += 17;
    row('FPS anzeigen (F3)'); if (UI.btn(x + 120, yy - 3, 120, 13, opts.fps3 ? 'An' : 'Aus')) opts.fps3 = !opts.fps3; yy += 17;
    row('Bildschirmwackeln'); if (UI.btn(x + 120, yy - 3, 120, 13, opts.shake === false ? 'Aus' : 'An')) opts.shake = opts.shake === false; yy += 17;
    row('Maus Y umkehren'); if (UI.btn(x + 120, yy - 3, 120, 13, opts.invY3 ? 'An' : 'Aus')) opts.invY3 = !opts.invY3; yy += 17;
    Snd.applyVol && Snd.applyVol();
    const back = UI.btn(x + w / 2 - 40, y + h - 20, 80, 14, 'Zurück') || kp.Escape;
    if (back) saveOpts();
    return back;
  },
  drawAch() {
    const cols = VW >= 420 ? 2 : 1, cw = Math.floor(Math.min(220, (VW - 24) / cols)), rows = Math.ceil(ACH3.length / cols);
    const rh = Math.min(22, Math.floor((VH - 70) / rows));
    const w = cw * cols + 16, h = rows * rh + 36, x = Math.round(VW / 2 - w / 2), y = Math.round(VH / 2 - h / 2);
    UI.panel(x, y, w, h, 'Erfolge ' + Ach.count() + '/' + ACH3.length);
    ACH3.forEach((a, i) => {
      const cx = x + 8 + (i % cols) * cw, cy = y + 10 + Math.floor(i / cols) * rh;
      const got = Ach.got[a.id];
      ctx.fillStyle = got ? '#ffd76a' : '#3a2a1c'; ctx.fillRect(cx, cy + 2, 7, 7);
      text(a.n, cx + 11, cy + 1, got ? COL.gold : COL.dim, 1, 0);
      if (rh >= 18) text(a.d, cx + 11, cy + 10, got ? COL.ink : '#6a5a48', 1, 0, false);
    });
    return UI.btn(x + w / 2 - 40, y + h - 20, 80, 14, 'Zurück') || kp.Escape;
  },

  // ---------- Menü ----------
  makeLogo() {
    const s = 'PECKVENTURE', sc = 4;
    const w = textW(s) * sc + 16, h = 7 * sc + 16;
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
    const prev = window.ctx; // text() zeichnet auf ctx – wir zeichnen in eigenes Canvas über g
    void prev;
    text(s, w / 2, 8, '#2a140a', sc, 1, false, g);
    for (const [dx, dy] of [[-2, 0], [2, 0], [0, -2], [0, 2], [2, 2]]) text(s, w / 2 + dx, 8 + dy, '#2a140a', sc, 1, false, g);
    const [c2, g2] = [document.createElement('canvas'), null]; void c2; void g2;
    text(s, w / 2, 8, '#ffd76a', sc, 1, false, g);
    g.globalCompositeOperation = 'source-atop';
    const gr = g.createLinearGradient(0, 8, 0, 8 + 7 * sc); gr.addColorStop(0, '#fff0b0'); gr.addColorStop(0.5, '#ffb84a'); gr.addColorStop(1, '#d8602a');
    g.fillStyle = gr; g.fillRect(0, 8, w, 7 * sc);
    g.globalCompositeOperation = 'source-over';
    return c;
  },
  drawMenu() {
    this.menuT++;
    if (!this.logo) this.logo = this.makeLogo();
    ctx.fillStyle = 'rgba(20,10,6,0.18)'; ctx.fillRect(0, 0, VW, VH);
    const lw = this.logo.width, lx = Math.round(VW / 2 - lw / 2), ly = Math.round(VH * 0.08 + Math.sin(this.menuT * 0.03) * 2);
    ctx.drawImage(this.logo, lx, ly);
    text('3D', lx + lw - 6, ly + this.logo.height - 4, '#9ee07a', 2, 2, '#1a0c06');
    text('Ein Specht-Abenteuer in drei Dimensionen', VW / 2, ly + this.logo.height + 8, '#fff0d0', 1, 1, '#2a140a');
    if (this.screen === 'controls') { if (this.drawControls()) this.screen = 'main'; return; }
    if (this.screen === 'options') { if (this.drawOptions()) this.screen = 'main'; return; }
    if (this.screen === 'packs') { if (this.drawPacks()) this.screen = 'main'; return; }
    if (this.screen === 'ach') { if (this.drawAch()) this.screen = 'main'; return; }
    if (this.screen === 'mp') { this.drawMPMenu(); return; }
    if (this.screen === 'server') { this.drawServerMenu(); return; }
    if (this.screen === 'newworld') {
      const w = 260, h = 128, x = Math.round(VW / 2 - w / 2), y = Math.round(VH / 2 - h / 2);
      UI.panel(x, y, w, h, 'Neue Welt');
      const mode = this.newMode || 'survival';
      text('Spielmodus', x + 14, y + 14, COL.dim, 1, 0);
      if (UI.btn(x + 80, y + 10, 80, 15, 'Überleben')) this.newMode = 'survival';
      if (UI.btn(x + 166, y + 10, 80, 15, 'Kreativ')) this.newMode = 'creative';
      ctx.fillStyle = '#ffd76a'; ctx.fillRect(mode === 'creative' ? x + 166 : x + 80, y + 26, 80, 2);
      text(mode === 'creative' ? 'Unendlich Blöcke, fliegen, keine Gefahr' : 'Sammeln, bauen, Bosse besiegen', VW / 2, y + 34, COL.ink, 1, 1);
      text('Seed', x + 14, y + 52, COL.dim, 1, 0);
      TextIn.draw(x + 80, y + 48, 166, 'seed', 'leer = zufällig');
      if (this.hasSave) text('Dein alter Spielstand wird überschrieben!', VW / 2, y + 72, '#ff9c7a', 1, 1);
      if (UI.btn(x + 14, y + h - 26, 110, 16, 'Welt erschaffen')) {
        const sv = (TextIn.val.seed || '').trim();
        let seed = 0;
        if (sv) { seed = /^-?\d+$/.test(sv) ? (parseInt(sv, 10) | 0) : [...sv].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) | 0, 7); if (!seed) seed = 1; }
        this.screen = 'main'; TextIn.field = null; this.newMode = mode; this.newWorld(seed || undefined);
      }
      if (UI.btn(x + w - 104, y + h - 26, 90, 16, 'Abbrechen') || kp.Escape) { this.screen = 'main'; TextIn.field = null; }
      return;
    }
    const signs = [];
    if (this.hasSave) signs.push(['Weiterspielen', 'Tag ' + this.info.day + ' · Bosse ' + this.info.bosses + '/4', () => this.continueGame()]);
    signs.push(['Neue Welt', null, () => { this.screen = 'newworld'; this.newMode = 'survival'; TextIn.val.seed = ''; }]);
    signs.push(['Mehrspieler', null, () => { this.screen = 'mp'; this.mpErr = null; this.scanStarted = false; }]);
    signs.push(['Steuerung', null, () => { this.screen = 'controls'; }]);
    signs.push(['Optionen', null, () => { this.screen = 'options'; }]);
    signs.push(['Texturen & Shader', TexPacks.get(TexPacks.cur).n + ' · ' + ShaderPacks.get(ShaderPacks.cur).n, () => { this.screen = 'packs'; }]);
    signs.push(['Erfolge', Ach.count() + '/' + ACH3.length, () => { this.screen = 'ach'; }]);
    if (DESKTOP) signs.push(['Beenden', null, () => window.peckDesktop.quit()]);
    let sh = 24, gap = 10;
    const sw = 120, top = ly + this.logo.height + 22;
    // wenig Platz (Handy quer): Schilder enger setzen
    if (top + signs.length * (sh + gap) + 4 > VH - 26) { sh = 18; gap = Math.max(2, Math.floor((VH - 26 - top - signs.length * sh - 4) / signs.length)); }
    const total = signs.length * (sh + gap);
    let y = Math.round(Math.max(top, VH / 2 - total / 2 + 20));
    if (y + total > VH - 26) y = Math.round(top);
    const x = Math.round(VW * 0.08);
    signs.forEach(([l, sub, f], i) => {
      const h = sub ? sh + 4 : sh;
      if (UI.sign(x, y, sw, h, l, this.menuT * 0.2 + i, sub)) f();
      y += h + gap;
    });
    const lines = wrapText('Tipp: ' + this.tip, Math.min(260, VW - 40));
    lines.forEach((l, i) => text(l, VW / 2, VH - 18 - (lines.length - 1 - i) * 9, '#fff0d0', 1, 1, '#2a140a'));
    text('v' + VERSION, VW - 6, VH - 10, 'rgba(255,240,208,0.6)', 1, 2, false);
  },
  drawLoading() {
    ctx.fillStyle = 'rgba(14,8,6,0.82)'; ctx.fillRect(0, 0, VW, VH);
    const w = Math.min(240, VW - 40), x = Math.round(VW / 2 - w / 2), y = Math.round(VH / 2);
    text('Peckventure 3D', VW / 2, y - 40, COL.gold, 2, 1, '#000');
    text(this.genMsg + '...', VW / 2, y - 14, COL.ink, 1, 1);
    ctx.fillStyle = COL.wood0; ctx.fillRect(x - 2, y - 2, w + 4, 10);
    ctx.fillStyle = '#2a1a10'; ctx.fillRect(x, y, w, 6);
    ctx.fillStyle = COL.gold; ctx.fillRect(x, y, Math.round(w * this.genP), 6);
    const lines = wrapText(this.tip, Math.min(260, VW - 40));
    lines.forEach((l, i) => text(l, VW / 2, y + 26 + i * 9, COL.dim, 1, 1));
  },
};

function T_(id) { return T[id]; }
const leafCols = {};
function T3col(id) { return leafCols[id] || (leafCols[id] = T[id].map || '#3f8a2e'); }

window.PeckDbg = { R, cam, look, UI, NPC, Weather, spawnEnemy, makeElite, hurtEnemy, trySummon, MP, TextIn, texCanvas, TEX_NAMES, TexPacks, ShaderPacks, SHADER_PACKS, makeTemplate, sheetToTextures }; window.PeckMain = Main; window.PeckG = G; window.PeckWorld = World; window.PeckR = R;
Main.boot();
void WY; void SEA; void addItem; void countItem; void spawnEnemy; void breakBlock; void BOSS_INFO; void QUESTS; void WATER; void IT; void BEAKS; void ARMORS; void WINGS; void UPG;
