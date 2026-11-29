import * as THREE from 'three';
import { productGeo, productMat, buildItemMesh, displaySlots, treeParts } from './items.js';
export { productGeo, productMat, buildItemMesh, displaySlots, treeParts };
import { mat, box, cyl, mesh, boxGeo, cylGeo, canvasTex, TEX, pick, rand } from './core.js';
import { PRODUCTS, PRODUCT_BY_ID } from './data.js';

// ---------------------------------------------------------------- ürün küçük resimleri (UI ikonları)
export const thumbs = {};
export function makeThumbs(renderer) {
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8899aa, 1.6));
  const dl = new THREE.DirectionalLight(0xffffff, 2.2); dl.position.set(2, 3, 4); scene.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.01, 10);
  const rt = new THREE.WebGLRenderTarget(128, 128); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const buf = new Uint8Array(128 * 128 * 4);
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const prevTarget = renderer.getRenderTarget(), prevTM = renderer.toneMapping;
  renderer.toneMapping = THREE.NoToneMapping;
  for (const p of PRODUCTS) {
    const geo = productGeo(p.id); const grp = new THREE.Group();
    const bb = geo.boundingBox; const size = bb.getSize(new THREE.Vector3());
    const offs = [[-0.6, 0, 0], [0.6, 0, 0], [0, 0, -0.5]];
    const items = p.shape === 'fruit' || p.shape === 'ring' ? [[0, 0, 0], [-0.9, 0, 0.2], [0.9, 0, 0.2], [0, 0.9, -0.3]] : [[0, 0, 0]];
    items.forEach(([dx, dy, dz]) => { const m = new THREE.Mesh(geo, productMat); m.position.set(dx * size.x, dy * size.y * 0.8, dz * size.z); grp.add(m); });
    grp.rotation.y = -0.5; scene.add(grp);
    const bb2 = new THREE.Box3().setFromObject(grp); const ctr = bb2.getCenter(new THREE.Vector3()); const r = bb2.getSize(new THREE.Vector3()).length() * 0.5;
    const dist = r / Math.sin(15 * Math.PI / 180) * 1.05;
    cam.position.set(ctr.x + dist * 0.35, ctr.y + dist * 0.35, ctr.z + dist * 0.87); cam.lookAt(ctr);
    renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, cam);
    renderer.readRenderTargetPixels(rt, 0, 0, 128, 128, buf);
    const img = g.createImageData(128, 128);
    for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) { const s = ((127 - y) * 128 + x) * 4, d = (y * 128 + x) * 4; for (let k = 0; k < 4; k++) img.data[d + k] = buf[s + k]; }
    g.clearRect(0, 0, 128, 128); g.putImageData(img, 0, 0);
    thumbs[p.id] = c.toDataURL();
    scene.remove(grp);
  }
  renderer.setRenderTarget(prevTarget); renderer.toneMapping = prevTM; renderer.setClearColor(0x000000, 1);
  rt.dispose();
}

// ================================================================ insan
const skinTones = [0xf1c7a0, 0xe0ac7e, 0xc68b5e, 0x8d5a3b, 0xf6d6b8, 0xa86f4c];
const topColors = [0xe85d75, 0x4f8ef7, 0xf2b134, 0x7ac27a, 0x9b6fd1, 0x3fb8af, 0xff8c5a, 0x5c6bc0, 0xef6c9e, 0xe9e4da, 0x2f3540, 0x9a3b2e];
const pantsColors = [0x34495e, 0x2c3e50, 0x6d4c41, 0x455a64, 0x1f2a44, 0x7b6f5c, 0x3b3b3b, 0x8a8fa0];
const hairColors = [0x2b1d14, 0x4a3020, 0x8a5a2c, 0xd9b36c, 0x161616, 0x9c9c9c, 0x6b2f1a];
const capsule = (r, l) => new THREE.CapsuleGeometry(r, l, 4, 10);
export function makePerson({ top, pants, skin, hair, staff, cap } = {}) {
  const g = new THREE.Group();
  const sk = mat(skin ?? pick(skinTones), { roughness: 0.6 }), tp = mat(top ?? pick(topColors), { roughness: 0.8 }), pa = mat(pants ?? pick(pantsColors), { roughness: 0.85 });
  const shoe = mat(0x23252a);
  const legL = new THREE.Group(), legR = new THREE.Group();
  legL.position.set(-0.1, 0.86, 0); legR.position.set(0.1, 0.86, 0);
  legL.add(mesh(capsule(0.075, 0.62), pa, 0, -0.42, 0)); legR.add(mesh(capsule(0.075, 0.62), pa, 0, -0.42, 0));
  legL.add(box(0.12, 0.08, 0.24, shoe, 0, -0.82, 0.04)); legR.add(box(0.12, 0.08, 0.24, shoe, 0, -0.82, 0.04));
  g.add(legL, legR);
  const torso = mesh(capsule(0.19, 0.38), tp, 0, 1.18, 0); torso.scale.set(1.05, 1, 0.72); g.add(torso);
  const armL = new THREE.Group(), armR = new THREE.Group();
  armL.position.set(-0.27, 1.42, 0); armR.position.set(0.27, 1.42, 0);
  for (const a of [armL, armR]) { a.add(mesh(capsule(0.06, 0.44), tp, 0, -0.27, 0)); a.add(mesh(new THREE.SphereGeometry(0.055, 8, 6), sk, 0, -0.56, 0)); }
  g.add(armL, armR);
  g.add(mesh(cylGeo(0.06, 0.07, 0.08, 10), sk, 0, 1.52, 0));
  const head = mesh(new THREE.SphereGeometry(0.13, 16, 12), sk, 0, 1.68, 0); head.scale.set(1, 1.1, 1.02); g.add(head);
  const hm = mat(hair ?? pick(hairColors), { roughness: 0.9 });
  const hairM = mesh(new THREE.SphereGeometry(0.136, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), hm, 0, 1.7, -0.01); hairM.scale.set(1, 1.1, 1.05); g.add(hairM);
  if (Math.random() < 0.35 && !staff) { const pony = mesh(capsule(0.05, 0.12), hm, 0, 1.62, -0.14); pony.rotation.x = 0.4; g.add(pony); }
  if (cap) { g.add(mesh(cylGeo(0.14, 0.14, 0.07, 16), mat(cap), 0, 1.8, 0)); g.add(box(0.18, 0.02, 0.14, mat(cap), 0, 1.77, 0.14)); }
  if (staff) { g.add(box(0.08, 0.05, 0.01, mat(0xffffff), 0.1, 1.33, 0.14, false)); const ap = box(0.3, 0.5, 0.02, mat(staff), 0, 1.08, 0.14, false); g.add(ap); }
  const eye = mat(0x1d1d24);
  g.add(mesh(new THREE.SphereGeometry(0.018, 6, 6), eye, -0.045, 1.7, 0.12, false), mesh(new THREE.SphereGeometry(0.018, 6, 6), eye, 0.045, 1.7, 0.12, false));
  // sepet / koli tutma noktası
  const hold = new THREE.Group(); hold.position.set(0, 1.0, 0.32); g.add(hold);
  g.userData = { legL, legR, armL, armR, hold, phase: Math.random() * 6 };
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}
export function animatePerson(m, moving, dt, carrying, speedMul = 1) {
  const u = m.userData;
  if (moving) u.phase += dt * 8.5 * speedMul;
  const target = moving ? Math.sin(u.phase) * 0.55 : 0;
  u.legL.rotation.x += (target - u.legL.rotation.x) * Math.min(1, dt * 14);
  u.legR.rotation.x = -u.legL.rotation.x;
  if (carrying) { u.armL.rotation.x = u.armR.rotation.x = -1.1; u.armL.rotation.z = 0.15; u.armR.rotation.z = -0.15; }
  else { u.armL.rotation.x = -u.legL.rotation.x * 0.8; u.armR.rotation.x = u.legL.rotation.x * 0.8; u.armL.rotation.z = u.armR.rotation.z = 0; }
}
export function makeBasket() {
  const g = new THREE.Group(); const m = mat(0xd23c3c, { roughness: 0.6 });
  g.add(box(0.36, 0.2, 0.24, m, 0, 0, 0)); g.add(box(0.02, 0.16, 0.02, mat(0x2c3038), 0, 0.17, 0));
  return g;
}
export function makeCarton() {
  const g = new THREE.Group(); g.add(mesh(boxGeo(0.44, 0.38, 0.44), new THREE.MeshStandardMaterial({ map: TEX.cardboard, roughness: 0.85 }), 0, 0.05, 0)); return g;
}
export function makeLitter() {
  const g = new THREE.Group();
  const t = Math.random();
  if (t < 0.4) { const c = mesh(cylGeo(0.035, 0.03, 0.1, 10), mat(0xffffff), 0, 0.035, 0); c.rotation.z = Math.PI / 2; g.add(c); }
  else if (t < 0.7) g.add(mesh(new THREE.IcosahedronGeometry(0.06, 0), mat(0xe9e4d6, { roughness: 1 }), 0, 0.05, 0));
  else { const s = mesh(new THREE.PlaneGeometry(0.4, 0.4), mat(0x6b4a2a, { transparent: true, opacity: 0.55, roughness: 0.2 }), 0, 0.03, 0, false); s.rotation.x = -Math.PI / 2; g.add(s); }
  g.rotation.y = rand(0, 6); return g;
}

// ================================================================ araçlar
function carBody(len, wid, h, color, cabin = true) {
  const g = new THREE.Group();
  const shape = new THREE.Shape();
  const L = len / 2;
  shape.moveTo(-L, 0.3); shape.lineTo(-L, 0.75); shape.quadraticCurveTo(-L + 0.05, 0.85, -L + 0.3, 0.85);
  if (cabin) { shape.lineTo(-L + 1.0, 0.88); shape.lineTo(-L + 1.5, h); shape.lineTo(L - 1.3, h); shape.lineTo(L - 0.75, 0.9); }
  shape.lineTo(L - 0.15, 0.82); shape.quadraticCurveTo(L, 0.78, L, 0.55); shape.lineTo(L, 0.3); shape.lineTo(-L, 0.3);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: wid, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2 });
  geo.translate(0, 0, -wid / 2);
  const paint = new THREE.MeshPhysicalMaterial({ color, roughness: 0.3, metalness: 0.4, clearcoat: 1, clearcoatRoughness: 0.15 });
  g.add(mesh(geo, paint));
  if (cabin) {
    const gl = new THREE.Shape(); gl.moveTo(-L + 1.08, 0.9); gl.lineTo(-L + 1.52, h - 0.06); gl.lineTo(L - 1.33, h - 0.06); gl.lineTo(L - 0.82, 0.92); gl.lineTo(-L + 1.08, 0.9);
    const gg = new THREE.ExtrudeGeometry(gl, { depth: wid + 0.08, bevelEnabled: false }); gg.translate(0, 0, -(wid + 0.08) / 2);
    g.add(mesh(gg, mat(0x1d2633, { roughness: 0.1, metalness: 0.6 }), 0, 0, 0, false));
  }
  const tire = mat(0x18191c, { roughness: 0.9 }), rim = mat(0xc0c4ca, { metalness: 0.8, roughness: 0.3 });
  for (const sx of [-L + 0.65, L - 0.65]) for (const sz of [-1, 1]) {
    const w = mesh(cylGeo(0.33, 0.33, 0.24, 18), tire, sx, 0.33, sz * (wid / 2)); w.rotation.x = Math.PI / 2; g.add(w);
    const r = mesh(cylGeo(0.18, 0.18, 0.25, 12), rim, sx, 0.33, sz * (wid / 2)); r.rotation.x = Math.PI / 2; g.add(r);
  }
  g.add(box(0.05, 0.12, 0.3, mat(0xfff7d6, { emissive: 0xfff2c0, emissiveIntensity: 0.6 }), L + 0.02, 0.65, -wid / 2 + 0.25, false));
  g.add(box(0.05, 0.12, 0.3, mat(0xfff7d6, { emissive: 0xfff2c0, emissiveIntensity: 0.6 }), L + 0.02, 0.65, wid / 2 - 0.25, false));
  g.add(box(0.05, 0.1, 0.25, mat(0xc22, { emissive: 0xa00, emissiveIntensity: 0.5 }), -L - 0.02, 0.7, -wid / 2 + 0.25, false));
  g.add(box(0.05, 0.1, 0.25, mat(0xc22, { emissive: 0xa00, emissiveIntensity: 0.5 }), -L - 0.02, 0.7, wid / 2 - 0.25, false));
  return g;
}
const carColors = [0xc0392b, 0x2c3e50, 0xecf0f1, 0x7f8c8d, 0x1f4e79, 0x111111, 0xd4ac0d, 0x6c3483, 0x1e8449, 0xb8c2cc];
export function makeCar() { return carBody(rand(3.9, 4.5), 1.7, 1.42, pick(carColors)); }
function logoTex(sub) {
  return canvasTex(512, 256, (c) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, 512, 256);
    c.fillStyle = '#ff7a45'; c.fillRect(0, 196, 512, 60);
    c.fillStyle = '#ff7a45'; c.font = '900 72px sans-serif'; c.textAlign = 'center'; c.fillText('MAHALLE', 256, 100);
    c.fillStyle = '#2b2a33'; c.font = '800 46px sans-serif'; c.fillText(sub, 256, 160);
  });
}
export function makeVan() {
  const g = new THREE.Group();
  const body = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.35, metalness: 0.2, clearcoat: 0.8 });
  const L = 5.0, Wd = 2.0;
  g.add(box(L - 1.1, 2.0, Wd, body, -0.55, 1.4, 0));
  const nose = new THREE.Shape(); nose.moveTo(0, 0.4); nose.lineTo(0, 2.4); nose.lineTo(0.5, 2.4); nose.lineTo(1.1, 1.3); nose.lineTo(1.1, 0.4);
  const ng = new THREE.ExtrudeGeometry(nose, { depth: Wd, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 }); ng.translate(L / 2 - 1.1, 0, -Wd / 2);
  g.add(mesh(ng, body));
  const gl = new THREE.Shape(); gl.moveTo(0.05, 1.45); gl.lineTo(0.05, 2.3); gl.lineTo(0.48, 2.3); gl.lineTo(0.98, 1.45);
  const gg = new THREE.ExtrudeGeometry(gl, { depth: Wd + 0.1, bevelEnabled: false }); gg.translate(L / 2 - 1.1, 0, -(Wd + 0.1) / 2);
  g.add(mesh(gg, mat(0x1d2633, { roughness: 0.1, metalness: 0.6 }), 0, 0, 0, false));
  g.add(box(L, 0.25, Wd + 0.02, mat(0xff7a45), 0, 0.55, 0));
  const lm = new THREE.MeshStandardMaterial({ map: logoTex('MİNİBÜS'), roughness: 0.5 });
  const side = mesh(new THREE.PlaneGeometry(3.4, 1.5), lm, -0.6, 1.6, Wd / 2 + 0.01, false); g.add(side);
  const side2 = side.clone(); side2.position.z = -Wd / 2 - 0.01; side2.rotation.y = Math.PI; g.add(side2);
  addWheels(g, [-1.6, 1.5], Wd);
  const cargo = new THREE.Group(); g.add(cargo); g.userData.cargo = cargo;
  return g;
}
export function makeTruck(sub = 'TOPTAN GIDA') {
  const g = new THREE.Group();
  const body = mat(0xf3f3f1, { roughness: 0.5 });
  g.add(box(5.2, 2.6, 2.3, body, -1.0, 1.95, 0));
  g.add(box(1.8, 2.0, 2.2, mat(0x2a5bb8, { roughness: 0.4, metalness: 0.3 }), 2.6, 1.5, 0));
  g.add(box(0.05, 0.8, 1.9, mat(0x1d2633, { roughness: 0.1, metalness: 0.6 }), 3.51, 1.9, 0, false));
  g.add(box(7.3, 0.3, 2.3, mat(0x2c3038), -0.15, 0.55, 0));
  const lm = new THREE.MeshStandardMaterial({ map: logoTex(sub), roughness: 0.5 });
  const side = mesh(new THREE.PlaneGeometry(4.6, 2.0), lm, -1.0, 2.0, 1.16, false); g.add(side);
  const side2 = side.clone(); side2.position.z = -1.16; side2.rotation.y = Math.PI; g.add(side2);
  addWheels(g, [-2.6, -1.6, 2.6], 2.2, 0.45);
  return g;
}
function addWheels(g, xs, wid, r = 0.38) {
  const tire = mat(0x18191c, { roughness: 0.9 }), rim = mat(0xc0c4ca, { metalness: 0.8, roughness: 0.3 });
  for (const sx of xs) for (const sz of [-1, 1]) {
    const w = mesh(cylGeo(r, r, 0.28, 18), tire, sx, r, sz * (wid / 2)); w.rotation.x = Math.PI / 2; g.add(w);
    const rr = mesh(cylGeo(r * 0.55, r * 0.55, 0.29, 12), rim, sx, r, sz * (wid / 2)); rr.rotation.x = Math.PI / 2; g.add(rr);
  }
}
