// ============================================================
//  PECKVENTURE 3D – Shader-Pakete
//  Jedes Paket stellt Bildlook (Farbe, Kontrast, Effekte), Leuchten, Nebel,
//  Schatten und Wind in Blättern und Wasser ein.
// ============================================================
import { R } from './render.js';

// Grundwerte des Bildlooks
const L0 = { sat: 1, con: 1, bri: 1, gamma: 1, tint: [1, 1, 1], lift: [0, 0, 0], poster: 0, grain: 0, chroma: 0, pixel: 0, edge: 0, scan: 0, sepia: 0, sharp: 0, letter: 0, mode: 0, waveUV: 0, fade: 0, vig: 0, split: 0 };

// look: Bildlook · bloom: [Stärke, Radius, Schwelle] (Stärke 0 = aus) · fog: Sichtweite des Nebels (1 = normal)
// shadows: Schatten erzwingen · wave: Wind in Blättern/Wasser · exp: Belichtung · cost: grobe Last (1 leicht … 3 schwer)
export const SHADER_PACKS = [
  { id: 'standard', n: 'Standard', d: 'Der normale Peckventure-Look', cost: 1 },
  { id: 'aus', n: 'Schlicht', d: 'Ohne Leuchten und Wind - am schnellsten', bloom: [0, 0, 1], wave: 0, cost: 0 },
  { id: 'ultra', n: 'Ultra', d: 'Schatten, Leuchten und Schärfe - braucht eine gute Grafikkarte', shadows: true, bloom: [0.5, 0.5, 0.95], look: { sharp: 0.35, sat: 1.12, con: 1.06, vig: 0.25 }, cost: 3 },
  { id: 'lebendig', n: 'Lebendig', d: 'Kräftige Farben, klares Bild', look: { sat: 1.35, con: 1.1, sharp: 0.2 }, cost: 1 },
  { id: 'kino', n: 'Kino', d: 'Breitbild-Balken, Farblook wie im Film', look: { letter: 0.1, vig: 0.5, con: 1.12, split: 1, sat: 0.95 }, bloom: [0.45, 0.6, 0.95], cost: 1 },
  { id: 'gold', n: 'Goldene Stunde', d: 'Warmes Abendlicht, weiches Leuchten', look: { tint: [1.12, 1.0, 0.82], sat: 1.1, lift: [0.03, 0.015, 0] }, bloom: [0.75, 0.7, 0.85], exp: 1.08, cost: 1 },
  { id: 'mond', n: 'Mondlicht', d: 'Kühles Blau, gedämpfte Farben', look: { tint: [0.82, 0.92, 1.18], sat: 0.6, bri: 0.85, vig: 0.4 }, exp: 0.85, cost: 1 },
  { id: 'sw', n: 'Schwarz-Weiß', d: 'Klassisch ohne Farbe', look: { sat: 0, con: 1.12 }, cost: 1 },
  { id: 'noir', n: 'Film noir', d: 'Harte Schatten, Korn, Vignette', look: { sat: 0, con: 1.35, grain: 0.6, vig: 0.6, bri: 1.2 }, cost: 1 },
  { id: 'sepia', n: 'Sepia-Foto', d: 'Wie ein vergilbtes Foto', look: { sepia: 1, con: 1.05, vig: 0.45, fade: 0.25 }, cost: 1 },
  { id: 'altfilm', n: 'Alter Film', d: 'Verblasst, körnig, flackernd', look: { sepia: 0.55, fade: 0.45, grain: 0.9, vig: 0.6, con: 0.95 }, cost: 1 },
  { id: 'vhs', n: 'Videokassette', d: 'Farbsäume, Zeilen, Rauschen', look: { chroma: 1.3, scan: 0.6, grain: 0.5, sat: 1.2, sharp: -0.3 }, cost: 1 },
  { id: 'pixel', n: 'Retro-Pixel', d: 'Grobe Bildpunkte, wenige Farben', look: { pixel: 4, poster: 7, sat: 1.15 }, bloom: [0, 0, 1], cost: 1 },
  { id: 'comic', n: 'Comic', d: 'Schwarze Konturen, flache Farben', look: { edge: 0.8, poster: 8, sat: 1.3, bri: 1.08 }, cost: 2 },
  { id: 'traum', n: 'Traumwelt', d: 'Weiches Glühen, helle Pastelltöne', look: { lift: [0.06, 0.05, 0.08], sat: 0.85, con: 0.9 }, bloom: [1.1, 0.9, 0.6], exp: 1.05, cost: 2 },
  { id: 'neon', n: 'Neonnacht', d: 'Grelle Farben, starkes Leuchten', look: { sat: 1.6, con: 1.2, tint: [1.02, 0.95, 1.1] }, bloom: [1.4, 0.55, 0.55], cost: 2 },
  { id: 'nebel', n: 'Nebelwald', d: 'Dichter Nebel, stille Grüntöne', look: { tint: [0.92, 1.03, 0.95], sat: 0.75, lift: [0.03, 0.04, 0.035] }, fog: 0.42, cost: 0 },
  { id: 'kontrast', n: 'Hochkontrast', d: 'Tiefe Schatten, helle Lichter', look: { con: 1.4, sat: 1.15, sharp: 0.3 }, cost: 1 },
  { id: 'pastell', n: 'Pastell', d: 'Sanft, hell und freundlich', look: { sat: 0.6, con: 0.82, lift: [0.1, 0.09, 0.1] }, cost: 1 },
  { id: 'gemaelde', n: 'Ölgemälde', d: 'Satte Farbflächen mit Pinselkanten', look: { poster: 9, sharp: 0.6, sat: 1.25, edge: 0.3 }, cost: 2 },
  { id: 'waerme', n: 'Wärmebild', d: 'Sicht wie eine Wärmekamera', look: { mode: 1, sharp: 0.2 }, bloom: [0, 0, 1], cost: 1 },
  { id: 'nachtsicht', n: 'Nachtsichtgerät', d: 'Grün, verrauscht, hell', look: { mode: 2, grain: 0.8, vig: 0.85, scan: 0.25, bri: 1.6 }, bloom: [0, 0, 1], cost: 1 },
  { id: 'tiefsee', n: 'Tiefsee', d: 'Alles flimmert wie unter Wasser', look: { mode: 3, waveUV: 1.2, vig: 0.5 }, fog: 0.6, wave: 2, cost: 1 },
  { id: 'sturm', n: 'Sturm', d: 'Starker Wind, düsteres Licht', look: { sat: 0.7, bri: 0.82, con: 1.15, tint: [0.92, 0.96, 1.05] }, wave: 3, fog: 0.75, exp: 0.9, cost: 1 },
  { id: 'klar', n: 'Gestochen scharf', d: 'Schärfer, ohne Vignette und Nebel', look: { sharp: 0.7, con: 1.04 }, fog: 1.6, cost: 1 },
];

export const ShaderPacks = {
  cur: 'standard',
  get(id) { return SHADER_PACKS.find(p => p.id === id) || SHADER_PACKS[0]; },
  apply(id) {
    const p = this.get(id);
    this.cur = p.id;
    const L = Object.assign({}, L0, p.look || {}), u = R.look.uniforms;
    for (const k in L0) {
      const name = 'u' + (k === 'waveUV' ? 'WaveUV' : k[0].toUpperCase() + k.slice(1));
      if (!u[name]) continue;
      if (Array.isArray(L[k])) u[name].value.set(L[k][0], L[k][1], L[k][2]); else u[name].value = L[k];
    }
    R.look.enabled = !!p.look;
    R.pack = { fog: p.fog || 1, shadows: !!p.shadows, exposure: p.exp || 1, bloom: p.bloom || null };
    R.uniforms.uWave.value = p.wave != null ? p.wave : 1;
    R.applyOpts();
  },
};
