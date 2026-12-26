// ============================================================
//  PECKVENTURE 3D – Menü-Kulisse: Specht am Baum in der Abendsonne
// ============================================================
import * as THREE from 'three';
import { texCanvas } from './textures.js';
import { Photos } from './photopack.js';
import { buildWoodpecker } from './models.js';

const menuTex = [];
function paint(t, name) {
  const ph = Photos.on && Photos.ready;
  t.dispose(); t.image = ph ? Photos.canvas(name) : texCanvas(name);
  t.magFilter = ph ? THREE.LinearFilter : THREE.NearestFilter; t.minFilter = ph ? THREE.LinearMipmapLinearFilter : THREE.NearestFilter; t.generateMipmaps = ph; t.anisotropy = ph ? 8 : 1; t.needsUpdate = true;
}
function tex(name) { const t = new THREE.CanvasTexture(texCanvas(name)); paint(t, name); t.colorSpace = THREE.SRGBColorSpace; menuTex.push([t, name]); return t; }
// Texturpaket gewechselt: Menü-Szene neu bemalen
export function refreshMenuTextures() { for (const [t, name] of menuTex) paint(t, name); }

export const Menu3D = {
  scene: null, t: 0, pecker: null,
  build(skyMesh) {
    const s = this.scene = new THREE.Scene();
    s.fog = new THREE.Fog(0xf0a070, 18, 60);
    const g = new THREE.BoxGeometry(1, 1, 1);
    const grassM = [tex('grass_side'), tex('grass_side'), tex('grass_top'), tex('dirt'), tex('grass_side'), tex('grass_side')].map(m => new THREE.MeshLambertMaterial({ map: m }));
    const barkM = [tex('oak_side'), tex('oak_side'), tex('oak_top'), tex('oak_top'), tex('oak_side'), tex('oak_side')].map(m => new THREE.MeshLambertMaterial({ map: m }));
    const leafT = tex('leaves'), autumnT = tex('autumnleaf');
    const leafM = new THREE.MeshLambertMaterial({ map: leafT, alphaTest: 0.5, side: THREE.DoubleSide });
    const autM = new THREE.MeshLambertMaterial({ map: autumnT, alphaTest: 0.5, side: THREE.DoubleSide });
    const add = (mat, list) => { const m = new THREE.InstancedMesh(g, mat, list.length); const M = new THREE.Matrix4(); list.forEach((p, i) => { M.makeTranslation(p[0] + 0.5, p[1] + 0.5, p[2] + 0.5); m.setMatrixAt(i, M); }); s.add(m); return m; };
    const ground = [], trunk = [], leaves = [], aut = [];
    const H = (x, z) => Math.round(Math.sin(x * 0.3) * 0.8 + Math.cos(z * 0.25) * 0.8 + Math.sin((x + z) * 0.15) * 1.2);
    for (let z = -22; z <= 22; z++) for (let x = -22; x <= 22; x++) { if (x * x + z * z > 22 * 22) continue; const h = H(x, z); ground.push([x, h, z]); ground.push([x, h - 1, z]); }
    const tree = (tx, tz, h, rad, list) => {
      const b = H(tx, tz) + 1;
      for (let y = 0; y < h; y++) trunk.push([tx, b + y, tz]);
      for (let y = -rad; y <= rad; y++) for (let z = -rad; z <= rad; z++) for (let x = -rad; x <= rad; x++) if (x * x + y * y * 1.4 + z * z < rad * rad + 1 && Math.random() > 0.12) list.push([tx + x, b + h + y, tz + z]);
    };
    tree(0, 0, 9, 4, leaves);
    tree(-9, 6, 6, 3, aut); tree(8, -7, 7, 3, leaves); tree(11, 9, 5, 3, aut); tree(-12, -9, 8, 3, leaves); tree(-4, 14, 6, 3, leaves); tree(15, 0, 6, 3, aut);
    add(grassM, ground); add(barkM, trunk); add(leafM, leaves); add(autM, aut);
    // abstehende Blattbüschel rund um die Kronen
    const cg = new THREE.PlaneGeometry(1.9, 1.9), E = new THREE.Euler(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S1 = new THREE.Vector3(1, 1, 1);
    for (const [mat, list] of [[leafM, leaves], [autM, aut]]) {
      const set = new Set(list.map(q => q.join())), rim = list.filter(q => [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].some(d => !set.has([q[0] + d[0], q[1] + d[1], q[2] + d[2]].join())));
      const im = new THREE.InstancedMesh(cg, mat, rim.length * 2), M = new THREE.Matrix4();
      rim.forEach((q, i) => { const a = Math.random() * 6.28; for (let k = 0; k < 2; k++) { E.set((Math.random() - 0.5) * 0.7, a + k * 1.57, Math.random() * 6.28); M.compose(V.set(q[0] + 0.5, q[1] + 0.5, q[2] + 0.5), Q.setFromEuler(E), S1); im.setMatrixAt(i * 2 + k, M); } });
      s.add(im);
    }
    // Gras-Halme
    const grassT = tex('tallgrass'), flowerT = tex('flower');
    const pg = new THREE.PlaneGeometry(1, 1);
    for (let i = 0; i < 340; i++) {
      const x = (Math.random() - 0.5) * 40, z = (Math.random() - 0.5) * 40; if (x * x + z * z > 400 || (Math.abs(x) < 1.5 && Math.abs(z) < 1.5)) continue;
      const m = new THREE.Mesh(pg, new THREE.MeshLambertMaterial({ map: Math.random() < 0.2 ? flowerT : grassT, alphaTest: 0.5, side: THREE.DoubleSide }));
      m.position.set(x, H(Math.round(x), Math.round(z)) + 1.5, z); m.rotation.y = Math.random() * 3;
      const m2 = m.clone(); m2.rotation.y += Math.PI / 2; s.add(m); s.add(m2);
    }
    // Specht am Stamm
    const P = this.pecker = buildWoodpecker();
    this.base = H(0, 0);
    P.root.position.set(0.5, this.base + 4.2, 1.0 + 0.22);
    P.root.rotation.y = Math.PI;
    s.add(P.root);
    // Licht: warme Abendsonne
    s.add(new THREE.HemisphereLight(0xffe0c4, 0x7a5a44, 2.7));
    const sun = new THREE.DirectionalLight(0xffb880, 5.2); sun.position.set(-20, 14, 18); s.add(sun);
    this.sky = skyMesh;
    // Blätter, die fallen
    this.leaves = [];
    const lg = new THREE.PlaneGeometry(0.18, 0.18);
    for (let i = 0; i < 40; i++) {
      const m = new THREE.Mesh(lg, new THREE.MeshLambertMaterial({ color: Math.random() < 0.5 ? 0xd8742a : 0x6fae3e, side: THREE.DoubleSide }));
      m.position.set((Math.random() - 0.5) * 16, Math.random() * 14, (Math.random() - 0.5) * 16); s.add(m); this.leaves.push(m);
    }
  },
  update(cam, dt) {
    this.t += dt;
    // langsamer Schwenk vor dem Specht, er bleibt immer im Bild (rechts von der Mitte, links ist das Menü)
    const a = 0.55 + Math.sin(this.t * 0.07) * 0.55, r = 4.6 + Math.sin(this.t * 0.05) * 0.6, b = this.base;
    cam.position.set(0.5 + Math.sin(a) * r, b + 5.3 + Math.sin(this.t * 0.13) * 0.25, 1.2 + Math.cos(a) * r);
    cam.lookAt(0.5 - Math.cos(a) * 1.3, b + 4.75, 1.2 + Math.sin(a) * 1.3);
    const p = this.pecker.p, k = this.t * 1.0;
    // am Stamm: hochrutschen, picken
    p.body.rotation.x = -1.25; p.body.position.set(0, 0.24, -0.02);
    p.tail.rotation.x = 0.35; p.legL.rotation.x = p.legR.rotation.x = -1.3;
    const peck = (k % 3) < 0.9 ? Math.abs(Math.sin(k * 16)) : 0;
    p.head.rotation.x = 1.15 - peck * 0.5; p.head.position.z = 0.2 + peck * 0.06;
    // kleine Kletter-Hüpfer am Stamm
    const hop = (k % 6) > 5.4 ? Math.sin(((k % 6) - 5.4) / 0.6 * Math.PI) * 0.12 : 0;
    this.pecker.root.position.y = this.base + 4.2 + hop;
    for (const m of this.pecker.mats) { if (!m.userData.glow) { m.color.copy(m.userData.base); m.emissive.setRGB(0, 0, 0); } }
    for (const l of this.leaves) {
      l.position.y -= dt * 0.8; l.position.x += Math.sin(this.t + l.id) * dt * 0.5; l.rotation.x += dt * 2; l.rotation.z += dt;
      if (l.position.y < 0) { l.position.y = 12; l.position.x = (Math.random() - 0.5) * 16; l.position.z = (Math.random() - 0.5) * 16; }
    }
    return peck > 0.95;
  },
};
