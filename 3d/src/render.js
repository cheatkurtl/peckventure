// ============================================================
//  PECKVENTURE 3D – Renderer, Shader, Himmel, Chunk-Verwaltung
// ============================================================
/* global opts */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

// Vignette + leichte Farbabstimmung (vor dem Tonemapping, im linearen Raum)
const GradeShader = {
  uniforms: { tDiffuse: { value: null }, uVig: { value: 0.32 }, uWarm: { value: 0.0 }, uHurt: { value: 0.0 } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uVig; uniform float uWarm; uniform float uHurt; varying vec2 vUv;
  void main() {
    vec4 c = texture2D(tDiffuse, vUv);
    vec2 d = vUv - 0.5; float v = 1.0 - dot(d, d) * 2.2;
    c.rgb *= mix(1.0, clamp(v, 0.0, 1.0), uVig);
    float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
    c.rgb = mix(vec3(l), c.rgb, 1.08);                       // etwas kräftigere Farben
    c.rgb *= vec3(1.0 + uWarm * 0.06, 1.0, 1.0 - uWarm * 0.06); // warmes Abendlicht
    c.rgb = mix(c.rgb, c.rgb * vec3(1.4, 0.45, 0.4), uHurt * (1.0 - v) * 1.4);
    gl_FragColor = c;
  }`,
};
// Lichtstrahlen: helle Himmelsstellen werden zur Sonne hin verwischt, Bäume und Berge verdecken sie
const RayShader = {
  uniforms: { tDiffuse: { value: null }, uSun: { value: new THREE.Vector2(0.5, 0.5) }, uStr: { value: 0 }, uCol: { value: new THREE.Vector3(1, 0.9, 0.7) }, uAsp: { value: 1.33 } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uSun; uniform float uStr; uniform vec3 uCol; uniform float uAsp; varying vec2 vUv;
  float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    vec4 c = texture2D(tDiffuse, vUv);
    if (uStr > 0.001) {
      vec2 st = (uSun - vUv) * (0.85 / 28.0);
      vec2 uv = vUv + st * h(gl_FragCoord.xy);
      float acc = 0.0, w = 1.0;
      for (int i = 0; i < 28; i++) {
        uv += st;
        vec3 s = texture2D(tDiffuse, clamp(uv, 0.001, 0.999)).rgb;
        float near = 1.0 - smoothstep(0.02, 0.3, length((uv - uSun) * vec2(uAsp, 1.0)));
        acc += smoothstep(0.7, 1.3, dot(s, vec3(0.3, 0.55, 0.15))) * near * w;
        w *= 0.955;
      }
      float fall = 1.0 - smoothstep(0.0, 0.9, length((uSun - vUv) * vec2(1.6, 1.0)));
      c.rgb += uCol * acc / 28.0 * uStr * (0.5 + fall * 1.5);
    }
    gl_FragColor = c;
  }`,
};
// Letzter Schritt in voller Bildschirmauflösung: rechnet das Bild hoch und schärft es je nach
// örtlichem Kontrast nach (Kanten ohne Säume), damit Texturen auch bei kleiner Auflösung klar bleiben
const SharpShader = {
  uniforms: { tDiffuse: { value: null }, uPx: { value: new THREE.Vector2(1, 1) }, uAmt: { value: 0.5 } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uPx; uniform float uAmt; varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv).rgb, a = texture2D(tDiffuse, vUv - vec2(0.0, uPx.y)).rgb, b = texture2D(tDiffuse, vUv + vec2(0.0, uPx.y)).rgb, d = texture2D(tDiffuse, vUv - vec2(uPx.x, 0.0)).rgb, e = texture2D(tDiffuse, vUv + vec2(uPx.x, 0.0)).rgb;
    vec3 mn = min(c, min(min(a, b), min(d, e))), mx = max(c, max(max(a, b), max(d, e)));
    vec3 w = sqrt(clamp(min(mn, 1.0 - mx) / max(mx, 1e-3), 0.0, 1.0)) * mix(-0.06, -0.19, uAmt);
    gl_FragColor = vec4(clamp((c + (a + b + d + e) * w) / (1.0 + 4.0 * w), 0.0, 1.0), 1.0);
  }`,
};
// Shader-Pakete: Bildlook nach der Farbumwandlung (Werte 0..1)
const LookShader = {
  uniforms: {
    tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 },
    uSat: { value: 1 }, uCon: { value: 1 }, uBri: { value: 1 }, uGamma: { value: 1 }, uTint: { value: new THREE.Vector3(1, 1, 1) }, uLift: { value: new THREE.Vector3(0, 0, 0) },
    uPoster: { value: 0 }, uGrain: { value: 0 }, uChroma: { value: 0 }, uPixel: { value: 0 }, uEdge: { value: 0 }, uScan: { value: 0 }, uSepia: { value: 0 },
    uSharp: { value: 0 }, uLetter: { value: 0 }, uMode: { value: 0 }, uWaveUV: { value: 0 }, uFade: { value: 0 }, uVig: { value: 0 }, uSplit: { value: 0 },
  },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTime;
  uniform float uSat, uCon, uBri, uGamma, uPoster, uGrain, uChroma, uPixel, uEdge, uScan, uSepia, uSharp, uLetter, uMode, uWaveUV, uFade, uVig, uSplit;
  uniform vec3 uTint, uLift; varying vec2 vUv;
  const vec3 LW = vec3(0.299, 0.587, 0.114);
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  vec3 samp(vec2 uv) { return texture2D(tDiffuse, uv).rgb; }
  void main() {
    vec2 uv = vUv;
    if (uWaveUV > 0.0) uv += vec2(sin(uv.y * 28.0 + uTime * 2.0), cos(uv.x * 22.0 + uTime * 1.7)) * 0.0025 * uWaveUV;
    if (uPixel > 1.0) { vec2 px = uPixel / uRes; uv = (floor(uv / px) + 0.5) * px; }
    vec3 c;
    if (uChroma > 0.0) { vec2 o = (uv - 0.5) * uChroma * 0.012; c = vec3(samp(uv + o).r, samp(uv).g, samp(uv - o).b); } else c = samp(uv);
    vec2 tx = 1.0 / uRes;
    if (uSharp > 0.0) { vec3 b = (samp(uv + vec2(tx.x, 0.0)) + samp(uv - vec2(tx.x, 0.0)) + samp(uv + vec2(0.0, tx.y)) + samp(uv - vec2(0.0, tx.y))) * 0.25; c += (c - b) * uSharp; }
    if (uEdge > 0.0) {
      float l0 = dot(c, LW), lx = dot(samp(uv + vec2(tx.x, 0.0)), LW), ly = dot(samp(uv + vec2(0.0, tx.y)), LW);
      c *= 1.0 - smoothstep(0.1, 0.28, abs(l0 - lx) + abs(l0 - ly)) * uEdge;
    }
    c *= uBri;
    c = (c - 0.5) * uCon + 0.5;
    float L = dot(c, LW);
    c = mix(vec3(L), c, uSat);
    if (uSplit > 0.0) c += mix(vec3(-0.04, 0.0, 0.06), vec3(0.06, 0.02, -0.05), smoothstep(0.2, 0.8, L)) * uSplit;
    c *= uTint;
    c += uLift * (1.0 - c);
    c = pow(max(c, 0.0), vec3(1.0 / uGamma));
    if (uSepia > 0.0) { vec3 sp = vec3(dot(c, vec3(0.393, 0.769, 0.189)), dot(c, vec3(0.349, 0.686, 0.168)), dot(c, vec3(0.272, 0.534, 0.131))); c = mix(c, sp, uSepia); }
    L = dot(c, LW);
    if (uMode > 0.5 && uMode < 1.5) { float t = clamp(L * 1.25, 0.0, 1.0); c = mix(mix(vec3(0.05, 0.0, 0.28), vec3(0.85, 0.1, 0.35), smoothstep(0.0, 0.45, t)), vec3(1.0, 0.92, 0.25), smoothstep(0.45, 1.0, t)); }
    else if (uMode > 1.5 && uMode < 2.5) { c = vec3(0.15, 1.0, 0.3) * (L * 1.7 + 0.04); }
    else if (uMode > 2.5) { c = vec3(L * 0.25, L * 0.55, L * 1.1) + vec3(0.0, 0.05, 0.12); }
    if (uPoster > 1.0) c = floor(c * uPoster + 0.5) / uPoster;
    if (uFade > 0.0) c = mix(c, vec3(0.32, 0.3, 0.27) + c * 0.62, uFade);
    vec2 d = vUv - 0.5;
    if (uVig > 0.0) c *= mix(1.0, clamp(1.0 - dot(d, d) * 2.4, 0.0, 1.0), uVig);
    if (uScan > 0.0) c *= 1.0 - uScan * 0.35 * (0.5 + 0.5 * sin(vUv.y * uRes.y * 1.5708));
    if (uGrain > 0.0) c += (hash(vUv * uRes + fract(uTime * 7.31) * 113.0) - 0.5) * uGrain * 0.22;
    if (uLetter > 0.0 && abs(vUv.y - 0.5) > 0.5 - uLetter) c = vec3(0.0);
    gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
  }`,
};
import { World, WY, CS, NCY } from './world.js';
import { buildSection, MeshOpt } from './mesher.js';
import { SunInfo } from './models.js';
import { buildAtlasData, TSZ, TEX_NAMES } from './textures.js';
import { buildHD } from './hdtex.js';
import { Photos } from './photopack.js';

export { THREE };

const TERRAIN_VS = /* glsl */`
in vec4 aL;
in vec2 aS;
uniform float uTime;
uniform float uWave;
uniform float uMap[NTEX];
flat out float vMap;
out vec2 vUv;
flat out float vLayer;
out float vSky; out float vBlk; out float vAO; out float vShade;
flat out float vFlags;
out float vDist;
out vec3 vWPos;
void main() {
  vec3 p = position * (1.0 / 64.0);
  vec3 p0 = p;
  vec3 w = (modelMatrix * vec4(p0, 1.0)).xyz; // Weltposition (Mesh liegt relativ zum Abschnitt)
  float fl = aS.y;
  float wind = mod(fl, 2.0);
  float leaf = step(3.5, mod(fl, 8.0));
  #ifdef WATER
    p.y += (sin(uTime * 1.6 + w.x * 0.9 + w.z * 0.6) * 0.04 + sin(uTime * 2.3 - w.z * 1.3) * 0.025) * step(0.5, fract(p0.y)) * uWave;
  #endif
  if (wind > 0.5) {
    float s = sin(uTime * 2.1 + w.x * 0.8 + w.z * 0.55) + sin(uTime * 3.3 + w.z * 1.1) * 0.4;
    p.x += s * 0.07 * uv.y * uWave; p.z += s * 0.05 * uv.y * uWave;
  }
  if (leaf > 0.5) {
    p.x += sin(uTime * 1.3 + w.y * 0.7 + w.z * 0.4) * 0.035 * uWave;
    p.z += cos(uTime * 1.1 + w.x * 0.6) * 0.03 * uWave;
  }
  vMap = uMap[int(aL.x + 0.5)];
  vUv = uv; vLayer = aL.x; vSky = aL.y * (1.0 / 255.0); vBlk = aL.z * (1.0 / 255.0); vAO = aL.w * (1.0 / 255.0); vShade = aS.x * (1.0 / 255.0); vFlags = fl;
  // kurze Halme: in der Ferne in den Boden schrumpfen
  if (fl > 15.5) { float gd = length((modelViewMatrix * vec4(p0, 1.0)).xyz); p.y -= uv.y * 0.5 * smoothstep(22.0, 34.0, gd); if (gd > 36.0) p = vec3(0.0, -999.0, 0.0); }
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vDist = length(mv.xyz);
  vWPos = (modelMatrix * vec4(p, 1.0)).xyz;
  gl_Position = projectionMatrix * mv;
}`;

const DEPTH_VS = /* glsl */`
in vec4 aL;
in vec2 aS;
out vec2 vUv; out float vLayer;
// Blattbüschel und kurze Halme werfen keinen eigenen Schatten (spart viel)
void main() { vUv = uv; vLayer = aL.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position * (1.0 / 64.0), 1.0); if (aS.y > 7.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`;
const DEPTH_FS = /* glsl */`
precision highp sampler2DArray;
uniform sampler2DArray uTex;
in vec2 vUv; in float vLayer;
layout(location = 0) out vec4 fragColor;
void main() { if (texture(uTex, vec3(vUv, vLayer)).a < 0.5) discard; fragColor = vec4(1.0); }`;

const TERRAIN_FS = /* glsl */`
precision highp sampler2DArray;
uniform sampler2DArray uTex;
uniform vec3 uSkyCol; uniform vec3 uAmb; uniform vec3 uTorch; uniform vec3 uFogCol;
uniform float uFogFar; uniform float uTime; uniform float uUnder; uniform float uFlash; uniform float uDbg;
layout(location = 0) out vec4 fragColor;
uniform sampler2D uShadowMap; uniform mat4 uShadowM; uniform float uShadowOn; uniform vec3 uSunDirW;
#ifdef HD
uniform sampler2DArray uNrm; uniform vec3 uLDir; uniform vec3 uLCol; uniform vec3 uZen; uniform vec3 uHor; uniform float uDay;
vec3 skyRefl(vec3 d) {
  float y = clamp(d.y, 0.0, 1.0);
  vec3 c = mix(uHor, uZen, pow(y, 0.5));
  float sd = max(dot(d, uSunDirW), 0.0);
  return c + uLCol * (pow(sd, 400.0) * 6.0 + pow(sd, 12.0) * 0.25) * uDay;
}
#endif
in vec2 vUv;
flat in float vLayer;
in float vSky; in float vBlk; in float vAO; in float vShade;
flat in float vFlags;
flat in float vMap;
in float vDist;
in vec3 vWPos;
float h21(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
void main() {
  // Foto-Texturen laufen über Blockgrenzen hinweg (2 Blöcke je Kachel), sonst eine Kachel je Block
  vec3 Ng = normalize(cross(dFdx(vWPos), dFdy(vWPos)));
  if (dot(Ng, cameraPosition - vWPos) < 0.0) Ng = -Ng;
  vec2 tuv = clamp(vUv, HTX, 1.0 - HTX);
  if (vMap > 0.5) {
    vec3 an = abs(Ng);
    vec2 w = an.y > 0.5 ? vec2(vWPos.x, -vWPos.z) : an.x > 0.5 ? vec2(Ng.x > 0.0 ? -vWPos.z : vWPos.z, vWPos.y) : vec2(Ng.z > 0.0 ? vWPos.x : -vWPos.x, vWPos.y);
    tuv = vMap < 1.5 ? w * 0.5 : vec2(w.x * 0.5, tuv.y);
  }
  #ifdef DEEP
    // Echte Tiefe: Blickstrahl durch das Höhenbild der Oberfläche (steckt in der Deckung, 0.55 … 1)
    float hSun = 1.0;
    vec2 gx0 = dFdx(tuv), gy0 = dFdy(tuv);
    #define HGT(q) (textureGrad(uTex, vec3(q, vLayer), gx0, gy0).a * 2.2222 - 1.2222)
    if (vMap > 0.5 && vMap < 1.5 && vDist < 11.0) {
      vec3 a2 = abs(Ng), VV = normalize(cameraPosition - vWPos), sL = uLDir;
      vec3 Ux = a2.y > 0.5 ? vec3(1.0, 0.0, 0.0) : a2.x > 0.5 ? vec3(0.0, 0.0, -sign(Ng.x)) : vec3(sign(Ng.z), 0.0, 0.0);
      vec3 Vx = a2.y > 0.5 ? vec3(0.0, 0.0, -1.0) : vec3(0.0, 1.0, 0.0);
      float fadeP = smoothstep(11.0, 6.0, vDist);
      vec3 vt = vec3(dot(VV, Ux), dot(VV, Vx), max(dot(VV, Ng), 0.22));
      vec2 dv = -vt.xy / vt.z * 0.045 * fadeP;
      float n = mix(10.0, 5.0, vt.z), st = 1.0 / n, d = 0.0, hh = HGT(tuv), pd = 0.0, ph = hh;
      vec2 q = tuv;
      for (int i = 0; i < 10; i++) { if (1.0 - d <= hh || d >= 1.0) break; pd = d; ph = hh; d += st; q = tuv + dv * d; hh = HGT(q); }
      float e0 = (1.0 - pd) - ph, e1 = hh - (1.0 - d);
      d = mix(pd, d, clamp(e0 / max(e0 + e1, 1e-4), 0.0, 1.0));
      tuv += dv * d;
      // kleine Erhebungen werfen Schatten in Richtung Sonne
      vec3 lt = vec3(dot(sL, Ux), dot(sL, Vx), dot(sL, Ng));
      if (lt.z > 0.05 && vSky > 0.5) {
        vec2 ld = lt.xy / max(lt.z, 0.25) * 0.045; float hb = 1.0 - d, o = 0.0;
        for (int i = 1; i <= 3; i++) { float s = float(i) * 0.22; o = max(o, HGT(tuv + ld * s) - hb - s * 0.9); }
        hSun = 1.0 - clamp(o * 3.2, 0.0, 0.75) * fadeP;
      }
    }
    vec4 t = textureGrad(uTex, vec3(tuv, vLayer), gx0, gy0);
  #else
  vec4 t = texture(uTex, vec3(tuv, vLayer));
  #endif
  #ifdef WATER
    vec2 wuv = vWPos.xz * 0.5 + vec2(uTime * 0.05, uTime * 0.03);
    vec4 t2 = texture(uTex, vec3(fract(wuv), vLayer));
    t.rgb = mix(t.rgb, t2.rgb, 0.5);
  #else
    #ifdef CUT
      // kleine Bildstufen verlieren Deckung: Laub und Gras in der Ferne ausgleichen
      if (vFlags > 7.5 && vFlags < 15.5 && t.a < 0.7 + 0.36 * max(smoothstep(0.5, 1.05, length(vUv - 0.5) * 2.0), smoothstep(3.2, 1.6, vDist))) discard;
      vec2 td = fwidth(vUv) * TXS;
      t.a *= 1.0 + 0.22 * max(0.0, log2(max(td.x, td.y)));
      if (t.a < 0.5) discard;
    #endif
    // feine Nahstruktur: dieselbe Oberfläche noch einmal kleiner darübergelegt
    if (vMap > 0.5 && vDist < 7.0) {
      vec3 dt = texture(uTex, vec3(tuv * 3.7 + 0.19, vLayer)).rgb;
      float dl = dot(dt, vec3(0.333)) / max(dot(textureLod(uTex, vec3(0.5, 0.5, vLayer), 7.0).rgb, vec3(0.333)), 0.01);
      if (vMap < 1.5) t.rgb *= mix(1.0, clamp(dl, 0.45, 1.7), 0.42 * smoothstep(7.0, 2.5, vDist));
    }
    if (vMap > 0.5 && vMap < 1.5 && vDist > 9.0) {
      // zweite, größere Lage gegen sichtbare Wiederholung in der Ferne
      vec3 far = texture(uTex, vec3(tuv.yx * 0.23 + 0.37, vLayer)).rgb;
      t.rgb = mix(t.rgb, sqrt(t.rgb * far + 1e-5), 0.75 * smoothstep(9.0, 34.0, vDist));
    }
  #endif
  vec3 albedo = t.rgb;
  #ifdef HD
    vec3 V = normalize(cameraPosition - vWPos);
    vec3 N = Ng; float spec = 0.0;
    #ifdef WATER
      // Wellen: zwei wandernde Rauschfelder als Normale
      vec2 wp = vWPos.xz;
      float e = 0.08;
      #define WH(q) (vnoise((q) * 1.3 + vec2(uTime * 0.35, uTime * 0.2)) * 0.6 + vnoise((q) * 3.1 - vec2(uTime * 0.5, -uTime * 0.27)) * 0.3 + vnoise((q) * 7.0 + vec2(uTime * 0.8, uTime * 0.6)) * 0.1)
      float h0 = WH(wp), hx = WH(wp + vec2(e, 0.0)), hz = WH(wp + vec2(0.0, e));
      if (Ng.y > 0.5) N = normalize(vec3(-(hx - h0) / e * 0.22, 1.0, -(hz - h0) / e * 0.22));
      spec = 1.0;
    #else
      vec3 dp1 = dFdx(vWPos), dp2 = dFdy(vWPos);
      #ifdef DEEP
      vec2 du1 = gx0, du2 = gy0;
      #else
      vec2 du1 = dFdx(tuv), du2 = dFdy(tuv);
      #endif
      // Feine Oberfläche nur in der Nähe, in der Ferne sieht man sie nicht
      if (vDist < 42.0) {
      vec3 p2 = cross(dp2, Ng), p1 = cross(Ng, dp1);
      vec3 T = p2 * du1.x + p1 * du2.x, Bt = p2 * du1.y + p1 * du2.y;
      float im = inversesqrt(max(max(dot(T, T), dot(Bt, Bt)), 1e-12));
      vec4 nm = textureGrad(uNrm, vec3(tuv, vLayer), du1, du2);
      vec3 tn = nm.xyz * 2.0 - 1.0;
      N = normalize(mix(T * im * tn.x + Bt * im * tn.y + Ng * tn.z, Ng, smoothstep(30.0, 42.0, vDist)));
      spec = nm.a;
      }
    #endif
  #endif
  #ifndef WATER
    // großflächige Farbvariation, damit sich Gras, Sand und Fels nicht sichtbar wiederholen
    vec2 mp = vWPos.xz * 0.045 + vec2(vWPos.y * 0.02);
    albedo *= 0.9 + 0.2 * vnoise(mp + vnoise(mp * 2.7) * 0.8);
    #ifdef HD
      // natürlichere, etwas gedämpfte Farben
      albedo = mix(vec3(dot(albedo, vec3(0.3, 0.55, 0.15))), albedo, 0.86);
    #endif
  #endif
  // Sonnenschatten aus der Schattenkarte (4 Proben, weiche Kanten)
  float sunVis = 1.0;
  if (uShadowOn > 0.01 && vSky > 0.3) {
    vec3 N = normalize(cross(dFdx(vWPos), dFdy(vWPos)));
    vec4 sh = uShadowM * vec4(vWPos + N * 0.06 + uSunDirW * 0.04, 1.0);
    vec3 sc = sh.xyz / sh.w;
    if (sc.x > 0.0 && sc.x < 1.0 && sc.y > 0.0 && sc.y < 1.0 && sc.z < 1.0) {
      float s = 0.0;
      #ifdef HD
      const vec2 PD[8] = vec2[8](vec2(-0.6, -0.3), vec2(0.4, -0.7), vec2(0.8, 0.2), vec2(-0.2, 0.8), vec2(-0.9, 0.5), vec2(0.1, 0.1), vec2(0.6, 0.85), vec2(-0.5, -0.95));
      float rot = h21(gl_FragCoord.xy) * 6.283;
      mat2 RM = mat2(cos(rot), sin(rot), -sin(rot), cos(rot));
      int taps = vDist < 18.0 ? 8 : 3;
      for (int i = 0; i < taps; i++) s += step(sc.z - 0.0004, textureLod(uShadowMap, sc.xy + RM * PD[i] * (1.6 / SMSZ), 0.0).r);
      s /= float(taps);
      #else
      for (int i = 0; i < 4; i++) {
        vec2 o = vec2(float(i % 2) - 0.5, float(i / 2) - 0.5) * (1.2 / 1024.0);
        s += step(sc.z - 0.0006, texture(uShadowMap, sc.xy + o).r);
      }
      s *= 0.25;
      #endif
      float ndl = dot(N, uSunDirW);
      float facing = mod(floor(vFlags / 1.0), 2.0) > 0.5 ? 1.0 : smoothstep(-0.05, 0.2, ndl);
      float edge = smoothstep(0.0, 0.08, min(min(sc.x, 1.0 - sc.x), min(sc.y, 1.0 - sc.y)));
      sunVis = mix(1.0, min(s, facing), edge);
    }
  }
  float blk = pow(vBlk, 2.1) * 1.15;
  #ifdef HD
    float sky = pow(vSky, 1.6);
    // ohne Schattenkarte: Sonne nur dort, wo freier Himmel ist
    float sunM = uShadowOn > 0.01 ? mix(smoothstep(0.7, 1.0, vSky), sunVis, uShadowOn) : smoothstep(0.75, 1.0, vSky);
    float foliage = step(0.5, mod(vFlags, 2.0)) + step(3.5, vFlags);
    float ndg = dot(Ng, uLDir);
    float ndl = max(dot(N, uLDir), 0.0) * smoothstep(-0.03, 0.15, ndg);
    if (foliage > 0.5) ndl = 0.2 + 0.62 * max(dot(N, uLDir), 0.0) + 0.2 * max(-ndg, 0.0);
    #if defined(DEEP) && !defined(WATER)
    sunM *= hSun;
    #endif
    vec3 sunL = uLCol * ndl * sunM;
    vec3 hemi = uSkyCol * sky * mix(vec3(0.5, 0.46, 0.38), vec3(0.74, 0.8, 0.9), 0.5 + 0.5 * N.y) * 0.92;
    float aoF = mix(1.0, vShade, 0.35) * vAO;
    vec3 light = (sunL + hemi + uAmb * (0.4 + 0.6 * sky)) * aoF + uTorch * blk * vAO + vec3(uFlash) * sky;
    vec3 col = albedo * light;
    // Glanzlicht der Sonne
    vec3 H = normalize(uLDir + V);
    float sp = pow(max(dot(N, H), 0.0), mix(24.0, 220.0, spec)) * spec * sunM * step(0.0, ndg);
    col += uLCol * sp * (0.4 + spec * 1.6);
  #else
  float sky = pow(vSky, 1.6) * (1.0 - uShadowOn * 0.5 * (1.0 - sunVis));
  vec3 light = uSkyCol * sky + uTorch * blk + uAmb * (0.35 + 0.65 * sky) + vec3(uFlash) * sky;
  light *= vAO * vShade;
  vec3 col = albedo * light;
  #endif
  float glow = mod(floor(vFlags / 2.0), 2.0);
  if (glow > 0.5) {
    float lum = max(albedo.r, max(albedo.g, albedo.b));
    // Laub und Pflanzen glimmen am Tag nur schwach und werden nachts hell
    float soft = step(0.5, mod(vFlags, 2.0)) + step(3.5, vFlags);
    float dayL = clamp(dot(uSkyCol, vec3(0.45)) * vSky, 0.0, 1.0);
    col += albedo * (soft > 0.5 ? mix(0.75, 0.05, dayL) : 2.2) * smoothstep(0.42, 0.95, lum);
  }
  float alpha = 1.0;
  #if defined(WATER) && defined(HD)
    float fres = 0.02 + 0.98 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
    vec3 refl = skyRefl(reflect(-V, N)) * (0.25 + 0.75 * sky);
    vec3 deep = vec3(0.02, 0.09, 0.12) * (light + 0.05);
    col = mix(albedo * light * 0.55 + deep, refl, clamp(fres * 1.4, 0.0, 1.0) * smoothstep(0.2, 0.9, vSky));
    col += uLCol * pow(max(dot(reflect(-uLDir, N), V), 0.0), 300.0) * 3.0 * sunM;
    alpha = clamp(0.72 + fres * 0.6, 0.0, 0.97);
  #elif defined(WATER)
    float fres = clamp(1.0 - abs(normalize(cameraPosition - vWPos).y), 0.0, 1.0);
    // Himmel spiegelt sich bei flachem Blickwinkel, Sonnenglitzern auf den Wellen
    col = mix(col, uFogCol * (0.35 + 0.5 * sky), pow(fres, 3.0) * 0.55 * sky);
    float spark = pow(max(0.0, sin(vWPos.x * 7.3 + uTime * 1.7 + sin(vWPos.z * 1.3)) * sin(vWPos.z * 6.1 - uTime * 1.3 + sin(vWPos.x * 1.7))), 60.0);
    col += uSkyCol * spark * 0.28 * sky * (1.0 - smoothstep(10.0, 40.0, vDist));
    alpha = 0.7 + pow(fres, 2.0) * 0.25;
  #endif
  float fd = vDist / uFogFar;
  float fog = clamp((fd - 0.5) / 0.5, 0.0, 1.0);
  fog = fog * fog * (3.0 - 2.0 * fog) + fd * 0.05;
  fog = clamp(fog, 0.0, 1.0);
  vec3 fogCol = uFogCol;
  #ifdef HD
    vec3 vd = normalize(vWPos - cameraPosition);
    fogCol += uLCol * pow(max(dot(vd, uLDir), 0.0), 6.0) * 0.35 * uDay;
    // Bodennebel in Tälern
    fog = clamp(fog + (1.0 - exp(-vDist * 0.004)) * smoothstep(46.0, 30.0, vWPos.y) * 0.18 * uDay, 0.0, 1.0);
  #endif
  if (uUnder > 0.5) { fog = clamp(vDist / 18.0, 0.0, 1.0); fogCol = vec3(0.05, 0.16, 0.3) * (0.3 + uSkyCol.g); }
  col = mix(col, fogCol, fog);
  fragColor = vec4(col, alpha);
  if (uDbg > 0.5) fragColor = vec4(vec3(sunVis), 1.0);
}`;

const SKY_VS = `
out vec3 vDir;
void main() { vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`;
const SKY_FS = `
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uNight; uniform float uTime; uniform float uWet;
float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), f.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), f.x), f.y); }
float cfbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += vn(p) * a; p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; } return v; }
layout(location = 0) out vec4 fragColor;
in vec3 vDir;
float h(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
void main() {
  vec3 d = normalize(vDir);
  float y = max(d.y, -0.2);
  vec3 col = mix(uHorizon, uZenith, pow(clamp(y, 0.0, 1.0), 0.55));
  if (d.y < 0.0) col = mix(uHorizon, uHorizon * 0.6, clamp(-d.y * 4.0, 0.0, 1.0));
  float sd = dot(d, uSunDir);
  col += uSunCol * pow(max(sd, 0.0), 8.0) * 0.35;
  col += uSunCol * smoothstep(0.9975, 0.999, sd) * 6.0;
  float md = dot(d, -uSunDir);
  col += vec3(0.85, 0.9, 1.0) * smoothstep(0.9988, 0.9993, md) * 1.6 * uNight;
  col += vec3(0.5, 0.6, 0.9) * pow(max(md, 0.0), 30.0) * 0.12 * uNight;
  if (uNight > 0.01 && d.y > 0.0) {
    vec3 g = floor(d * 220.0);
    float s = h(g);
    if (s > 0.9975) col += vec3(1.0, 0.96, 0.9) * uNight * uNight * uNight * (0.6 + 0.4 * sin(uTime * 2.0 + s * 300.0)) * clamp(d.y * 3.0, 0.0, 1.0) * 1.4;
  }
  #ifdef HD
  // Luftperspektive: Dunst über dem Horizont, Lichthof um die Sonne
  col += uSunCol * pow(max(sd, 0.0), 3.0) * 0.12 * (1.0 - uNight);
  if (d.y > 0.0) {
    vec2 cp = d.xz / (d.y + 0.1) * 1.4 + vec2(uTime * 0.01, uTime * 0.004);
    float n = cfbm(cp);
    float cov = mix(0.55, 0.32, uWet);
    float dens = smoothstep(cov, cov + 0.3, n) * smoothstep(0.0, 0.22, d.y);
    float n2 = cfbm(cp + uSunDir.xz * 0.08);
    float lit = clamp(0.75 + (n - n2) * 5.0, 0.25, 1.25);
    vec3 shadowC = mix(uHorizon, uZenith, 0.35) * 0.75;
    vec3 litC = mix(uSunCol * 0.9 + vec3(0.25), vec3(0.07, 0.085, 0.13), uNight);
    vec3 cc = mix(shadowC, litC, lit * (1.0 - uWet * 0.6));
    cc += uSunCol * pow(max(sd, 0.0), 8.0) * 0.8 * (1.0 - dens) * (1.0 - uNight);
    col = mix(col, cc, dens * 0.95);
  }
  #endif
  fragColor = vec4(col, 1.0);
}`;

export const R = {
  renderer: null, scene: null, camera: null, composer: null, bloom: null,
  matOp: null, matCut: null, matWat: null, sky: null, clouds: null,
  sections: new Map(), spiral: [], rd: 112, uniforms: null,
  hemi: null, sun: null, buildBudget: 3,

  init(canvas) {
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(window.devicePixelRatio, 1) * (opts.res3 || 1));
    r.setSize(innerWidth, innerHeight, false);
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0;
    r.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(opts.fov3 || 72, innerWidth / innerHeight, 0.05, 900);
    this.hd = this.hdLevel();
    this.uniforms = {
      uMap: { value: new Float32Array(TEX_NAMES.length) }, uTex: { value: null }, uNrm: { value: null },
      uLDir: { value: new THREE.Vector3(0, 1, 0) }, uLCol: { value: new THREE.Color(1, 1, 1) }, uZen: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uDay: { value: 1 }, uTime: { value: 0 }, uSkyCol: { value: new THREE.Color(1, 1, 1) }, uAmb: { value: new THREE.Color(0.1, 0.1, 0.12) },
      uTorch: { value: new THREE.Color(1.3, 0.82, 0.45) }, uFogCol: { value: new THREE.Color(0.6, 0.75, 0.9) }, uFogFar: { value: 100 },
      uUnder: { value: 0 }, uFlash: { value: 0 }, uDbg: { value: 0 }, uWave: { value: 1 },
      uShadowMap: { value: null }, uShadowM: { value: new THREE.Matrix4() }, uShadowOn: { value: 0 }, uSunDirW: { value: new THREE.Vector3(0, 1, 0) },
    };
    // Schattenkarte: Gelände aus Sonnenrichtung in eine Tiefentextur
    const SM = this.hd >= 2 ? 2048 : 1024;
    this.smSize = SM;
    this.shadowRT = new THREE.WebGLRenderTarget(SM, SM, { depthBuffer: true });
    this.shadowRT.depthTexture = new THREE.DepthTexture(SM, SM, THREE.UnsignedIntType);
    this.shadowRT.depthTexture.minFilter = this.shadowRT.depthTexture.magFilter = THREE.NearestFilter;
    this.uniforms.uShadowMap.value = this.shadowRT.depthTexture;
    this.shadowCam = new THREE.OrthographicCamera(-44, 44, 44, -44, 0.5, 200);
    this.shadowCam.layers.set(1);
    this.depthMat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: DEPTH_VS, fragmentShader: DEPTH_FS, uniforms: { uTex: { value: null } }, side: THREE.DoubleSide });
    this.setAtlas();
    this.shadowFrame = 0;
    const mk = (defs, o) => new THREE.ShaderMaterial(Object.assign({ glslVersion: THREE.GLSL3, vertexShader: TERRAIN_VS, fragmentShader: TERRAIN_FS, uniforms: this.uniforms, defines: Object.assign(this.hdDefs(), defs) }, o));
    this.matOp = mk(this.deepDef(), {});
    this.matCut = mk({ CUT: 1 }, { side: THREE.DoubleSide });
    this.matWat = mk({ WATER: 1 }, { transparent: true, depthWrite: false, side: THREE.DoubleSide });
    // Himmel
    this.skyU = { uZenith: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color(1, 0.9, 0.7) }, uNight: { value: 0 }, uTime: { value: 0 }, uWet: { value: 0 } };
    this.uniforms.uZen.value = this.skyU.uZenith.value; this.uniforms.uHor.value = this.skyU.uHorizon.value;
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(500, 32, 16), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: SKY_VS, fragmentShader: SKY_FS, uniforms: this.skyU, side: THREE.BackSide, depthWrite: false, defines: this.hdDefs() }));
    this.sky.renderOrder = -10; this.sky.frustumCulled = false;
    this.scene.add(this.sky);
    this.buildClouds();
    // Licht für Figuren
    this.hemi = new THREE.HemisphereLight(0xcfe4ff, 0x4a3a2a, 1.2); this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xfff0d8, 1.8); this.scene.add(this.sun); this.scene.add(this.sun.target);
    // Nachbearbeitung
    this.composer = new EffectComposer(r, new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType }));
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.38, 0.45, 1.05);
    this.composer.addPass(this.bloom);
    this.rays = new ShaderPass(RayShader);
    this.rays.enabled = false;
    this.composer.addPass(this.rays);
    this.grade = new ShaderPass(GradeShader);
    this.composer.addPass(this.grade);
    this.composer.addPass(new OutputPass());
    this.look = new ShaderPass(LookShader);
    this.look.enabled = false;
    this.composer.addPass(this.look);
    this.sharp = new ShaderPass(SharpShader);
    this.composer.addPass(this.sharp);
    this.pack = { fog: 1, shadows: false, exposure: 1, bloom: null };
    this.applyOpts();
    addEventListener('resize', () => this.resize());
  },
  // HD-Stufe: 0 = klassisch, 1 = HD, 2 = HD+, 3 = Foto (512er-Texturen mit echter Tiefe)
  hdLevel() { return opts.hd3 === undefined ? 2 : opts.hd3; },
  hdDefs() { const d = { NTEX: TEX_NAMES.length, TXS: (this.texSize || 256).toFixed(1), HTX: this.hd >= 2 ? '0.004' : '0.008' }; if (this.hd > 0) { d.HD = 1; d.SMSZ = (this.smSize || 1024).toFixed(1); } return d; },
  // echte Tiefe nur für feste Blöcke (Laub, Pflanzen und Wasser haben kein Höhenbild)
  deepDef() { return this.hd >= 3 && Photos.on && Photos.ready ? { DEEP: 1 } : {}; },
  hdBuildMs: 0,
  // Textur-Array (und bei HD die Normal-Map) neu aufbauen - nach Texturpaket- oder Qualitätswechsel
  setAtlas() {
    const t0 = performance.now();
    const { data, count } = buildAtlasData();
    let S = TSZ, alb = data, nrm = null;
    const photo = this.photo = Photos.on && Photos.ready;
    if (MeshOpt.cards !== (photo && this.hd > 0) || MeshOpt.grass !== (photo && this.hd >= 2)) { MeshOpt.cards = photo && this.hd > 0; MeshOpt.grass = photo && this.hd >= 2; this.clearSections(); }
    this.uniforms.uMap.value = photo ? Photos.mode : new Float32Array(count);
    // 512er-Fassung bei Bedarf nachladen und danach austauschen
    if (photo && this.hd >= 3 && !Photos.cache[512]) { if (!Photos.loading) Photos.loading = Photos.init(512).then(ok => { Photos.loading = null; if (ok && this.hd >= 3 && Photos.on && Photos.cache[512]) { this.setAtlas(); this.refreshDefs(); } }); }
    if (photo) { S = this.hd >= 3 && Photos.cache[512] ? 512 : this.hd >= 2 ? 256 : this.hd ? 128 : 64; const r = Photos.get(S); alb = r.albedo; if (this.hd > 0) nrm = r.normal; }
    else if (this.hd > 0) { S = this.hd >= 2 ? 128 : 64; const r = buildHD(data, TEX_NAMES, TSZ, S); alb = r.albedo; nrm = r.normal; }
    const mkTex = (d, srgb) => {
      const t = new THREE.DataArrayTexture(d, S, S, count);
      t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType;
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.magFilter = this.hd > 0 || photo ? THREE.LinearFilter : THREE.NearestFilter;
      t.minFilter = this.hd > 0 || photo ? THREE.LinearMipmapLinearFilter : THREE.NearestMipmapLinearFilter;
      t.generateMipmaps = true; t.anisotropy = this.hd > 0 ? 8 : 4;
      t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.needsUpdate = true;
      return t;
    };
    if (this.atlas) this.atlas.dispose();
    if (this.nrmTex) { this.nrmTex.dispose(); this.nrmTex = null; }
    this.atlas = mkTex(alb, true);
    if (nrm) this.nrmTex = mkTex(nrm, false);
    this.uniforms.uTex.value = this.atlas; this.uniforms.uNrm.value = this.nrmTex || this.atlas;
    if (this.depthMat) this.depthMat.uniforms.uTex.value = this.atlas;
    this.texSize = S;
    // die 512er-Daten liegen nach dem Hochladen auf der Grafikkarte, im Hauptspeicher werden sie frei
    if (S === 512) { for (const t of [this.atlas, this.nrmTex]) if (t) { this.renderer.initTexture(t); t.image.data = null; } Photos.drop(512); }
    this.hdBuildMs = Math.round(performance.now() - t0);
  },
  refreshDefs() {
    for (const [m, d] of [[this.matOp, this.deepDef()], [this.matCut, { CUT: 1 }], [this.matWat, { WATER: 1 }]]) if (m) { m.defines = Object.assign(this.hdDefs(), d); m.needsUpdate = true; }
  },
  // Qualitätswechsel zur Laufzeit: Texturen neu, Shader neu übersetzen
  setHD(level) {
    if (level === this.hd) return;
    this.hd = level;
    const SM = level >= 2 ? 2048 : 1024;
    if (SM !== this.smSize) {
      this.smSize = SM; this.shadowRT.dispose();
      this.shadowRT = new THREE.WebGLRenderTarget(SM, SM, { depthBuffer: true });
      this.shadowRT.depthTexture = new THREE.DepthTexture(SM, SM, THREE.UnsignedIntType);
      this.shadowRT.depthTexture.minFilter = this.shadowRT.depthTexture.magFilter = THREE.NearestFilter;
      this.uniforms.uShadowMap.value = this.shadowRT.depthTexture;
    }
    this.setAtlas();
    this.refreshDefs();
    this.sky.material.defines = this.hdDefs(); this.sky.material.needsUpdate = true;
    if (this.clouds) this.clouds.visible = level === 0;
  },
  applyOpts() {
    this.rd = opts.rd3 || 96;
    this.uniforms.uFogFar.value = this.rd * 0.92 * (this.pack ? this.pack.fog : 1);
    this.camera.far = Math.max(600, this.rd * 3); this.camera.fov = opts.fov3 || 72; this.camera.updateProjectionMatrix();
    this.bloom.enabled = opts.bloom3 !== false && !(this.pack && this.pack.bloom && this.pack.bloom[0] <= 0);
    const bl = this.pack && this.pack.bloom || [0.38, 0.45, 1.05];
    this.bloom.strength = bl[0]; this.bloom.radius = bl[1]; this.bloom.threshold = bl[2];
    this.renderer.toneMappingExposure = this.pack ? this.pack.exposure : 1;
    this.applyScale();
    // Spirale der Chunk-Säulen sortiert nach Entfernung
    const rc = Math.ceil(this.rd / CS) + 1;
    this.spiral = [];
    for (let dz = -rc; dz <= rc; dz++) for (let dx = -rc; dx <= rc; dx++) if (dx * dx + dz * dz <= rc * rc) this.spiral.push([dx, dz, dx * dx + dz * dz]);
    this.spiral.sort((a, b) => a[2] - b[2]);
  },
  dynScale: 1, minScale: /Android|iPhone|iPad/i.test(navigator.userAgent) ? 0.5 : 0.6,
  applyScale() {
    // gerechnet wird in der kleineren Auflösung, ausgegeben immer in voller
    const full = Math.min(window.devicePixelRatio, 1);
    this.renderer.setPixelRatio(full);
    if (this.composer) this.composer.setPixelRatio(full * (opts.res3 || 1) * this.dynScale);
    this.resize();
  },
  // Automatische Auflösung: hält das Spiel flüssig, wenn die Grafikkarte nicht hinterherkommt
  _ft: 16, _ftN: 0, lite: false,
  autoScale(dtMs) {
    if (opts.auto3 === false) { if (this.dynScale !== 1) { this.dynScale = 1; this.applyScale(); } return; }
    if (dtMs > 400) return; // Ladeknick ignorieren
    this._ft += (Math.min(dtMs, 120) - this._ft) * 0.05;
    if (++this._ftN < 45) return;
    let ns = this.dynScale;
    if (this._ft > 21) ns = Math.max(this.minScale, this.dynScale - (this._ft > 36 ? 0.2 : 0.1));
    else if (this._ft < 13.5 && this.dynScale < 1) ns = Math.min(1, this.dynScale + 0.05);
    // Reicht das nicht: Sparstufe (Schatten seltener, Anzeige mit halber Rate)
    if (this._ft > 24 && this.dynScale <= this.minScale + 0.01) this.lite = true;
    if (ns !== this.dynScale) { this.dynScale = ns; this.applyScale(); this._ftN = 0; }
    else this._ftN = 30;
  },
  resize() {
    if (!this.renderer) return;
    this.renderer.setSize(innerWidth, innerHeight, false);
    this.composer.setSize(innerWidth, innerHeight);
    if (this.look) { const k = this.composer._pixelRatio, w = innerWidth * k, h = innerHeight * k; this.look.uniforms.uRes.value.set(w, h); this.sharp.uniforms.uPx.value.set(1 / w, 1 / h); this.sharp.uniforms.uAmt.value = this.hd === 0 && !this.photo ? 0 : Math.min(1, 0.35 + (1 - this.dynScale * (opts.res3 || 1)) * 1.3); }
    this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix();
  },
  buildClouds() {
    const g = new THREE.BoxGeometry(1, 1, 1);
    const cells = [];
    const N = 64, CELL = 12;
    for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) {
      const a = x / N * Math.PI * 2, b = z / N * Math.PI * 2; // nahtlos kachelbar
      const v = Math.sin(a * 4) * Math.cos(b * 3) + Math.sin((a + b) * 1) * 0.8 + Math.cos(a * 1 - b * 2) * 0.6 + Math.sin(a * 7 + b * 5) * 0.35;
      if (v > 0.9) cells.push([x, z]);
    }
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false });
    const im = new THREE.InstancedMesh(g, mat, cells.length);
    const m = new THREE.Matrix4();
    cells.forEach(([x, z], i) => { m.makeScale(CELL, 2.5, CELL); m.setPosition((x - N / 2) * CELL, 0, (z - N / 2) * CELL); im.setMatrixAt(i, m); });
    im.frustumCulled = false;
    this.clouds = im; this.cloudSpan = N * CELL;
    im.visible = this.hd === 0;
    this.scene.add(im);
  },

  // ---------- Chunks ----------
  clearSections() {
    for (const s of this.sections.values()) this.disposeSection(s);
    this.sections.clear();
  },
  disposeSection(s) { for (const m of s.meshes) { this.scene.remove(m); m.geometry.dispose(); } s.meshes = []; },
  makeMesh(d, mat, x, y, z, deco) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(d.pos, 4));
    g.setAttribute('uv', new THREE.BufferAttribute(d.uv, 2, true));
    g.setAttribute('aL', new THREE.BufferAttribute(d.aL, 4));
    g.setAttribute('aS', new THREE.BufferAttribute(d.aS, 2));
    g.setIndex(new THREE.BufferAttribute(d.idx, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(CS / 2, CS / 2, CS / 2), CS * 0.9);
    const m = new THREE.Mesh(g, mat);
    m.position.set(x, y, z); m.updateMatrix();
    m.matrixAutoUpdate = false;
    if (mat !== this.matWat && !deco) m.layers.enable(1);
    this.scene.add(m);
    return m;
  },
  buildKey(key) {
    const [cx, cy, cz] = World.secOf(key);
    let s = this.sections.get(key);
    if (s) this.disposeSection(s); else { s = { meshes: [] }; this.sections.set(key, s); }
    const d = buildSection(cx, cy, cz);
    const x = cx * CS, y = cy * CS, z = cz * CS;
    if (d.op) s.meshes.push(this.makeMesh(d.op, this.matOp, x, y, z));
    if (d.cut) s.meshes.push(this.makeMesh(d.cut, this.matCut, x, y, z));
    if (d.wat) { const m = this.makeMesh(d.wat, this.matWat, x, y, z); m.renderOrder = 2; s.meshes.push(m); }
    // Blattbüschel und Halme als eigene Netze: nur in der Nähe zeichnen, ohne Schattenwurf
    s.deco = [];
    for (const [q, r] of [[d.tuft, 52], [d.halm, 38]]) if (q) { const m = this.makeMesh(q, this.matCut, x, y, z, true); m.userData.far = r + CS * 0.87; s.meshes.push(m); s.deco.push(m); }
    s.cx = cx; s.cy = cy; s.cz = cz;
  },
  cullDeco(cam) {
    const k = this.lite ? 0.6 : 1;
    for (const s of this.sections.values()) if (s.deco && s.deco.length) {
      const dx = (s.cx + 0.5) * CS - cam.x, dy = (s.cy + 0.5) * CS - cam.y, dz = (s.cz + 0.5) * CS - cam.z, d = dx * dx + dy * dy + dz * dz;
      for (const m of s.deco) m.visible = d < (m.userData.far * k) ** 2;
    }
  },
  updateChunks(px, pz, force) {
    const pcx = Math.floor(px / CS), pcz = Math.floor(pz / CS);
    const t0 = performance.now();
    const budget = force ? 1e9 : this.buildBudget;
    const rc = Math.ceil(this.rd / CS) + 1;
    // 0. Unendliche Welt: fehlende Chunks rund um den Spieler erzeugen
    World.ensure(px, pz, rc + 1, Math.max(2, budget * 0.6));
    // 1. Geänderte Chunks in der Nähe sofort
    if (World.dirty.size) {
      for (const key of World.dirty) {
        const [cx, , cz] = World.secOf(key);
        if (Math.abs(cx - pcx) > rc || Math.abs(cz - pcz) > rc) { World.dirty.delete(key); if (this.sections.has(key)) { this.disposeSection(this.sections.get(key)); this.sections.delete(key); } continue; }
        if (!this.sections.has(key) || !World.ready(cx, cz)) { World.dirty.delete(key); continue; }
        this.buildKey(key); World.dirty.delete(key);
        if (performance.now() - t0 > budget * 1.5) break;
      }
    }
    // 2. Neue Chunks nach Entfernung
    for (const [dx, dz] of this.spiral) {
      const cx = pcx + dx, cz = pcz + dz;
      if (!World.ready(cx, cz)) continue;
      let over = false;
      for (let cy = 0; cy < NCY; cy++) {
        const key = World.secKey(cx, cy, cz);
        if (!this.sections.has(key)) { this.buildKey(key); if (performance.now() - t0 > budget) { over = true; break; } }
      }
      if (over) break;
    }
    // 3. Weit entfernte entsorgen
    if ((this._gc = (this._gc || 0) + 1) % 60 === 0) {
      for (const [key, s] of this.sections) if (Math.abs(s.cx - pcx) > rc + 1 || Math.abs(s.cz - pcz) > rc + 1 || !World.loaded(s.cx, s.cz)) { this.disposeSection(s); this.sections.delete(key); }
    }
  },
  pendingNear(px, pz) {
    const pcx = Math.floor(px / CS), pcz = Math.floor(pz / CS);
    let n = 0, tot = 0;
    for (const [dx, dz, d2] of this.spiral) { if (d2 > 9) break; const cx = pcx + dx, cz = pcz + dz; tot++; if (!this.sections.has(World.secKey(cx, NCY - 1, cz))) n++; }
    return tot ? 1 - n / tot : 1;
  },

  // ---------- Tageszeit ----------
  setTime(t, weatherDark, camPos) {
    // t: 0..1 (0.25 Sonnenaufgang, 0.5 Mittag, 0.75 Untergang)
    const ang = (t - 0.25) * Math.PI * 2;
    const sd = new THREE.Vector3(Math.cos(ang), Math.sin(ang), 0.35).normalize();
    const day = THREE.MathUtils.clamp(sd.y * 3 + 0.25, 0, 1);
    const dusk = THREE.MathUtils.clamp(1 - Math.abs(sd.y) * 4, 0, 1) * (sd.y > -0.3 ? 1 : 0);
    const wd = 1 - weatherDark * 0.55;
    const zen = new THREE.Color().setRGB(0.02, 0.03, 0.09).lerp(new THREE.Color(0.22, 0.48, 0.92), day);
    const hor = new THREE.Color().setRGB(0.05, 0.06, 0.14).lerp(new THREE.Color(0.72, 0.84, 0.96), day).lerp(new THREE.Color(1.0, 0.55, 0.3), dusk * 0.7);
    const grey = new THREE.Color(0.45, 0.48, 0.52).multiplyScalar(0.2 + day * 0.8);
    zen.lerp(grey, weatherDark * 0.8); hor.lerp(grey, weatherDark * 0.8);
    this.skyU.uZenith.value.copy(zen); this.skyU.uHorizon.value.copy(hor);
    this.skyU.uSunDir.value.copy(sd); this.skyU.uNight.value = 1 - day;
    this.skyU.uSunCol.value.setRGB(1, 0.85 - dusk * 0.3, 0.6 - dusk * 0.35).multiplyScalar(1 - weatherDark * 0.8);
    const sk = new THREE.Color().setRGB(0.1, 0.12, 0.24).lerp(new THREE.Color(1.06, 1.0, 0.92), day).lerp(new THREE.Color(1.1, 0.7, 0.5), dusk * 0.5);
    sk.multiplyScalar(wd);
    this.uniforms.uSkyCol.value.copy(sk);
    this.uniforms.uAmb.value.setRGB(0.055, 0.06, 0.085).multiplyScalar(1 + day * 1.5);
    this.uniforms.uFogCol.value.copy(hor).lerp(zen, 0.18);
    this.hemi.intensity = 0.7 + day * 1.5 * wd; this.hemi.color.copy(sk);
    this.sun.intensity = day * 2.9 * wd; this.sun.position.copy(camPos).addScaledVector(sd, 50); this.sun.target.position.copy(camPos);
    this.sky.position.copy(camPos);
    if (this.grade) this.grade.uniforms.uWarm.value = dusk;
    this.shadowStrength = THREE.MathUtils.clamp(sd.y * 4, 0, 1) * (1 - weatherDark * 0.9);
    // HD-Licht: tagsüber die Sonne, nachts schwaches Mondlicht von gegenüber
    const up = sd.y > -0.02;
    this.uniforms.uLDir.value.copy(up ? sd : this._sv.copy(sd).negate());
    if (!up) this.uniforms.uLDir.value.y = Math.max(this.uniforms.uLDir.value.y, 0.25);
    this.uniforms.uLDir.value.normalize();
    if (up) this.uniforms.uLCol.value.setRGB(1.05, 0.93 - dusk * 0.28, 0.8 - dusk * 0.42).multiplyScalar(0.88 * THREE.MathUtils.clamp(sd.y * 5 + 0.1, 0, 1) * (1 - weatherDark * 0.75));
    else this.uniforms.uLCol.value.setRGB(0.045, 0.06, 0.11).multiplyScalar(THREE.MathUtils.clamp(-sd.y * 4, 0, 1) * (1 - weatherDark * 0.8));
    this.uniforms.uSunDirW.value.copy(sd);
    this.uniforms.uDay.value = day * (1 - weatherDark * 0.7);
    this.skyU.uWet.value = weatherDark;
    return { day, sd };
  },
  _sv: new THREE.Vector3(), _sp: new THREE.Vector3(), _bias: new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1),
  renderShadows(camPos) {
    const sd = this.skyU.uSunDir.value, on = (opts.shadows3 === true || this.pack.shadows) && sd.y > 0.06 ? this.shadowStrength : 0;
    this.uniforms.uShadowOn.value = on;
    SunInfo.on = on; SunInfo.x = sd.x; SunInfo.y = sd.y; SunInfo.z = sd.z;
    if (on <= 0.01) return;
    // alle 2 Bilder neu (Sonne wandert langsam, Bäume fallen selten)
    // nur alle 4 Bilder neu, sofort bei größerer Bewegung
    const moved = !this._lastSC || this._lastSC.distanceToSquared(camPos) > 9;
    // neue Figuren-Teile für den Schatten markieren
    if (this.hd > 0 && (this._tagF = (this._tagF || 0) + 1) % 30 === 1) {
      let n = 0;
      this.scene.traverse(o => { if (o.isMesh && !o.isInstancedMesh && o.material && (o.material.isMeshLambertMaterial || o.material.isMeshStandardMaterial) && !o.layers.isEnabled(1)) { o.layers.enable(2); n++; } });
      this._entN = n;
      if (!this.entDepth) this.entDepth = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide });
    }
    if ((this.shadowFrame++ % (this.lite ? 8 : this._entN ? 2 : 4)) && !moved) return;
    const c = this.shadowCam, ts = 88 / 1024;
    this.uniforms.uSunDirW.value.copy(sd);
    // Lichtkasten nur so lang wie nötig: von oberhalb der höchsten Blöcke bis knapp unter den Spieler
    const sy = Math.max(sd.y, 0.2), lift = Math.min(160, (WY + 2 - camPos.y) / sy + 4);
    c.near = 0.5; c.far = lift + 36 / sy;
    if (c._far !== c.far) { c._far = c.far; c.updateProjectionMatrix(); }
    c.position.copy(camPos).addScaledVector(sd, lift); c.lookAt(camPos); c.updateMatrixWorld();
    // auf Texel einrasten, damit Schattenkanten beim Laufen nicht flimmern
    const p = this._sp.copy(camPos).applyMatrix4(c.matrixWorldInverse);
    const dx = p.x - Math.round(p.x / ts) * ts, dy = p.y - Math.round(p.y / ts) * ts;
    const right = this._sv.set(1, 0, 0).applyQuaternion(c.quaternion);
    c.position.addScaledVector(right, dx);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(c.quaternion);
    c.position.addScaledVector(up, dy);
    c.updateMatrixWorld();
    this.uniforms.uShadowM.value.copy(this._bias).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    const r = this.renderer, prevT = r.getRenderTarget();
    this.scene.overrideMaterial = this.depthMat;
    r.setRenderTarget(this.shadowRT); r.clear();
    r.render(this.scene, c);
    // Figuren und Tiere werfen auch Schatten (eigene Ebene 2, schlichtes Tiefenmaterial)
    if (this.hd > 0 && this._entN) {
      const ac = r.autoClear; r.autoClear = false;
      c.layers.set(2); this.scene.overrideMaterial = this.entDepth; r.render(this.scene, c); c.layers.set(1);
      r.autoClear = ac;
    }
    r.setRenderTarget(prevT);
    this.scene.overrideMaterial = null;
    this._lastSC = (this._lastSC || new THREE.Vector3()).copy(camPos);
  },
  _rv: new THREE.Vector3(), _cd: new THREE.Vector3(),
  updateRays(camPos) {
    const sd = this.skyU.uSunDir.value, on = this.hd > 0 && opts.rays3 !== false && sd.y > 0.02 && this.uniforms.uUnder.value < 0.5;
    let str = 0;
    if (on) {
      this.camera.getWorldDirection(this._cd);
      const facing = this._cd.dot(sd);
      if (facing > 0.15) {
        const p = this._rv.copy(camPos).addScaledVector(sd, 300).project(this.camera);
        this.rays.uniforms.uSun.value.set(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5);
        this.rays.uniforms.uAsp.value = this.camera.aspect;
        str = THREE.MathUtils.smoothstep(facing, 0.15, 0.75) * THREE.MathUtils.clamp(sd.y * 4, 0, 1) * (1 - this.skyU.uWet.value * 0.85) * 0.4;
        const sc = this.skyU.uSunCol.value; this.rays.uniforms.uCol.value.set(sc.r, sc.g, sc.b);
      }
    }
    this.rays.uniforms.uStr.value = str;
    this.rays.enabled = str > 0.001;
  },
  render(dt, camPos) {
    this.uniforms.uTime.value += dt; this.skyU.uTime.value = this.uniforms.uTime.value; if (this.look) this.look.uniforms.uTime.value = this.uniforms.uTime.value;
    // Fackeln flackern leicht
    const tt = this.uniforms.uTime.value, fl = 0.95 + Math.sin(tt * 9.1) * 0.02 + Math.sin(tt * 23.7) * 0.015 + Math.sin(tt * 4.3) * 0.015;
    this.uniforms.uTorch.value.setRGB(1.3 * fl, 0.82 * fl, 0.45 * fl);
    if (this.clouds) {
      const sp = this.cloudSpan, ox = (this.uniforms.uTime.value * 1.2) % sp;
      this.clouds.position.set(Math.round((camPos.x - ox) / sp) * sp + ox, 132, Math.round(camPos.z / sp) * sp);
      this.clouds.material.color.copy(this.skyU.uHorizon.value).lerp(this.uniforms.uSkyCol.value, 0.5).multiplyScalar(0.92);
    }
    this.cullDeco(camPos);
    this.renderShadows(camPos);
    this.updateRays(camPos);
    this.composer.render();
  },
};
void WY;
