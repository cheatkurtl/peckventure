// ============================================================
//  PECKVENTURE 3D – Sandbox-Werkzeuge: Debug-Anzeige (F3), Bildschirmfoto (F2),
//  Chat-Befehle und Spielmodi (Überleben / Kreativ)
// ============================================================
/* global cv, ctx, VW, VH, text, textW, IT, T, BEAKS, opts, clamp */
import * as THREE from 'three';
import { World, WX, WZ, WY, SEA, BIOMES, CS } from './world.js';
import { R } from './render.js';
import { G, addItem, toast } from './state.js';
import { cam } from './player.js';
import { MP } from './mp.js';
import { ETYPES, spawnEnemy } from './enemies.js';

const fmt = (n, d = 3) => (Math.round(n * 10 ** d) / 10 ** d).toFixed(d);
export const clock = t => { const m = Math.floor(((t % 1) + 1) % 1 * 1440); return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
// Zeit in "Ticks" (0 = 6:00 Uhr, 6000 = Mittag, 18000 = Mitternacht) - wie in vielen Blockspielen üblich
const toTicks = t => Math.round((((t - 0.25) % 1) + 1) % 1 * 24000);
const fromTicks = k => ((((k / 24000) + 0.25) % 1) + 1) % 1;

export function facing() {
  const dx = -Math.sin(cam.yaw), dz = -Math.cos(cam.yaw);
  if (Math.abs(dz) >= Math.abs(dx)) return dz < 0 ? 'Norden (-Z)' : 'Süden (+Z)';
  return dx > 0 ? 'Osten (+X)' : 'Westen (-X)';
}

// ---------------------------------------------------------
//  F3 – Debug-Anzeige, F3+G Chunkgrenzen, F3+B Hitboxen
// ---------------------------------------------------------
export const Debug = {
  on: false, chunks: false, boxes: false, help: false, f3Held: false, combo: false, gpu: null,
  lines: null, boxPool: [],
  // F3 gedrückt halten + Taste = Kombination; F3 allein loslassen = Anzeige an/aus
  input(keys, kp) {
    if (kp.F3) { this.f3Held = true; this.combo = false; }
    if (this.f3Held && keys.F3) {
      if (kp.KeyG) { this.chunks = !this.chunks; this.combo = true; toast('Chunkgrenzen ' + (this.chunks ? 'an' : 'aus'), '#c9e88a'); kp.KeyG = false; }
      if (kp.KeyB) { this.boxes = !this.boxes; this.combo = true; toast('Hitboxen ' + (this.boxes ? 'an' : 'aus'), '#c9e88a'); kp.KeyB = false; }
      if (kp.KeyQ) { this.help = !this.help; this.combo = true; kp.KeyQ = false; }
    }
    if (this.f3Held && !keys.F3) { this.f3Held = false; if (!this.combo) this.on = !this.on; }
  },
  gpuName() {
    if (this.gpu) return this.gpu;
    try {
      const gl = R.renderer.getContext(), ext = gl.getExtension('WEBGL_debug_renderer_info');
      this.gpu = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)).replace(/ANGLE \((.*)\)/, '$1').slice(0, 60);
    } catch (e) { this.gpu = 'unbekannt'; }
    return this.gpu;
  },
  // 3D-Hilfslinien
  update3D(P) {
    if (!this.lines) {
      // Gitter aus 4x4 senkrechten Linien (3x3 Chunks) + Rahmen auf Spielerhöhe
      const pos = [], col = [];
      for (let i = 0; i <= 3; i++) for (let k = 0; k <= 3; k++) {
        const inner = (i === 1 || i === 2) && (k === 1 || k === 2);
        pos.push((i - 1) * CS, 0, (k - 1) * CS, (i - 1) * CS, WY, (k - 1) * CS);
        const c = inner ? [1, 0.85, 0.2] : [0.3, 0.5, 1]; col.push(...c, ...c);
      }
      for (let y = 0; y <= WY; y += CS) {
        const s = [[0, 0, CS, 0], [CS, 0, CS, CS], [CS, CS, 0, CS], [0, CS, 0, 0]];
        for (const [a, b, c2, d] of s) { pos.push(a, y, b, c2, y, d); col.push(1, 0.85, 0.2, 1, 0.85, 0.2); }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      this.lines = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.8, depthTest: true }));
      this.lines.frustumCulled = false;
      R.scene.add(this.lines);
    }
    this.lines.visible = this.chunks;
    if (this.chunks) this.lines.position.set(Math.floor(P.x / CS) * CS, 0, Math.floor(P.z / CS) * CS);
    // Hitboxen
    const list = [];
    if (this.boxes) {
      for (const e of G.enemies) list.push([e.x, e.y, e.z, e.hw, e.h, 0xffffff]);
      for (const d of G.drops) list.push([d.x, d.y - 0.12, d.z, 0.12, 0.24, 0x9ee07a]);
      for (const p of MP.peers.values()) if (p.P) list.push([p.P.x, p.P.y, p.P.z, p.P.hw || 0.2, p.P.h || 0.5, 0x7ac8ff]);
      if (cam.fp === false || cam.front) list.push([P.x, P.y, P.z, P.hw, P.h, 0xffd76a]);
      if (G.boss && G.boss.alive && G.boss.hitboxes) for (const hb of G.boss.hitboxes()) list.push([hb[0], hb[1] - hb[3], hb[2], hb[3], hb[3] * 2, 0xff6a5a]);
    }
    while (this.boxPool.length < list.length) {
      const b = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: 0xffffff }));
      b.frustumCulled = false; R.scene.add(b); this.boxPool.push(b);
    }
    this.boxPool.forEach((b, i) => {
      const h = list[i]; b.visible = !!h; if (!h) return;
      b.position.set(h[0], h[1] + h[4] / 2, h[2]); b.scale.set(h[3] * 2, h[4], h[3] * 2); b.material.color.setHex(h[5]);
    });
  },
  draw(P, main) {
    if (this.help) this.drawHelp();
    if (!this.on) return;
    const info = R.renderer.info, bx = Math.floor(P.x), by = Math.floor(P.y), bz = Math.floor(P.z);
    const spd = Math.hypot(P.vx, P.vz);
    const L = [
      'Peckventure 3D ' + main.version + ' (' + (MP.on ? (MP.isHost ? 'Mehrspieler, Host' : MP.dedicated ? 'Server: ' + (MP.server || '?') : 'Mehrspieler') : 'Einzelspieler') + ')',
      (main.fps || '--') + ' FPS · Auflösung ' + Math.round(R.dynScale * (opts.res3 || 1) * 100) + '% · Sichtweite ' + (opts.rd3 || 96),
      'Zeichenaufrufe ' + info.render.calls + ' · Dreiecke ' + Math.round(info.render.triangles / 1000) + 'k',
      'Gegner ' + G.enemies.length + ' · Items ' + G.drops.length + (G.boss ? ' · Boss aktiv' : '') + (MP.on ? ' · Spieler ' + (MP.peers.size + 1) : ''),
      '',
      'XYZ: ' + fmt(P.x) + ' / ' + fmt(P.y) + ' / ' + fmt(P.z),
      'Block: ' + bx + ' ' + by + ' ' + bz,
      'Chunk: ' + Math.floor(bx / CS) + ' ' + Math.floor(by / CS) + ' ' + Math.floor(bz / CS) + ' (in Chunk ' + (((bx % CS) + CS) % CS) + ' ' + (((by % CS) + CS) % CS) + ' ' + (((bz % CS) + CS) % CS) + ')',
      'Blickrichtung: ' + facing() + ' (' + fmt(((-cam.yaw * 180 / Math.PI) % 360 + 540) % 360 - 180, 1) + ' / ' + fmt(cam.pitch * 180 / Math.PI, 1) + ')',
      'Biom: ' + ((BIOMES[World.biomeAt(P.x, P.z)] || {}).n || '?'),
      'Oberfläche ' + World.surfaceY(P.x, P.z) + ' · Meeresspiegel ' + SEA + ' · Welt ' + WX + 'x' + WY + 'x' + WZ,
      'Tag ' + G.day + ', ' + clock(G.time) + ' Uhr (Zeit ' + toTicks(G.time) + ')',
      'Wetter: ' + (main.weather().target > 0.75 ? 'Gewitter' : main.weather().target > 0 ? 'Regen' : 'klar'),
      'Modus: ' + (G.mode === 'creative' ? 'Kreativ' : 'Überleben') + (P.fly ? ' · fliegt' : '') + (P.sprint ? ' · sprintet' : '') + (P.cling ? ' · klettert' : P.gliding ? ' · gleitet' : P.swim ? ' · schwimmt' : P.onGround ? ' · am Boden' : ' · in der Luft'),
      'Tempo: ' + fmt(spd, 2) + ' m/s · fällt ' + fmt(-Math.min(0, P.vy), 2) + ' m/s',
    ];
    const mem = performance.memory;
    const tg = P.target;
    const Rt = [
      'JavaScript: ' + (mem ? Math.round(mem.usedJSHeapSize / 1048576) + ' / ' + Math.round(mem.jsHeapSizeLimit / 1048576) + ' MB' : 'unbekannt'),
      'Geometrien ' + info.memory.geometries + ' · Texturen ' + info.memory.textures,
      '',
      'Anzeige: ' + innerWidth + 'x' + innerHeight + ' · Sichtfeld ' + Math.round(R.camera.fov),
      this.gpuName(),
      '',
      'Seed: ' + World.seed,
    ];
    if (tg && tg.kind === 'block') {
      const t = T[tg.id] || {};
      Rt.push('', 'Ziel-Block: ' + tg.x + ' ' + tg.y + ' ' + tg.z, (t.n || '?') + ' (#' + tg.id + ')', 'Härte ' + t.hard + ' · Stufe ' + (t.tier || 0) + (t.tier > BEAKS[P.beak].tier ? ' (zu hart)' : ''));
      const d = World.dmg.get(World.idx(tg.x, tg.y, tg.z)); if (d) Rt.push('Beschädigt ' + Math.round(100 * d / t.hard) + '%');
    } else if (tg && tg.kind === 'ent') Rt.push('', 'Ziel: ' + (tg.e.n || 'Boss'), 'Leben ' + Math.ceil(tg.e.hp) + ' / ' + tg.e.maxhp);
    const col = (arr, right) => {
      let y = 2;
      for (const l of arr) {
        if (l) {
          const w = textW(l) + 4, x = right ? VW - w - 2 : 2;
          ctx.fillStyle = 'rgba(16,12,10,0.72)'; ctx.fillRect(x, y, w, 10);
          text(l, right ? VW - 4 : 4, y + 1, '#ececec', 1, right ? 2 : 0, false);
        }
        y += 10;
      }
    };
    col(L, false); col(Rt, true);
    text('F3+G Chunkgrenzen · F3+B Hitboxen · F3+Q Hilfe', 4, VH - 10, 'rgba(236,236,236,0.7)', 1, 0, false);
  },
  drawHelp() {
    const L = ['Tastenkürzel', 'F1  Anzeige aus-/einblenden', 'F2  Bildschirmfoto', 'F3  Debug-Anzeige', 'F3+G  Chunkgrenzen', 'F3+B  Hitboxen', 'F3+Q  diese Hilfe', 'F5  Kameraperspektive', 'F11  Vollbild', 'T / Enter  Chat · /  Befehl', 'Strg oder 2x W  Sprinten', '2x Leertaste  Fliegen (Kreativ)'];
    const w = 170, h = L.length * 10 + 8, x = VW - w - 4, y = VH - h - 40;
    ctx.fillStyle = 'rgba(16,12,10,0.8)'; ctx.fillRect(x, y, w, h);
    L.forEach((l, i) => text(l, x + 6, y + 5 + i * 10, i ? '#ececec' : '#ffd76a', 1, 0, false));
  },
};

// ---------------------------------------------------------
//  F2 – Bildschirmfoto (3D-Bild + Oberfläche)
// ---------------------------------------------------------
export function takeScreenshot(withUI) {
  const gl = R.renderer.domElement;
  const c = document.createElement('canvas'); c.width = gl.width; c.height = gl.height;
  const g = c.getContext('2d');
  g.drawImage(gl, 0, 0);
  if (withUI) { g.imageSmoothingEnabled = false; g.drawImage(cv, 0, 0, c.width, c.height); }
  const url = c.toDataURL('image/png');
  const d = new Date(), p = n => String(n).padStart(2, '0');
  const name = 'Peckventure_' + d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + '_' + p(d.getHours()) + '.' + p(d.getMinutes()) + '.' + p(d.getSeconds()) + '.png';
  if (window.peckDesktop && window.peckDesktop.saveShot) {
    window.peckDesktop.saveShot(name, url).then(r => toast(r && r.ok ? 'Bildschirmfoto gespeichert: ' + name : 'Bildschirmfoto fehlgeschlagen', r && r.ok ? '#9ee07a' : '#ff6a5a'));
  } else {
    const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    toast('Bildschirmfoto: ' + name, '#9ee07a');
  }
}

// ---------------------------------------------------------
//  Chat-Befehle
// ---------------------------------------------------------
const MODES = { survival: 'survival', s: 'survival', '0': 'survival', 'überleben': 'survival', ueberleben: 'survival', creative: 'creative', c: 'creative', '1': 'creative', kreativ: 'creative' };
function findItem(q) {
  q = q.toLowerCase();
  const ids = Object.keys(IT);
  return ids.find(k => k.toLowerCase() === q) || ids.find(k => IT[k].n.toLowerCase() === q.replace(/_/g, ' '))
    || ids.find(k => k.toLowerCase().startsWith(q)) || ids.find(k => IT[k].n.toLowerCase().startsWith(q.replace(/_/g, ' ')))
    || ids.find(k => IT[k].n.toLowerCase().includes(q.replace(/_/g, ' ')));
}
function coord(s, cur) {
  if (s == null) return NaN;
  if (s.startsWith('~')) return cur + (s.length > 1 ? parseFloat(s.slice(1)) : 0);
  return parseFloat(s);
}

export const Commands = {
  history: [], hi: -1,
  // ctx: { P, main, weather, killPlayer, respawn }
  list: {
    help: { a: [], d: 'Alle Befehle anzeigen' },
    gamemode: { a: ['survival|creative'], d: 'Spielmodus wechseln (auch /gm 0 oder 1)', cheat: true },
    tp: { a: ['x y z'], d: 'Teleportieren (~ = relativ), /tp spawn', cheat: true },
    time: { a: ['set day|noon|night|midnight|<zahl>', 'add <zahl>', 'query'], d: 'Tageszeit (0 = 6 Uhr, 6000 = Mittag)', cheat: true, host: true },
    weather: { a: ['clear|rain|thunder'], d: 'Wetter ändern', cheat: true, host: true },
    give: { a: ['<item> [anzahl]'], d: 'Gegenstand geben (Name oder ID)', cheat: true },
    items: { a: ['[suche]'], d: 'Gegenstands-IDs auflisten' },
    summon: { a: ['<wesen>'], d: 'Gegner oder Tiere erscheinen lassen', cheat: true, host: true },
    kill: { a: [], d: 'Dich selbst besiegen' },
    heal: { a: [], d: 'Leben, Ausdauer und Sättigung auffüllen', cheat: true },
    clear: { a: [], d: 'Rucksack leeren', cheat: true },
    spawnpoint: { a: [], d: 'Aufwachpunkt hierher setzen' },
    seed: { a: [], d: 'Weltsamen anzeigen' },
    pos: { a: [], d: 'Eigene Position anzeigen' },
  },
  say(msg, col) { MP.say(null, msg, col || '#c9d4ff'); },
  run(line, c) {
    const P = c.P;
    this.history.push(line); if (this.history.length > 30) this.history.shift(); this.hi = -1;
    const parts = line.slice(1).trim().split(/\s+/);
    let cmd = (parts.shift() || '').toLowerCase();
    if (cmd === 'gm') cmd = 'gamemode';
    if (cmd === 'teleport') cmd = 'tp';
    if (cmd === '?') cmd = 'help';
    const def = this.list[cmd];
    MP.say(null, line, '#8a8a8a');
    if (!def) { this.say('Unbekannter Befehl: /' + cmd + ' - /help zeigt alle Befehle', '#ff8a7a'); return; }
    if (def.cheat && MP.on && !MP.isHost) { this.say('Diesen Befehl kann nur der Gastgeber der Welt benutzen.', '#ff8a7a'); return; }
    if (def.host && MP.dedicated) { this.say('Zeit, Wetter und Gegner steuert der Server.', '#ff8a7a'); return; }
    if (def.cheat) G.cheats = true;
    const W = c.weather();
    switch (cmd) {
      case 'help':
        for (const k in this.list) this.say('/' + k + (this.list[k].a.length ? ' ' + this.list[k].a[0] : '') + ' - ' + this.list[k].d, '#e0e0e0');
        break;
      case 'gamemode': {
        const m = MODES[(parts[0] || '').toLowerCase()];
        if (!m) { this.say('Benutzung: /gamemode survival oder /gamemode creative', '#ff8a7a'); break; }
        setMode(P, m); this.say('Spielmodus: ' + (m === 'creative' ? 'Kreativ' : 'Überleben'), '#9ee07a');
        break;
      }
      case 'tp': {
        if ((parts[0] || '').toLowerCase() === 'spawn') { [P.x, P.y, P.z] = [P.spawn[0] + 0.5, P.spawn[1] + 0.05, P.spawn[2] + 0.5]; P.vx = P.vy = P.vz = 0; this.say('Zum Aufwachpunkt teleportiert.', '#9ee07a'); break; }
        const x = coord(parts[0], P.x), y = coord(parts[1], P.y), z = coord(parts[2], P.z);
        if ([x, y, z].some(isNaN)) { this.say('Benutzung: /tp x y z (z. B. /tp ~ ~10 ~)', '#ff8a7a'); break; }
        P.x = clamp(x, 0.5, WX - 0.5); P.y = clamp(y, 1, WY + 40); P.z = clamp(z, 0.5, WZ - 0.5); P.vx = P.vy = P.vz = 0; P.cling = null;
        this.say('Teleportiert nach ' + fmt(P.x, 1) + ' ' + fmt(P.y, 1) + ' ' + fmt(P.z, 1), '#9ee07a');
        break;
      }
      case 'time': {
        const sub = (parts[0] || 'query').toLowerCase(), v = (parts[1] || '').toLowerCase();
        const named = { day: 1000, tag: 1000, morning: 0, morgen: 0, noon: 6000, mittag: 6000, night: 13000, nacht: 13000, midnight: 18000, mitternacht: 18000, evening: 12000, abend: 12000 };
        if (sub === 'query') { this.say('Tag ' + G.day + ', ' + clock(G.time) + ' Uhr (Zeit ' + toTicks(G.time) + ')', '#e0e0e0'); break; }
        let k = named[v] != null ? named[v] : parseFloat(v);
        if (isNaN(k)) { this.say('Benutzung: /time set day|night|<zahl> oder /time add <zahl>', '#ff8a7a'); break; }
        if (sub === 'add') { const tot = G.time + k / 24000; G.day += Math.floor(tot); G.time = ((tot % 1) + 1) % 1; }
        else if (sub === 'set') G.time = fromTicks(k);
        else { this.say('Benutzung: /time set|add|query', '#ff8a7a'); break; }
        if (MP.on && MP.isHost && MP.handlers.timeMsg) MP.send(MP.handlers.timeMsg());
        this.say('Zeit: ' + clock(G.time) + ' Uhr', '#9ee07a');
        break;
      }
      case 'weather': {
        const v = (parts[0] || '').toLowerCase();
        const val = { clear: 0, klar: 0, sonne: 0, rain: 0.6, regen: 0.6, thunder: 1, gewitter: 1 }[v];
        if (val == null) { this.say('Benutzung: /weather clear|rain|thunder', '#ff8a7a'); break; }
        W.target = val; W.t = 60 * 60 * 5; if (val === 0) W.rain = Math.min(W.rain, 0.3);
        if (MP.on && MP.isHost && MP.handlers.timeMsg) MP.send(MP.handlers.timeMsg());
        this.say('Wetter: ' + (val === 0 ? 'klar' : val < 1 ? 'Regen' : 'Gewitter'), '#9ee07a');
        break;
      }
      case 'give': {
        if (!parts[0]) { this.say('Benutzung: /give <item> [anzahl] - /items zeigt die IDs', '#ff8a7a'); break; }
        const id = findItem(parts[0]);
        if (!id) { this.say('Unbekannter Gegenstand: ' + parts[0], '#ff8a7a'); break; }
        const n = clamp(parseInt(parts[1] || '1', 10) || 1, 1, 999);
        const left = addItem(P.inv, id, n);
        this.say((n - left) + 'x ' + IT[id].n + ' erhalten' + (left ? ' (Rucksack voll)' : ''), '#9ee07a');
        break;
      }
      case 'items': {
        const q = (parts[0] || '').toLowerCase();
        const ids = Object.keys(IT).filter(k => !q || k.toLowerCase().includes(q) || IT[k].n.toLowerCase().includes(q));
        for (let i = 0; i < ids.length; i += 6) this.say(ids.slice(i, i + 6).join(', '), '#e0e0e0');
        if (!ids.length) this.say('Nichts gefunden.', '#ff8a7a');
        break;
      }
      case 'summon': {
        const q = (parts[0] || '').toLowerCase();
        const type = Object.keys(ETYPES).find(k => k === q || ETYPES[k].n.toLowerCase().startsWith(q));
        if (!q || !type) { this.say('Wesen: ' + Object.keys(ETYPES).join(', '), '#ff8a7a'); break; }
        const d = 2.5, x = P.x - Math.sin(cam.yaw) * d, z = P.z - Math.cos(cam.yaw) * d;
        spawnEnemy(type, x, P.y + 0.5, z);
        this.say(ETYPES[type].n + ' erscheint.', '#9ee07a');
        break;
      }
      case 'kill': if (!P.dead) { P.lastCause = { kind: 'cmd' }; P.hp = 0; c.killPlayer(P); } break;
      case 'heal': P.hp = P.maxhp; P.sta = 999; P.food = 20; this.say('Geheilt.', '#9ee07a'); break;
      case 'clear': P.inv.fill(null); this.say('Rucksack geleert.', '#9ee07a'); break;
      case 'spawnpoint': P.spawn = [Math.floor(P.x), Math.floor(P.y), Math.floor(P.z)]; this.say('Aufwachpunkt gesetzt: ' + P.spawn.join(' '), '#9ee07a'); break;
      case 'seed': this.say('Seed: ' + World.seed, '#e0e0e0'); break;
      case 'pos': this.say('Position: ' + fmt(P.x, 1) + ' ' + fmt(P.y, 1) + ' ' + fmt(P.z, 1) + ' · ' + facing(), '#e0e0e0'); break;
    }
  },
  // Pfeiltasten im Chat: letzte Eingaben
  recall(dir) {
    if (!this.history.length) return null;
    this.hi = this.hi < 0 ? (dir < 0 ? this.history.length - 1 : -1) : this.hi + dir;
    if (this.hi < 0 || this.hi >= this.history.length) { this.hi = -1; return ''; }
    return this.history[this.hi];
  },
};

export function setMode(P, m) {
  G.mode = m;
  if (m !== 'creative') P.fly = false;
  else { P.hp = P.maxhp; }
}

// Alle Gegenstände für das Kreativ-Inventar (sortiert: Blöcke zuerst)
let _all = null;
export function allItems() {
  if (!_all) _all = Object.keys(IT).sort((a, b) => ((IT[a].tile != null ? 0 : 1) - (IT[b].tile != null ? 0 : 1)));
  return _all;
}
void WZ;
