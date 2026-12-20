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
import { World, WX, WY, WZ, CS, NCX, NCY, NCZ } from './world.js';
import { buildSection } from './mesher.js';
import { SunInfo } from './models.js';
import { buildAtlasData, TSZ } from './textures.js';

export { THREE };

const TERRAIN_VS = /* glsl */`
in vec4 aL;
in vec2 aS;
uniform float uTime;
uniform float uWave;
out vec2 vUv;
flat out float vLayer;
out float vSky; out float vBlk; out float vAO; out float vShade;
flat out float vFlags;
out float vDist;
out vec3 vWPos;
void main() {
  vec3 p = position * (1.0 / 64.0);
  vec3 p0 = p;
  float fl = aS.y;
  float wind = mod(fl, 2.0);
  float leaf = step(3.5, fl);
  #ifdef WATER
    p.y += (sin(uTime * 1.6 + p.x * 0.9 + p.z * 0.6) * 0.04 + sin(uTime * 2.3 - p.z * 1.3) * 0.025) * step(0.5, fract(p0.y)) * uWave;
  #endif
  if (wind > 0.5) {
    float s = sin(uTime * 2.1 + p.x * 0.8 + p.z * 0.55) + sin(uTime * 3.3 + p.z * 1.1) * 0.4;
    p.x += s * 0.07 * uv.y * uWave; p.z += s * 0.05 * uv.y * uWave;
  }
  if (leaf > 0.5) {
    p.x += sin(uTime * 1.3 + p.y * 0.7 + p.z * 0.4) * 0.035 * uWave;
    p.z += cos(uTime * 1.1 + p.x * 0.6) * 0.03 * uWave;
  }
  vUv = uv; vLayer = aL.x; vSky = aL.y * (1.0 / 255.0); vBlk = aL.z * (1.0 / 255.0); vAO = aL.w * (1.0 / 255.0); vShade = aS.x * (1.0 / 255.0); vFlags = fl;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vDist = length(mv.xyz);
  vWPos = (modelMatrix * vec4(p, 1.0)).xyz;
  gl_Position = projectionMatrix * mv;
}`;

const DEPTH_VS = /* glsl */`
in vec4 aL;
out vec2 vUv; out float vLayer;
void main() { vUv = uv; vLayer = aL.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position * (1.0 / 64.0), 1.0); }`;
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
uniform float uFogFar; uniform float uTime; uniform float uUnder; uniform float uFlash;
layout(location = 0) out vec4 fragColor;
uniform sampler2D uShadowMap; uniform mat4 uShadowM; uniform float uShadowOn; uniform vec3 uSunDirW;
in vec2 vUv;
flat in float vLayer;
in float vSky; in float vBlk; in float vAO; in float vShade;
flat in float vFlags;
in float vDist;
in vec3 vWPos;
float h21(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
void main() {
  vec4 t = texture(uTex, vec3(vUv, vLayer));
  #ifdef WATER
    vec2 wuv = vWPos.xz * 0.5 + vec2(uTime * 0.05, uTime * 0.03);
    vec4 t2 = texture(uTex, vec3(fract(wuv), vLayer));
    t.rgb = mix(t.rgb, t2.rgb, 0.5);
  #else
    if (t.a < 0.5) discard;
  #endif
  vec3 albedo = t.rgb;
  #ifndef WATER
    // großflächige Farbvariation, damit sich Gras, Sand und Fels nicht sichtbar wiederholen
    vec2 mp = vWPos.xz * 0.045 + vec2(vWPos.y * 0.02);
    albedo *= 0.9 + 0.2 * vnoise(mp + vnoise(mp * 2.7) * 0.8);
  #endif
  // Sonnenschatten aus der Schattenkarte (4 Proben, weiche Kanten)
  float sunVis = 1.0;
  if (uShadowOn > 0.01 && vSky > 0.3) {
    vec3 N = normalize(cross(dFdx(vWPos), dFdy(vWPos)));
    vec4 sh = uShadowM * vec4(vWPos + N * 0.06 + uSunDirW * 0.04, 1.0);
    vec3 sc = sh.xyz / sh.w;
    if (sc.x > 0.0 && sc.x < 1.0 && sc.y > 0.0 && sc.y < 1.0 && sc.z < 1.0) {
      float s = 0.0;
      for (int i = 0; i < 4; i++) {
        vec2 o = vec2(float(i % 2) - 0.5, float(i / 2) - 0.5) * (1.2 / 1024.0);
        s += step(sc.z - 0.0006, texture(uShadowMap, sc.xy + o).r);
      }
      s *= 0.25;
      float ndl = dot(N, uSunDirW);
      float facing = mod(floor(vFlags / 1.0), 2.0) > 0.5 ? 1.0 : smoothstep(-0.05, 0.2, ndl);
      float edge = smoothstep(0.0, 0.08, min(min(sc.x, 1.0 - sc.x), min(sc.y, 1.0 - sc.y)));
      sunVis = mix(1.0, min(s, facing), edge);
    }
  }
  float sky = pow(vSky, 1.6) * (1.0 - uShadowOn * 0.5 * (1.0 - sunVis));
  float blk = pow(vBlk, 2.1) * 1.15;
  vec3 light = uSkyCol * sky + uTorch * blk + uAmb * (0.35 + 0.65 * sky) + vec3(uFlash) * sky;
  light *= vAO * vShade;
  vec3 col = albedo * light;
  float glow = mod(floor(vFlags / 2.0), 2.0);
  if (glow > 0.5) {
    float lum = max(albedo.r, max(albedo.g, albedo.b));
    col += albedo * 2.2 * smoothstep(0.42, 0.95, lum);
  }
  float alpha = 1.0;
  #ifdef WATER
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
  if (uUnder > 0.5) { fog = clamp(vDist / 18.0, 0.0, 1.0); fogCol = vec3(0.05, 0.16, 0.3) * (0.3 + uSkyCol.g); }
  col = mix(col, fogCol, fog);
  fragColor = vec4(col, alpha);
}`;

const SKY_VS = `
out vec3 vDir;
void main() { vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`;
const SKY_FS = `
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uNight; uniform float uTime;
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
    // Texturen
    const { data, count } = buildAtlasData();
    const tex = new THREE.DataArrayTexture(data, TSZ, TSZ, count);
    tex.format = THREE.RGBAFormat; tex.type = THREE.UnsignedByteType;
    tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.NearestMipmapLinearFilter;
    tex.generateMipmaps = true; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    tex.needsUpdate = true;
    this.atlas = tex;
    this.uniforms = {
      uTex: { value: tex }, uTime: { value: 0 }, uSkyCol: { value: new THREE.Color(1, 1, 1) }, uAmb: { value: new THREE.Color(0.1, 0.1, 0.12) },
      uTorch: { value: new THREE.Color(1.3, 0.82, 0.45) }, uFogCol: { value: new THREE.Color(0.6, 0.75, 0.9) }, uFogFar: { value: 100 },
      uUnder: { value: 0 }, uFlash: { value: 0 }, uWave: { value: 1 },
      uShadowMap: { value: null }, uShadowM: { value: new THREE.Matrix4() }, uShadowOn: { value: 0 }, uSunDirW: { value: new THREE.Vector3(0, 1, 0) },
    };
    // Schattenkarte: Gelände aus Sonnenrichtung in eine Tiefentextur
    const SM = 1024;
    this.shadowRT = new THREE.WebGLRenderTarget(SM, SM, { depthBuffer: true });
    this.shadowRT.depthTexture = new THREE.DepthTexture(SM, SM, THREE.UnsignedIntType);
    this.shadowRT.depthTexture.minFilter = this.shadowRT.depthTexture.magFilter = THREE.NearestFilter;
    this.uniforms.uShadowMap.value = this.shadowRT.depthTexture;
    this.shadowCam = new THREE.OrthographicCamera(-44, 44, 44, -44, 0.5, 200);
    this.shadowCam.layers.set(1);
    this.depthMat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: DEPTH_VS, fragmentShader: DEPTH_FS, uniforms: { uTex: { value: tex } }, side: THREE.DoubleSide });
    this.shadowFrame = 0;
    const mk = (defs, o) => new THREE.ShaderMaterial(Object.assign({ glslVersion: THREE.GLSL3, vertexShader: TERRAIN_VS, fragmentShader: TERRAIN_FS, uniforms: this.uniforms, defines: defs }, o));
    this.matOp = mk({}, {});
    this.matCut = mk({}, { side: THREE.DoubleSide });
    this.matWat = mk({ WATER: 1 }, { transparent: true, depthWrite: false, side: THREE.DoubleSide });
    // Himmel
    this.skyU = { uZenith: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color(1, 0.9, 0.7) }, uNight: { value: 0 }, uTime: { value: 0 } };
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(500, 32, 16), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: SKY_VS, fragmentShader: SKY_FS, uniforms: this.skyU, side: THREE.BackSide, depthWrite: false }));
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
    this.grade = new ShaderPass(GradeShader);
    this.composer.addPass(this.grade);
    this.composer.addPass(new OutputPass());
    this.look = new ShaderPass(LookShader);
    this.look.enabled = false;
    this.composer.addPass(this.look);
    this.pack = { fog: 1, shadows: false, exposure: 1, bloom: null };
    this.applyOpts();
    addEventListener('resize', () => this.resize());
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
  dynScale: 1,
  applyScale() {
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1) * (opts.res3 || 1) * this.dynScale);
    this.resize();
  },
  // Automatische Auflösung: hält das Spiel flüssig, wenn die Grafikkarte nicht hinterherkommt
  _ft: 16, _ftN: 0,
  autoScale(dtMs) {
    if (opts.auto3 === false) { if (this.dynScale !== 1) { this.dynScale = 1; this.applyScale(); } return; }
    if (dtMs > 80) return; // Ladeknick ignorieren
    this._ft += (dtMs - this._ft) * 0.05;
    if (++this._ftN < 45) return;
    let ns = this.dynScale;
    if (this._ft > 21) ns = Math.max(0.5, this.dynScale - 0.1);
    else if (this._ft < 13.5 && this.dynScale < 1) ns = Math.min(1, this.dynScale + 0.05);
    if (ns !== this.dynScale) { this.dynScale = ns; this.applyScale(); this._ftN = 0; }
    else this._ftN = 30;
  },
  resize() {
    if (!this.renderer) return;
    this.renderer.setSize(innerWidth, innerHeight, false);
    this.composer.setSize(innerWidth, innerHeight);
    if (this.look) { const v = new THREE.Vector2(); this.renderer.getDrawingBufferSize(v); this.look.uniforms.uRes.value.copy(v); }
    this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix();
  },
  buildClouds() {
    const g = new THREE.BoxGeometry(1, 1, 1);
    const cells = [];
    const N = 64, CELL = 12;
    for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) {
      const v = Math.sin(x * 0.37) * Math.cos(z * 0.29) + Math.sin((x + z) * 0.13) * 0.8 + Math.cos(x * 0.11 - z * 0.21) * 0.6;
      if (v > 0.9) cells.push([x, z]);
    }
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false });
    const im = new THREE.InstancedMesh(g, mat, cells.length);
    const m = new THREE.Matrix4();
    cells.forEach(([x, z], i) => { m.makeScale(CELL, 2.5, CELL); m.setPosition((x - N / 2) * CELL, 0, (z - N / 2) * CELL); im.setMatrixAt(i, m); });
    im.frustumCulled = false;
    this.clouds = im; this.cloudSpan = N * CELL;
    this.scene.add(im);
  },

  // ---------- Chunks ----------
  clearSections() {
    for (const s of this.sections.values()) this.disposeSection(s);
    this.sections.clear();
  },
  disposeSection(s) { for (const m of s.meshes) { this.scene.remove(m); m.geometry.dispose(); } s.meshes = []; },
  makeMesh(d, mat, x, y, z) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(d.pos, 4));
    g.setAttribute('uv', new THREE.BufferAttribute(d.uv, 2, true));
    g.setAttribute('aL', new THREE.BufferAttribute(d.aL, 4));
    g.setAttribute('aS', new THREE.BufferAttribute(d.aS, 2));
    g.setIndex(new THREE.BufferAttribute(d.idx, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(x + CS / 2, y + CS / 2, z + CS / 2), CS * 0.9);
    const m = new THREE.Mesh(g, mat);
    m.matrixAutoUpdate = false;
    if (mat !== this.matWat) m.layers.enable(1);
    this.scene.add(m);
    return m;
  },
  buildKey(key) {
    const cy = key % NCY, rest = (key - cy) / NCY, cx = rest % NCX, cz = (rest - cx) / NCX;
    let s = this.sections.get(key);
    if (s) this.disposeSection(s); else { s = { meshes: [] }; this.sections.set(key, s); }
    const d = buildSection(cx, cy, cz);
    const x = cx * CS, y = cy * CS, z = cz * CS;
    if (d.op) s.meshes.push(this.makeMesh(d.op, this.matOp, x, y, z));
    if (d.cut) s.meshes.push(this.makeMesh(d.cut, this.matCut, x, y, z));
    if (d.wat) { const m = this.makeMesh(d.wat, this.matWat, x, y, z); m.renderOrder = 2; s.meshes.push(m); }
    s.cx = cx; s.cz = cz;
  },
  updateChunks(px, pz, force) {
    const pcx = Math.floor(px / CS), pcz = Math.floor(pz / CS);
    const t0 = performance.now();
    const budget = force ? 1e9 : this.buildBudget;
    const rc = Math.ceil(this.rd / CS) + 1;
    // 1. Geänderte Chunks in der Nähe sofort
    if (World.dirty.size) {
      for (const key of World.dirty) {
        const cy = key % NCY, rest = (key - cy) / NCY, cx = rest % NCX, cz = (rest - cx) / NCX;
        if (Math.abs(cx - pcx) > rc || Math.abs(cz - pcz) > rc) { World.dirty.delete(key); if (this.sections.has(key)) { this.disposeSection(this.sections.get(key)); this.sections.delete(key); } continue; }
        if (!this.sections.has(key)) { World.dirty.delete(key); continue; }
        this.buildKey(key); World.dirty.delete(key);
        if (performance.now() - t0 > budget * 1.5) break;
      }
    }
    // 2. Neue Chunks nach Entfernung
    for (const [dx, dz] of this.spiral) {
      const cx = pcx + dx, cz = pcz + dz;
      if (cx < 0 || cz < 0 || cx >= NCX || cz >= NCZ) continue;
      let over = false;
      for (let cy = 0; cy < NCY; cy++) {
        const key = (cz * NCX + cx) * NCY + cy;
        if (!this.sections.has(key)) { this.buildKey(key); if (performance.now() - t0 > budget) { over = true; break; } }
      }
      if (over) break;
    }
    // 3. Weit entfernte entsorgen
    if ((this._gc = (this._gc || 0) + 1) % 60 === 0) {
      for (const [key, s] of this.sections) if (Math.abs(s.cx - pcx) > rc + 1 || Math.abs(s.cz - pcz) > rc + 1) { this.disposeSection(s); this.sections.delete(key); }
    }
  },
  pendingNear(px, pz) {
    const pcx = Math.floor(px / CS), pcz = Math.floor(pz / CS);
    let n = 0, tot = 0;
    for (const [dx, dz, d2] of this.spiral) { if (d2 > 9) break; const cx = pcx + dx, cz = pcz + dz; if (cx < 0 || cz < 0 || cx >= NCX || cz >= NCZ) continue; tot++; if (!this.sections.has((cz * NCX + cx) * NCY)) n++; }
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
    this.hemi.intensity = 0.3 + day * 0.8 * wd; this.hemi.color.copy(sk);
    this.sun.intensity = day * 1.3 * wd; this.sun.position.copy(camPos).addScaledVector(sd, 50); this.sun.target.position.copy(camPos);
    this.sky.position.copy(camPos);
    if (this.grade) this.grade.uniforms.uWarm.value = dusk;
    this.shadowStrength = THREE.MathUtils.clamp(sd.y * 4, 0, 1) * (1 - weatherDark * 0.9);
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
    if ((this.shadowFrame++ % 4) && !moved) return;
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
    r.setRenderTarget(prevT);
    this.scene.overrideMaterial = null;
    this._lastSC = (this._lastSC || new THREE.Vector3()).copy(camPos);
  },
  render(dt, camPos) {
    this.uniforms.uTime.value += dt; this.skyU.uTime.value = this.uniforms.uTime.value; if (this.look) this.look.uniforms.uTime.value = this.uniforms.uTime.value;
    // Fackeln flackern leicht
    const tt = this.uniforms.uTime.value, fl = 0.95 + Math.sin(tt * 9.1) * 0.02 + Math.sin(tt * 23.7) * 0.015 + Math.sin(tt * 4.3) * 0.015;
    this.uniforms.uTorch.value.setRGB(1.3 * fl, 0.82 * fl, 0.45 * fl);
    if (this.clouds) {
      const off = (this.uniforms.uTime.value * 1.2) % 192 - 96;
      this.clouds.position.set(WX / 2 + off, 132, WZ / 2);
      this.clouds.material.color.copy(this.skyU.uHorizon.value).lerp(this.uniforms.uSkyCol.value, 0.5).multiplyScalar(0.92);
    }
    this.renderShadows(camPos);
    this.composer.render();
  },
};
void WX; void WY; void WZ;
