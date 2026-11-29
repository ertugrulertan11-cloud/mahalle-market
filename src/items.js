import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mat, box, cyl, mesh, boxGeo, cylGeo, canvasTex, TEX, pick, rand } from './core.js';
import { PRODUCT_BY_ID, WALL_H } from './data.js';

// ================================================================ ürün geometrileri (tek parça, köşe renkli)
function colored(geo, color) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const c = new THREE.Color(color); const n = g.attributes.position.count; const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  if (g.attributes.uv) g.deleteAttribute('uv');
  if (g.attributes.uv1) g.deleteAttribute('uv1');
  return g;
}
const T = (geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => {
  geo.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz)));
  return geo;
};
const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const Cy = (rt, rb, h, s = 14) => new THREE.CylinderGeometry(rt, rb, h, s);
const Sp = (r, a = 12, b = 10) => new THREE.SphereGeometry(r, a, b);
const productGeoCache = new Map();
export function productGeo(pid) {
  if (productGeoCache.has(pid)) return productGeoCache.get(pid);
  const p = PRODUCT_BY_ID[pid]; const a = p.c1, b = p.c2;
  const parts = []; const add = (geo, color) => parts.push(colored(geo, color));
  const dark = 0x1d2027, grey = 0x9aa1ab, tire = 0x18191c;
  switch (p.shape) {
    case 'box': add(T(B(0.13, 0.2, 0.06), 0, 0.1), a); add(T(B(0.132, 0.06, 0.062), 0, 0.12), b); break;
    case 'bag': add(T(Cy(0.075, 0.08, 0.2, 8), 0, 0.1, 0, 0, 0, 0, 1, 1, 0.45), a); add(T(B(0.15, 0.025, 0.02), 0, 0.205), b); add(T(B(0.09, 0.07, 0.072), 0, 0.09), b); break;
    case 'bottle': add(T(Cy(0.038, 0.04, 0.2, 12), 0, 0.1), a); add(T(Cy(0.016, 0.034, 0.06, 12), 0, 0.23), a); add(T(Cy(0.017, 0.017, 0.025, 10), 0, 0.27), b); add(T(Cy(0.041, 0.041, 0.07, 12), 0, 0.1), b); break;
    case 'can': add(T(Cy(0.033, 0.033, 0.12, 14), 0, 0.06), a); add(T(Cy(0.03, 0.033, 0.01, 14), 0, 0.125), 0xcfd3d8); add(T(Cy(0.0335, 0.0335, 0.03, 14), 0, 0.07), b); break;
    case 'carton': add(T(B(0.07, 0.17, 0.07), 0, 0.085), a); add(T(Cy(0.0, 0.05, 0.04, 4, 1), 0, 0.19, 0, 0, Math.PI / 4), a); add(T(B(0.072, 0.06, 0.072), 0, 0.09), b); break;
    case 'tub': add(T(Cy(0.06, 0.05, 0.08, 16), 0, 0.04), a); add(T(Cy(0.063, 0.063, 0.012, 16), 0, 0.085), b); break;
    case 'jar': add(T(Cy(0.045, 0.045, 0.13, 14), 0, 0.065), a); add(T(Cy(0.042, 0.042, 0.03, 14), 0, 0.145), b); add(T(Cy(0.046, 0.046, 0.05, 14), 0, 0.07), b); break;
    case 'jug': add(T(B(0.12, 0.2, 0.08), 0, 0.1), a); add(T(Cy(0.02, 0.02, 0.03, 10), -0.03, 0.215), b); add(T(new THREE.TorusGeometry(0.03, 0.01, 6, 10), 0.03, 0.2, 0, 0, Math.PI / 2), a); add(T(B(0.1, 0.08, 0.082), 0, 0.1), b); break;
    case 'bar': add(T(B(0.16, 0.025, 0.07), 0, 0.013), a); add(T(B(0.05, 0.027, 0.072), 0.03, 0.013), b); break;
    case 'loaf': add(T(new THREE.CapsuleGeometry(0.055, 0.14, 4, 10), 0, 0.05, 0, 0, 0, Math.PI / 2, 1, 0.8, 1), a); add(T(B(0.15, 0.01, 0.03), 0, 0.093), b); break;
    case 'fruit': add(T(Sp(0.045), 0, 0.045), a); add(T(Cy(0.004, 0.004, 0.02, 4), 0, 0.095), b); break;
    case 'banana': add(T(new THREE.TorusGeometry(0.08, 0.018, 6, 12, Math.PI * 0.75), 0, 0.03, 0, Math.PI / 2, 0, 0.3), a); add(T(new THREE.TorusGeometry(0.08, 0.018, 6, 12, Math.PI * 0.75), 0.02, 0.05, 0.01, Math.PI / 2, 0, 0.5), a); break;
    case 'ring': add(T(new THREE.TorusGeometry(0.06, 0.018, 8, 18), 0, 0.018, 0, Math.PI / 2), a); break;
    case 'flatbox': add(T(B(0.2, 0.04, 0.2), 0, 0.02), a); add(T(B(0.12, 0.042, 0.12), 0, 0.02), b); break;
    case 'roll': add(T(Cy(0.05, 0.05, 0.2, 14), 0, 0.1), a); add(T(Cy(0.051, 0.051, 0.05, 14), 0, 0.1), b); break;
    case 'sausage': add(T(new THREE.CapsuleGeometry(0.025, 0.2, 4, 8), 0, 0.025, 0, 0, 0, Math.PI / 2), a); add(T(Cy(0.027, 0.027, 0.02, 8), 0.09, 0.025, 0, 0, 0, Math.PI / 2), b); break;
    case 'book': add(T(B(0.035, 0.21, 0.15), 0, 0.105), a); add(T(B(0.03, 0.2, 0.002), 0, 0.105, 0.075), b); break;
    case 'notebook': add(T(B(0.02, 0.21, 0.15), 0, 0.105), a); add(T(B(0.022, 0.03, 0.152), 0, 0.17), b); break;
    case 'shirt': add(T(B(0.36, 0.48, 0.03), 0, 0.24), a); add(T(B(0.12, 0.16, 0.03), -0.22, 0.38, 0, 0, 0, 0.5), a); add(T(B(0.12, 0.16, 0.03), 0.22, 0.38, 0, 0, 0, -0.5), a); add(T(B(0.1, 0.03, 0.032), 0, 0.46), b); add(T(B(0.02, 0.08, 0.01), 0, 0.53), grey); break;
    case 'jeans': add(T(B(0.32, 0.12, 0.04), 0, 0.62), a); add(T(B(0.14, 0.58, 0.04), -0.085, 0.29), a); add(T(B(0.14, 0.58, 0.04), 0.085, 0.29), a); add(T(B(0.32, 0.02, 0.042), 0, 0.66), b); add(T(B(0.02, 0.06, 0.01), 0, 0.71), grey); break;
    case 'jacket': add(T(B(0.42, 0.56, 0.08), 0, 0.28), a); add(T(B(0.12, 0.5, 0.08), -0.27, 0.27), a); add(T(B(0.12, 0.5, 0.08), 0.27, 0.27), a); add(T(B(0.02, 0.5, 0.085), 0, 0.28), b); add(T(B(0.2, 0.08, 0.1), 0, 0.57), a); break;
    case 'shoe': add(T(B(0.11, 0.06, 0.27), 0, 0.05), a); add(T(B(0.1, 0.08, 0.12), 0, 0.1, -0.07), a); add(T(B(0.12, 0.025, 0.28), 0, 0.012), b); break;
    case 'plush': add(T(Sp(0.09), 0, 0.09), a); add(T(Sp(0.065), 0, 0.22), a); add(T(Sp(0.025, 8, 6), -0.05, 0.28), a); add(T(Sp(0.025, 8, 6), 0.05, 0.28), a); add(T(Sp(0.03, 8, 6), 0, 0.21, 0.055), b); add(T(Sp(0.03, 8, 6), -0.08, 0.04, 0.04), a); add(T(Sp(0.03, 8, 6), 0.08, 0.04, 0.04), a); break;
    case 'toycar': add(T(B(0.12, 0.04, 0.22), 0, 0.04), a); add(T(B(0.1, 0.04, 0.1), 0, 0.08, -0.01), b); for (const [x, z] of [[-0.06, -0.07], [0.06, -0.07], [-0.06, 0.07], [0.06, 0.07]]) add(T(Cy(0.022, 0.022, 0.02, 10), x, 0.022, z, 0, 0, Math.PI / 2), tire); break;
    case 'headphones': add(T(new THREE.TorusGeometry(0.08, 0.012, 6, 16, Math.PI), 0, 0.09), a); add(T(Cy(0.04, 0.04, 0.03, 14), -0.08, 0.08, 0, 0, 0, Math.PI / 2), a); add(T(Cy(0.04, 0.04, 0.03, 14), 0.08, 0.08, 0, 0, 0, Math.PI / 2), a); add(T(Cy(0.03, 0.03, 0.032, 14), -0.08, 0.08, 0, 0, 0, Math.PI / 2), b); add(T(Cy(0.03, 0.03, 0.032, 14), 0.08, 0.08, 0, 0, 0, Math.PI / 2), b); break;
    case 'phone': add(T(B(0.075, 0.15, 0.01), 0, 0.1, 0, -0.25), a); add(T(B(0.066, 0.135, 0.002), 0, 0.1, 0.006, -0.25), b); add(T(B(0.06, 0.02, 0.06), 0, 0.01), 0xd8d8d8); break;
    case 'tablet': add(T(B(0.2, 0.27, 0.012), 0, 0.16, 0, -0.25), a); add(T(B(0.18, 0.25, 0.002), 0, 0.16, 0.007, -0.25), b); add(T(B(0.12, 0.025, 0.1), 0, 0.012), 0xd8d8d8); break;
    case 'laptop': add(T(B(0.34, 0.02, 0.24), 0, 0.01), a); add(T(B(0.34, 0.22, 0.012), 0, 0.12, -0.12, -0.3), a); add(T(B(0.31, 0.19, 0.002), 0, 0.12, -0.113, -0.3), 0x3a7bd5); add(T(B(0.3, 0.003, 0.12), 0, 0.021, 0.02), b); break;
    case 'tv': add(T(B(1.1, 0.64, 0.05), 0, 0.42), a); add(T(B(1.04, 0.58, 0.004), 0, 0.42, 0.027), b); add(T(B(0.06, 0.12, 0.04), 0, 0.06), a); add(T(B(0.34, 0.02, 0.2), 0, 0.01), a); break;
    case 'chair': add(T(B(0.44, 0.05, 0.42), 0, 0.45), a); add(T(B(0.44, 0.45, 0.04), 0, 0.7, -0.19), a); for (const [x, z] of [[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]]) add(T(B(0.035, 0.45, 0.035), x, 0.225, z), b); break;
    case 'table': add(T(B(1.2, 0.05, 0.8), 0, 0.74), a); for (const [x, z] of [[-0.54, -0.34], [0.54, -0.34], [-0.54, 0.34], [0.54, 0.34]]) add(T(B(0.06, 0.72, 0.06), x, 0.36, z), b); break;
    case 'sofa': add(T(B(1.8, 0.4, 0.8), 0, 0.3), a); add(T(B(1.8, 0.5, 0.18), 0, 0.65, -0.31), a); add(T(B(0.18, 0.3, 0.8), -0.81, 0.55), a); add(T(B(0.18, 0.3, 0.8), 0.81, 0.55), a); add(T(B(0.8, 0.12, 0.6), -0.4, 0.55, 0.05), a); add(T(B(0.8, 0.12, 0.6), 0.4, 0.55, 0.05), a); for (const x of [-0.8, 0.8]) for (const z of [-0.3, 0.3]) add(T(Cy(0.03, 0.03, 0.1, 8), x, 0.05, z), b); break;
    case 'microwave': add(T(B(0.5, 0.3, 0.38), 0, 0.15), a); add(T(B(0.3, 0.2, 0.005), -0.06, 0.15, 0.19), b); add(T(B(0.08, 0.22, 0.005), 0.18, 0.15, 0.19), grey); break;
    case 'washer': add(T(B(0.6, 0.85, 0.6), 0, 0.425), a); add(T(Cy(0.19, 0.19, 0.03, 20), 0, 0.42, 0.3, Math.PI / 2), grey); add(T(Cy(0.15, 0.15, 0.04, 20), 0, 0.42, 0.305, Math.PI / 2), b); add(T(B(0.58, 0.1, 0.02), 0, 0.78, 0.3), grey); break;
    case 'ball': add(T(new THREE.IcosahedronGeometry(0.11, 1), 0, 0.11), a); add(T(new THREE.IcosahedronGeometry(0.112, 0), 0, 0.11, 0, 0.3, 0.2), b); break;
    case 'racket': add(T(new THREE.TorusGeometry(0.12, 0.012, 6, 18), 0, 0.42, 0, 0, 0, 0, 0.8, 1.1, 1), a); add(T(B(0.18, 0.24, 0.002), 0, 0.42), 0xf2efe6); add(T(Cy(0.015, 0.018, 0.28, 8), 0, 0.14), b); break;
    case 'dumbbell': add(T(Cy(0.012, 0.012, 0.32, 8), 0, 0.06, 0, 0, 0, Math.PI / 2), b); add(T(Cy(0.06, 0.06, 0.06, 12), -0.12, 0.06, 0, 0, 0, Math.PI / 2), a); add(T(Cy(0.06, 0.06, 0.06, 12), 0.12, 0.06, 0, 0, 0, Math.PI / 2), a); break;
    case 'potplant': add(T(Cy(0.07, 0.055, 0.11, 12), 0, 0.055), a); add(T(Sp(0.08, 10, 8), 0, 0.17), 0x3f8f45); add(T(Sp(0.025, 6, 5), 0.04, 0.23, 0.03), b); add(T(Sp(0.025, 6, 5), -0.04, 0.22, -0.02), b); add(T(Sp(0.025, 6, 5), 0, 0.25, -0.04), b); break;
    case 'seeds': add(T(B(0.1, 0.15, 0.01), 0, 0.075), b); add(T(B(0.08, 0.07, 0.012), 0, 0.08), a); break;
    case 'bicycle': for (const z of [-0.5, 0.5]) add(T(new THREE.TorusGeometry(0.33, 0.025, 6, 22), 0, 0.33, z, 0, Math.PI / 2), tire); add(T(Cy(0.02, 0.02, 0.75, 6), 0, 0.5, 0, Math.PI / 2 - 0.3), a); add(T(Cy(0.02, 0.02, 0.55, 6), 0, 0.42, 0.18, 0.6), a); add(T(Cy(0.02, 0.02, 0.5, 6), 0, 0.45, -0.25, -0.4), a); add(T(B(0.1, 0.04, 0.2), 0, 0.78, -0.25), dark); add(T(B(0.5, 0.025, 0.025), 0, 0.82, 0.42), b); break;
    case 'scooter': add(T(B(0.16, 0.05, 0.8), 0, 0.12), a); for (const z of [-0.38, 0.38]) add(T(Cy(0.1, 0.1, 0.05, 14), 0, 0.1, z, 0, 0, Math.PI / 2), tire); add(T(Cy(0.02, 0.02, 0.95, 8), 0, 0.6, 0.38, -0.12), b); add(T(B(0.45, 0.03, 0.03), 0, 1.07, 0.44), dark); break;
    case 'auto': {
      add(T(B(1.8, 0.55, 4.3), 0, 0.6), a); add(T(B(1.6, 0.5, 2.2), 0, 1.12, -0.25), a); add(T(B(1.62, 0.38, 2.0), 0, 1.13, -0.25), b);
      for (const x of [-0.85, 0.85]) for (const z of [-1.4, 1.4]) add(T(Cy(0.34, 0.34, 0.24, 16), x, 0.34, z, 0, 0, Math.PI / 2), tire);
      add(T(B(1.5, 0.12, 0.05), 0, 0.68, 2.16), 0xfff2c0); break;
    }
    default: add(T(B(0.1, 0.15, 0.1), 0, 0.075), a);
  }
  const g = mergeGeometries(parts); g.computeBoundingBox(); g.computeVertexNormals();
  productGeoCache.set(pid, g); return g;
}
export const productMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.05 });

// ================================================================ ortak malzemeler
export const C = {
  white: () => mat(0xf3f3f1, { roughness: 0.5 }), metal: () => mat(0xb9bec6, { roughness: 0.35, metalness: 0.6 }),
  dark: () => mat(0x2c3038, { roughness: 0.5 }), wood: () => mat(0xa8774a, { roughness: 0.7 }), woodDark: () => mat(0x6f4a2c, { roughness: 0.7 }),
  accent: () => mat(0xff7a45, { roughness: 0.5 }), green: () => mat(0x2fb380, { roughness: 0.5 }), chrome: () => mat(0xd8dce2, { roughness: 0.2, metalness: 0.9 }),
  glass: () => new THREE.MeshPhysicalMaterial({ color: 0xdff2ff, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.22, depthWrite: false }),
};
const S = (y, x0, x1, z0, z1, extra = {}) => ({ y, x0, x1, z0, z1, ...extra });
function gondola(g, w, d, tint = 0xff7a45, levels = [0.16, 0.56, 0.96, 1.36], back = 0xf3f3f1) {
  const wm = mat(back, { roughness: 0.5 }), mm = C.metal(), tm = mat(tint, { roughness: 0.5 });
  g.add(box(w - 0.04, 0.12, d - 0.1, C.dark(), 0, 0.06, 0));
  g.add(box(w - 0.04, 1.75, 0.05, wm, 0, 0.95, -d / 2 + 0.12));
  for (const sx of [-1, 1]) g.add(box(0.05, 1.8, d - 0.12, wm, sx * (w / 2 - 0.045), 0.9, 0));
  const surfaces = [];
  levels.forEach(y => {
    g.add(box(w - 0.12, 0.03, d - 0.28, mm, 0, y, 0.02));
    g.add(box(w - 0.12, 0.05, 0.015, tm, 0, y + 0.01, d / 2 - 0.13, false));
    surfaces.push(S(y + 0.015, -w / 2 + 0.1, w / 2 - 0.1, -d / 2 + 0.2, d / 2 - 0.18));
  });
  g.add(box(w - 0.04, 0.22, 0.04, tm, 0, 1.9, -d / 2 + 0.12));
  return surfaces;
}
function fridgeBody(g, w, d, body, inner, frost) {
  g.add(box(w - 0.04, 2.05, 0.06, body, 0, 1.025, -d / 2 + 0.06));
  for (const sx of [-1, 1]) g.add(box(0.06, 2.05, d - 0.08, body, sx * (w / 2 - 0.05), 1.025, 0));
  g.add(box(w - 0.04, 0.18, d - 0.08, body, 0, 0.09, 0)); g.add(box(w - 0.04, 0.22, d - 0.08, body, 0, 1.97, 0));
  g.add(box(w - 0.16, 1.7, 0.02, inner, 0, 1.03, -d / 2 + 0.1, false));
  g.add(box(w - 0.1, 0.12, 0.02, mat(frost ? 0x4fb3ff : 0xff7a45), 0, 1.97, d / 2 - 0.03, false));
  const glass = frost ? new THREE.MeshPhysicalMaterial({ color: 0xe8f6ff, roughness: 0.25, transparent: true, opacity: 0.35, depthWrite: false }) : C.glass();
  const n = Math.max(2, Math.round(w)); const pw = (w - 0.1) / n;
  for (let i = 0; i < n; i++) { g.add(mesh(boxGeo(pw - 0.03, 1.7, 0.02), glass, -w / 2 + 0.05 + pw * (i + 0.5), 1.03, d / 2 - 0.06, false, false)); g.add(box(0.02, 1.72, 0.04, body, -w / 2 + 0.05 + pw * i, 1.03, d / 2 - 0.06)); }
}
function signTex(top, bottom, bg = '#ff7a45', fg = '#ffffff') {
  return canvasTex(512, 256, (c) => {
    c.fillStyle = bg; c.fillRect(0, 0, 512, 256);
    c.fillStyle = fg; c.textAlign = 'center'; c.font = '900 76px sans-serif'; c.fillText(top, 256, 118);
    if (bottom) { c.font = '700 40px sans-serif'; c.fillText(bottom, 256, 186); }
  });
}
const ceilY = WALL_H - 0.02;

// ================================================================ eşya modelleri
// Yerel koordinat: genişlik x, derinlik z, ön +z. userData.surfaces veya userData.slots ürün dizilimini verir.
export function buildItemMesh(item) {
  const g = new THREE.Group(); const w = item.w, d = item.d; const ud = g.userData;
  let surfaces = [], slots = null;
  switch (item.model) {
    case 'gondola': surfaces = gondola(g, w, d, item.tint ?? 0xff7a45); break;
    case 'wallshelf': {
      const wm = C.white();
      g.add(box(w - 0.04, 2.2, 0.04, wm, 0, 1.1, -d / 2 + 0.03));
      for (const sx of [-1, 1]) g.add(box(0.04, 2.2, 0.45, wm, sx * (w / 2 - 0.03), 1.1, -d / 2 + 0.25));
      [0.15, 0.55, 0.95, 1.35, 1.75].forEach(y => { g.add(box(w - 0.08, 0.03, 0.42, C.metal(), 0, y, -d / 2 + 0.25)); g.add(box(w - 0.08, 0.05, 0.015, C.accent(), 0, y + 0.01, -d / 2 + 0.46, false)); surfaces.push(S(y + 0.015, -w / 2 + 0.08, w / 2 - 0.08, -d / 2 + 0.08, -d / 2 + 0.42)); });
      break;
    }
    case 'bin': {
      g.add(cyl(0.42, 0.38, 0.6, 24, mat(0xff7a45, { roughness: 0.5 }), 0, 0.3, 0));
      g.add(cyl(0.44, 0.44, 0.05, 24, C.white(), 0, 0.62, 0));
      g.add(cyl(0.02, 0.02, 0.7, 8, C.dark(), 0, 0.95, 0));
      const sm = new THREE.MeshStandardMaterial({ map: signTex('FIRSAT', 'ürünleri'), roughness: 0.6 });
      g.add(box(0.5, 0.25, 0.02, sm, 0, 1.35, 0));
      surfaces = [S(0.55, -0.28, 0.28, -0.28, 0.28, { pile: true })];
      break;
    }
    case 'produce': {
      const wd = C.wood();
      g.add(box(w - 0.1, 0.55, d - 0.15, wd, 0, 0.275, 0));
      const t1 = box(w - 0.12, 0.08, 0.38, C.woodDark(), 0, 0.62, 0.18); t1.rotation.x = 0.18; g.add(t1);
      const t2 = box(w - 0.12, 0.08, 0.34, C.woodDark(), 0, 0.86, -0.2); t2.rotation.x = 0.18; g.add(t2);
      g.add(box(w - 0.1, 1.1, 0.05, wd, 0, 1.0, -d / 2 + 0.1));
      g.add(box(w - 0.1, 0.25, 0.06, C.green(), 0, 1.5, -d / 2 + 0.12));
      surfaces = [S(0.66, -w / 2 + 0.12, w / 2 - 0.12, 0.02, 0.32, { pile: true }), S(0.9, -w / 2 + 0.12, w / 2 - 0.12, -0.36, -0.06, { pile: true })];
      break;
    }
    case 'bakery': {
      const wd = C.wood();
      g.add(box(w - 0.1, 0.7, d - 0.2, wd, 0, 0.35, 0));
      g.add(box(w - 0.1, 0.04, d - 0.2, C.woodDark(), 0, 0.72, 0));
      g.add(box(w - 0.1, 0.04, 0.4, C.woodDark(), 0, 1.1, -0.15));
      for (const sx of [-1, 1]) g.add(box(0.05, 1.4, 0.05, C.woodDark(), sx * (w / 2 - 0.1), 0.9, -0.3));
      g.add(box(w - 0.1, 0.28, 0.04, mat(0xf2d24a), 0, 1.5, -0.3));
      surfaces = [S(0.74, -w / 2 + 0.12, w / 2 - 0.12, -0.2, 0.32), S(1.12, -w / 2 + 0.12, w / 2 - 0.12, -0.32, 0.02)];
      break;
    }
    case 'tiered': {
      const wd = C.wood();
      [[0.3, 0.3], [0.6, 0], [0.9, -0.3]].forEach(([y, z]) => { g.add(box(w - 0.1, 0.05, 0.36, wd, 0, y, z)); surfaces.push(S(y + 0.025, -w / 2 + 0.1, w / 2 - 0.1, z - 0.15, z + 0.15)); });
      for (const sx of [-1, 1]) g.add(box(0.05, 1.0, 1.0, C.woodDark(), sx * (w / 2 - 0.05), 0.5, 0));
      g.add(box(w - 0.1, 0.22, 0.04, C.green(), 0, 1.25, -0.42));
      break;
    }
    case 'fridge': {
      const body = mat(item.frost ? 0xe9eef2 : 0x30353f, { roughness: 0.4 }), inner = mat(0xeef6fb, { emissive: 0xbfe6ff, emissiveIntensity: 0.35 });
      fridgeBody(g, w, d, body, inner, item.frost);
      [0.22, 0.62, 1.02, 1.42].forEach(y => { g.add(box(w - 0.16, 0.02, d - 0.25, C.metal(), 0, y, 0, false)); surfaces.push(S(y + 0.01, -w / 2 + 0.12, w / 2 - 0.12, -d / 2 + 0.16, d / 2 - 0.16)); });
      break;
    }
    case 'chiller': {
      const body = mat(0xe9edf1, { roughness: 0.4 }), inner = mat(0xdde7ef, { emissive: 0xbfe6ff, emissiveIntensity: 0.25 });
      g.add(box(w - 0.04, 2.0, 0.1, body, 0, 1.0, -d / 2 + 0.08));
      for (const sx of [-1, 1]) g.add(box(0.06, 2.0, d - 0.1, body, sx * (w / 2 - 0.05), 1.0, 0));
      g.add(box(w - 0.04, 0.45, d - 0.1, body, 0, 0.225, 0.02));
      g.add(box(w - 0.04, 0.2, 0.55, body, 0, 1.92, -0.2));
      g.add(box(w - 0.04, 0.08, 0.03, mat(0x2f7fd8, { emissive: 0x2f7fd8, emissiveIntensity: 0.6 }), 0, 1.86, 0.09, false));
      g.add(box(w - 0.2, 1.4, 0.02, inner, 0, 1.15, -d / 2 + 0.14, false));
      [0.47, 0.85, 1.2, 1.52].forEach((y, i) => { g.add(box(w - 0.16, 0.02, 0.5, C.metal(), 0, y, -0.12 + (i === 0 ? 0.08 : 0), false)); surfaces.push(S(y + 0.01, -w / 2 + 0.12, w / 2 - 0.12, -0.34, -0.34 + (i === 0 ? 0.42 : 0.3))); });
      break;
    }
    case 'chest': {
      const body = mat(0xf4f6f8, { roughness: 0.35 });
      g.add(box(w - 0.06, 0.82, d - 0.12, body, 0, 0.41, 0));
      g.add(box(w - 0.2, 0.02, d - 0.26, mat(0xcfe9f7, { emissive: 0x9fd6f2, emissiveIntensity: 0.3 }), 0, 0.6, 0, false));
      g.add(mesh(boxGeo(w - 0.1, 0.02, d - 0.16), C.glass(), 0, 0.85, 0, false, false));
      g.add(box(w - 0.06, 0.06, 0.04, mat(0x2f7fd8), 0, 0.84, d / 2 - 0.08));
      surfaces = [S(0.61, -w / 2 + 0.14, w / 2 - 0.14, -d / 2 + 0.16, d / 2 - 0.16, { lay: true })];
      break;
    }
    case 'deli': {
      const body = mat(0x8a5a3a, { roughness: 0.6 });
      g.add(box(w - 0.06, 0.85, d - 0.15, body, 0, 0.425, 0));
      g.add(box(w - 0.06, 0.04, d - 0.1, mat(0x2c3038), 0, 0.87, 0));
      g.add(box(w - 0.2, 0.02, d - 0.3, mat(0xf3f3f1, { emissive: 0xffffff, emissiveIntensity: 0.15 }), 0, 0.9, -0.02, false));
      const gl = mesh(boxGeo(w - 0.1, 0.5, 0.02), C.glass(), 0, 1.15, d / 2 - 0.1, false, false); gl.rotation.x = -0.35; g.add(gl);
      g.add(mesh(boxGeo(w - 0.1, 0.02, 0.4), C.glass(), 0, 1.38, -0.05, false, false));
      g.add(box(w - 0.06, 0.12, 0.04, mat(0xd23c3c), 0, 0.75, d / 2 - 0.07, false));
      surfaces = [S(0.91, -w / 2 + 0.14, w / 2 - 0.14, -0.3, 0.2)];
      break;
    }
    case 'bookcase': surfaces = gondola(g, w, d, 0x6f4a2c, [0.12, 0.48, 0.84, 1.2, 1.56], 0xa8774a); break;
    case 'roundrack': {
      g.add(cyl(0.35, 0.4, 0.05, 20, C.dark(), 0, 0.025, 0));
      g.add(cyl(0.025, 0.025, 1.5, 10, C.chrome(), 0, 0.75, 0));
      const ring = mesh(new THREE.TorusGeometry(0.8, 0.018, 6, 40), C.chrome(), 0, 1.45, 0); ring.rotation.x = Math.PI / 2; g.add(ring);
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; const arm = box(0.8, 0.02, 0.02, C.chrome(), Math.cos(a) * 0.4, 1.45, Math.sin(a) * 0.4); arm.rotation.y = -a; g.add(arm); }
      slots = []; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; slots.push({ x: Math.cos(a) * 0.8, y: 0.88, z: Math.sin(a) * 0.8, ry: -a + Math.PI / 2 }); }
      break;
    }
    case 'wallrack': {
      g.add(box(w - 0.04, 2.0, 0.04, mat(0x2c3038), 0, 1.0, -d / 2 + 0.03));
      const bar = cyl(0.015, 0.015, w - 0.2, 8, C.chrome(), 0, 1.6, -d / 2 + 0.3); bar.rotation.z = Math.PI / 2; g.add(bar);
      slots = []; const n = Math.max(4, Math.round(w * 4)); for (let i = 0; i < n; i++) slots.push({ x: -w / 2 + 0.2 + i * ((w - 0.4) / (n - 1)), y: 1.03, z: -d / 2 + 0.3, ry: Math.PI / 2 });
      break;
    }
    case 'mannequin': {
      g.add(cyl(0.22, 0.25, 0.05, 20, C.dark(), 0, 0.025, 0));
      g.add(cyl(0.02, 0.02, 0.9, 8, C.chrome(), 0, 0.5, 0));
      const sk = mat(0xf2efe8, { roughness: 0.4 });
      g.add(mesh(new THREE.CapsuleGeometry(0.16, 0.35, 4, 12), sk, 0, 1.2, 0)); g.add(mesh(new THREE.SphereGeometry(0.11, 14, 10), sk, 0, 1.68, 0));
      g.add(box(0.06, 0.05, 0.06, sk, 0, 1.53, 0));
      slots = [{ x: 0, y: 0.86, z: 0.04, ry: 0 }];
      break;
    }
    case 'shoerack': {
      g.add(box(w - 0.04, 1.8, 0.05, mat(0xf3f3f1), 0, 0.9, -d / 2 + 0.1));
      for (const sx of [-1, 1]) g.add(box(0.05, 1.8, d - 0.2, mat(0xf3f3f1), sx * (w / 2 - 0.04), 0.9, 0));
      [0.2, 0.6, 1.0, 1.4].forEach(y => { const s = box(w - 0.1, 0.03, 0.45, C.woodDark(), 0, y, 0); s.rotation.x = 0.15; g.add(s); surfaces.push(S(y + 0.04, -w / 2 + 0.1, w / 2 - 0.1, -0.15, 0.15)); });
      break;
    }
    case 'techtable': {
      g.add(box(w - 0.1, 0.06, d - 0.2, mat(0xf3f3f1, { roughness: 0.3 }), 0, 0.9, 0));
      g.add(box(w - 0.3, 0.86, d - 0.4, mat(0xe0e3e8), 0, 0.45, 0));
      g.add(box(w - 0.1, 0.04, 0.02, C.accent(), 0, 0.88, d / 2 - 0.1, false));
      surfaces = [S(0.93, -w / 2 + 0.12, w / 2 - 0.12, -0.25, 0.25)];
      break;
    }
    case 'glasscase': {
      g.add(box(w - 0.08, 0.5, d - 0.15, mat(0x1d2027, { roughness: 0.3 }), 0, 0.25, 0));
      g.add(box(w - 0.12, 0.02, d - 0.2, mat(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.2 }), 0, 0.51, 0));
      g.add(mesh(boxGeo(w - 0.08, 0.5, d - 0.15), C.glass(), 0, 0.77, 0, false, false));
      g.add(box(w - 0.06, 0.02, d - 0.13, C.chrome(), 0, 1.02, 0));
      surfaces = [S(0.52, -w / 2 + 0.12, w / 2 - 0.12, -0.28, 0.28)];
      break;
    }
    case 'tvwall': {
      g.add(box(w - 0.04, 2.4, 0.08, mat(0x2c3038), 0, 1.2, -d / 2 + 0.05));
      g.add(box(w - 0.04, 0.3, 0.1, C.accent(), 0, 2.45, -d / 2 + 0.06));
      slots = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) slots.push({ x: -w / 2 + 0.5 + i * ((w - 1) / 2), y: 0.55 + r * 0.85 - 0.06, z: -d / 2 + 0.14, ry: 0 });
      break;
    }
    case 'platform': {
      g.add(box(w - 0.1, 0.12, d - 0.1, mat(0xe9e4da, { roughness: 0.5 }), 0, 0.06, 0));
      g.add(box(w - 0.06, 0.04, d - 0.06, C.accent(), 0, 0.02, 0));
      if (item.rug) g.add(box(w - 0.4, 0.01, d - 0.4, mat(0x8a94a3, { roughness: 1 }), 0, 0.125, 0, false));
      slots = []; const nx = 2, nz = 2; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) slots.push({ x: -w / 4 + i * w / 2, y: 0.13, z: -d / 4 + j * d / 2, ry: 0 });
      break;
    }
    case 'bikerack': {
      g.add(box(w - 0.1, 0.05, d - 0.2, C.dark(), 0, 0.025, 0));
      for (let i = 0; i < 4; i++) g.add(box(0.05, 0.4, 0.3, C.chrome(), -w / 2 + 0.4 + i * ((w - 0.8) / 3), 0.25, -0.1));
      slots = []; for (let i = 0; i < 4; i++) slots.push({ x: -w / 2 + 0.4 + i * ((w - 0.8) / 3), y: 0.05, z: 0, ry: 0 });
      break;
    }
    case 'carpad': {
      g.add(cyl(1.45, 1.5, 0.15, 40, mat(0xe9e4da, { roughness: 0.35, metalness: 0.2 }), 0, 0.075, 0));
      g.add(cyl(1.5, 1.52, 0.04, 40, C.accent(), 0, 0.02, 0));
      slots = [{ x: 0, y: 0.15, z: 0, ry: 0.5, scale: 0.68 }];
      ud.spin = true;
      break;
    }
    case 'register': {
      g.add(box(w - 0.1, 0.88, 0.62, C.wood(), 0, 0.44, 0.05));
      g.add(box(w - 0.06, 0.04, 0.66, mat(0x3a3f49), 0, 0.9, 0.05));
      g.add(box(1.1, 0.03, 0.36, mat(0x15171b, { roughness: 0.9 }), -0.3, 0.93, 0.1));
      g.add(box(0.06, 0.06, 0.4, C.metal(), 0.27, 0.95, 0.1));
      const scr = box(0.38, 0.26, 0.04, mat(0x1d2027), 0.62, 1.22, -0.16); scr.rotation.x = -0.25; g.add(scr);
      const glow = box(0.33, 0.21, 0.01, mat(0x9ff2c6, { emissive: 0x3fdc88, emissiveIntensity: 0.4 }).clone(), 0.62, 1.225, -0.135, false); glow.rotation.x = -0.25; g.add(glow); ud.screen = glow;
      g.add(cyl(0.025, 0.025, 0.25, 8, C.dark(), 0.62, 1.03, -0.18));
      g.add(box(0.12, 0.05, 0.18, C.dark(), 0.55, 0.96, 0.25));
      g.add(box(0.3, 0.12, 0.3, mat(0x9aa1ab), 0.62, 0.98, -0.18));
      break;
    }
    case 'selfcheck': {
      g.add(box(0.7, 0.85, 0.55, mat(0xe7eaee), 0, 0.425, 0));
      g.add(box(0.72, 0.04, 0.6, C.dark(), 0, 0.87, 0.02));
      const scr = box(0.45, 0.34, 0.05, C.dark(), 0, 1.25, -0.12); scr.rotation.x = -0.35; g.add(scr);
      const glow = box(0.4, 0.29, 0.01, mat(0x9fd7ff, { emissive: 0x4fb3ff, emissiveIntensity: 0.6 }).clone(), 0, 1.255, -0.093, false); glow.rotation.x = -0.35; g.add(glow); ud.screen = glow;
      g.add(cyl(0.02, 0.02, 0.35, 8, C.dark(), 0, 1.05, -0.17));
      g.add(box(0.7, 0.12, 0.04, C.green(), 0, 0.7, 0.28, false));
      break;
    }
    case 'rack': {
      const up = mat(0x2a5bb8, { roughness: 0.5 }), beam = mat(0xf28c28, { roughness: 0.5 });
      const H2 = item.tall ? 2.7 : 2.4; const levels = item.tall ? [0.1, 0.75, 1.4, 2.05] : [0.1, 0.9, 1.7];
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(box(0.07, H2, 0.07, up, sx * (w / 2 - 0.06), H2 / 2, sz * (d / 2 - 0.1)));
      levels.forEach(y => { for (const sz of [-1, 1]) g.add(box(w - 0.06, 0.08, 0.05, beam, 0, y, sz * (d / 2 - 0.1))); g.add(box(w - 0.12, 0.02, d - 0.2, mat(0x9a9fa6, { metalness: 0.5, roughness: 0.4 }), 0, y + 0.05, 0, false)); });
      ud.storageLevels = levels.map(y => y + 0.06); ud.storageCols = Math.round(w * 1.5); ud.storageRows = 1;
      ud.storageBoxes = new THREE.InstancedMesh(boxGeo(0.44, 0.42, 0.44), new THREE.MeshStandardMaterial({ map: TEX.cardboard, roughness: 0.85 }), 64);
      ud.storageBoxes.count = 0; ud.storageBoxes.castShadow = true; g.add(ud.storageBoxes);
      break;
    }
    case 'pallet': {
      for (const [px, pz] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) g.add(box(0.9, 0.12, 0.9, C.wood(), px, 0.06, pz));
      ud.storageLevels = [0.12, 0.62, 1.12]; ud.storageCols = 4; ud.storageRows = 4; ud.pallet = true;
      ud.storageBoxes = new THREE.InstancedMesh(boxGeo(0.44, 0.42, 0.44), new THREE.MeshStandardMaterial({ map: TEX.cardboard, roughness: 0.85 }), 64);
      ud.storageBoxes.count = 0; ud.storageBoxes.castShadow = true; g.add(ud.storageBoxes);
      break;
    }
    case 'desk': {
      g.add(box(w - 0.2, 0.05, d - 0.25, item.tint ? mat(0xf3f3f1) : C.woodDark(), 0, 0.75, 0));
      for (const sx of [-1, 1]) g.add(box(0.05, 0.73, d - 0.3, item.tint ? mat(item.tint) : C.dark(), sx * (w / 2 - 0.15), 0.37, 0));
      g.add(box(0.55, 0.33, 0.03, C.dark(), 0.1, 1.05, -0.15));
      g.add(box(0.5, 0.28, 0.01, mat(0x9fd7ff, { emissive: 0x4f9fdf, emissiveIntensity: 0.5 }), 0.1, 1.05, -0.134, false));
      g.add(cyl(0.02, 0.02, 0.15, 8, C.dark(), 0.1, 0.85, -0.17));
      g.add(box(0.4, 0.02, 0.14, C.dark(), 0.1, 0.785, 0.08));
      const chair = new THREE.Group(); chair.add(box(0.48, 0.07, 0.48, C.dark(), 0, 0.48, 0)); chair.add(box(0.48, 0.55, 0.06, C.dark(), 0, 0.8, -0.22)); chair.add(cyl(0.03, 0.03, 0.42, 8, C.metal(), 0, 0.24, 0));
      chair.position.set(0.1, 0, -0.62); g.add(chair);
      if (item.tint) { const c2 = chair.clone(); c2.rotation.y = Math.PI; c2.position.set(-0.3, 0, 0.62); g.add(c2); }
      break;
    }
    case 'trashbin': g.add(cyl(0.2, 0.17, 0.7, 16, mat(0x6f7782, { metalness: 0.5, roughness: 0.4 }), 0, 0.35, 0)); g.add(cyl(0.21, 0.21, 0.04, 16, C.dark(), 0, 0.71, 0)); break;
    case 'dumpster': {
      const gm = mat(0x2e7d4f, { roughness: 0.6 });
      g.add(box(w - 0.2, 1.1, d - 0.2, gm, 0, 0.6, 0));
      const lid = box(w - 0.16, 0.06, d - 0.15, mat(0x24343a), 0, 1.18, 0); lid.rotation.x = -0.08; g.add(lid);
      for (const sx of [-1, 1]) g.add(cyl(0.06, 0.06, 0.06, 10, C.dark(), sx * (w / 2 - 0.3), 0.06, 0.25));
      break;
    }
    case 'camera': {
      g.add(box(0.12, 0.04, 0.12, mat(0xf3f3f1), 0, ceilY - 0.02, -0.3));
      g.add(cyl(0.015, 0.015, 0.25, 8, mat(0xf3f3f1), 0, ceilY - 0.15, -0.3));
      const head = new THREE.Group(); head.add(box(0.12, 0.12, 0.3, mat(0xf3f3f1), 0, 0, 0));
      head.add(box(0.02, 0.02, 0.02, mat(0xff3030, { emissive: 0xff2020, emissiveIntensity: 2 }), 0.04, 0.05, 0.14, false));
      head.position.set(0, ceilY - 0.3, -0.2); head.rotation.x = 0.45; g.add(head); ud.camHead = head;
      break;
    }
    case 'gate': {
      for (const sx of [-1, 1]) { g.add(box(0.12, 1.5, 0.4, mat(0xe7eaee, { roughness: 0.3 }), sx * (w / 2 - 0.1), 0.75, 0)); g.add(box(0.04, 1.2, 0.3, mat(0x9fd7ff, { emissive: 0x4fb3ff, emissiveIntensity: 0.5 }), sx * (w / 2 - 0.1) - sx * 0.07, 0.8, 0, false)); }
      break;
    }
    case 'plant': {
      const s = item.big ? 1.5 : 1;
      g.add(cyl(0.2 * s, 0.15 * s, 0.38 * s, 16, mat(0xd8d2c8), 0, 0.19 * s, 0));
      const lm = mat(0x3f8f45, { roughness: 0.8 }), lm2 = mat(0x56a85a, { roughness: 0.8 });
      for (let i = 0; i < 6; i++) { const l = mesh(new THREE.SphereGeometry(0.16 * s, 10, 8), i % 2 ? lm : lm2, rand(-0.1, 0.1) * s, (0.5 + i * 0.09) * s + 0.1, rand(-0.1, 0.1) * s); l.scale.set(1, 1.3, 1); g.add(l); }
      break;
    }
    case 'palm': {
      g.add(cyl(0.3, 0.24, 0.5, 16, mat(0x8a7f74), 0, 0.25, 0));
      for (let i = 0; i < 6; i++) g.add(cyl(0.07 - i * 0.004, 0.08 - i * 0.004, 0.32, 8, mat(0x8a6b45, { roughness: 0.9 }), 0, 0.6 + i * 0.3, 0));
      const lm = mat(0x3e8a45, { roughness: 0.8, side: THREE.DoubleSide });
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const leaf = mesh(new THREE.PlaneGeometry(0.28, 1.1), lm, Math.cos(a) * 0.45, 2.3, Math.sin(a) * 0.45); leaf.rotation.set(-0.9, -a + Math.PI / 2, 0, 'YXZ'); leaf.rotation.order = 'YXZ'; leaf.rotation.y = -a - Math.PI / 2; leaf.rotation.x = 1.0; g.add(leaf); }
      break;
    }
    case 'moneytree': {
      g.add(cyl(0.24, 0.2, 0.42, 16, mat(0x2c3038), 0, 0.21, 0));
      g.add(cyl(0.05, 0.07, 1.0, 8, mat(0x6b4a33), 0, 0.9, 0));
      const gold = mat(0xf2c230, { metalness: 0.7, roughness: 0.3, emissive: 0x8a6a00, emissiveIntensity: 0.2 }), lm = mat(0x3f8f45, { roughness: 0.8 });
      for (let i = 0; i < 9; i++) g.add(mesh(new THREE.SphereGeometry(0.2, 10, 8), lm, rand(-0.3, 0.3), rand(1.3, 1.8), rand(-0.3, 0.3)));
      for (let i = 0; i < 12; i++) { const c = mesh(cylGeo(0.05, 0.05, 0.012, 14), gold, rand(-0.35, 0.35), rand(1.2, 1.9), rand(-0.35, 0.35)); c.rotation.set(rand(0, 3), rand(0, 3), 0); g.add(c); }
      break;
    }
    case 'promo': {
      g.add(box(0.7, 0.9, 0.5, mat(0xff7a45), 0, 0.45, 0));
      g.add(cyl(0.02, 0.02, 0.8, 8, C.dark(), 0, 1.3, 0));
      g.add(box(0.6, 0.6, 0.03, new THREE.MeshStandardMaterial({ map: signTex('%25', 'İNDİRİM', '#ffffff', '#ff6b35'), roughness: 0.6 }), 0, 1.75, 0));
      for (let i = 0; i < 8; i++) g.add(box(0.14, 0.18, 0.1, mat(pick([0xd2432c, 0x2a5bb8, 0xf2b134, 0x3aa35a])), -0.24 + (i % 4) * 0.16, 0.99, -0.1 + Math.floor(i / 4) * 0.2));
      break;
    }
    case 'bench': {
      g.add(box(w - 0.3, 0.06, 0.45, C.wood(), 0, 0.45, 0)); g.add(box(w - 0.3, 0.4, 0.05, C.wood(), 0, 0.72, -0.2));
      for (const sx of [-1, 1]) g.add(box(0.06, 0.45, 0.45, C.dark(), sx * (w / 2 - 0.25), 0.225, 0));
      break;
    }
    case 'cafe': {
      g.add(cyl(0.45, 0.45, 0.04, 24, mat(0xf3f3f1), 0, 0.74, 0)); g.add(cyl(0.04, 0.04, 0.72, 8, C.dark(), 0, 0.37, 0)); g.add(cyl(0.25, 0.25, 0.03, 16, C.dark(), 0, 0.015, 0));
      for (const a of [0, Math.PI]) { const ch = new THREE.Group(); ch.add(box(0.42, 0.05, 0.42, mat(0xff7a45), 0, 0.45, 0)); ch.add(box(0.42, 0.42, 0.04, mat(0xff7a45), 0, 0.68, -0.19)); for (const [x, z] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) ch.add(box(0.03, 0.45, 0.03, C.dark(), x, 0.22, z)); ch.position.set(Math.sin(a) * 0.7, 0, Math.cos(a) * 0.7); ch.rotation.y = a + Math.PI; g.add(ch); }
      g.add(cyl(0.04, 0.05, 0.1, 10, mat(0xffffff), 0.1, 0.81, 0)); g.add(cyl(0.05, 0.05, 0.12, 10, mat(0xa9d8c0), -0.12, 0.82, 0.08));
      break;
    }
    case 'rug': {
      const tex = canvasTex(256, 384, (c) => { c.fillStyle = '#8a3b2e'; c.fillRect(0, 0, 256, 384); c.strokeStyle = '#f2d24a'; c.lineWidth = 10; c.strokeRect(14, 14, 228, 356); c.strokeStyle = '#efe8dc'; c.lineWidth = 4; c.strokeRect(34, 34, 188, 316); c.fillStyle = '#2d3a4a'; c.beginPath(); c.ellipse(128, 192, 60, 100, 0, 0, 7); c.fill(); });
      g.add(mesh(boxGeo(w - 0.1, 0.012, d - 0.1), new THREE.MeshStandardMaterial({ map: tex, roughness: 1 }), 0, 0.035, 0, false));
      break;
    }
    case 'column': g.add(cyl(0.3, 0.3, 0.15, 20, mat(0xf3f1ee, { roughness: 0.2 }), 0, 0.075, 0)); g.add(cyl(0.2, 0.22, 2.5, 20, mat(0xf3f1ee, { roughness: 0.2 }), 0, 1.4, 0)); g.add(cyl(0.3, 0.25, 0.15, 20, mat(0xf3f1ee, { roughness: 0.2 }), 0, 2.72, 0)); break;
    case 'statue': {
      g.add(box(0.7, 0.8, 0.7, mat(0xd9d5ce, { roughness: 0.3 }), 0, 0.4, 0));
      const bz = mat(0xb08d57, { metalness: 0.8, roughness: 0.3 });
      g.add(mesh(new THREE.TorusKnotGeometry(0.22, 0.07, 80, 12), bz, 0, 1.25, 0));
      break;
    }
    case 'aquarium': {
      g.add(box(w - 0.1, 0.8, d - 0.3, C.dark(), 0, 0.4, 0));
      const water = new THREE.MeshPhysicalMaterial({ color: 0x5ec8f0, roughness: 0.05, transparent: true, opacity: 0.45, emissive: 0x1a6f99, emissiveIntensity: 0.4, depthWrite: false });
      g.add(mesh(boxGeo(w - 0.1, 0.8, d - 0.3), water, 0, 1.2, 0, false, false));
      g.add(box(w - 0.1, 0.06, d - 0.28, C.dark(), 0, 1.63, 0)); g.add(box(w - 0.2, 0.05, d - 0.4, mat(0xd8c39a), 0, 0.83, 0, false));
      for (let i = 0; i < 7; i++) { const f = mesh(new THREE.SphereGeometry(0.04, 8, 6), mat(pick([0xff8c42, 0xf2d24a, 0xe85d75, 0x4f8ef7])), rand(-w / 2 + 0.2, w / 2 - 0.2), rand(0.95, 1.5), rand(-0.15, 0.15), false); f.scale.set(1.6, 1, 0.6); g.add(f); }
      for (let i = 0; i < 5; i++) g.add(cyl(0.01, 0.02, rand(0.2, 0.45), 5, mat(0x3f8f45), rand(-w / 2 + 0.2, w / 2 - 0.2), 0.95, rand(-0.1, 0.1)));
      ud.fish = true;
      break;
    }
    case 'fountain': {
      g.add(cyl(0.95, 1.0, 0.4, 24, mat(0xcfc7b8), 0, 0.2, 0));
      g.add(mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.05, 24), new THREE.MeshStandardMaterial({ color: 0x5ec8f0, roughness: 0.1, emissive: 0x1a6f99, emissiveIntensity: 0.2 }), 0, 0.38, 0));
      g.add(cyl(0.15, 0.2, 1.1, 10, mat(0xcfc7b8), 0, 0.8, 0)); g.add(cyl(0.45, 0.3, 0.15, 14, mat(0xcfc7b8), 0, 1.35, 0));
      const jet = mesh(new THREE.ConeGeometry(0.12, 0.6, 10, 1, true), new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.5, emissive: 0x6fc8f0, emissiveIntensity: 0.3 }), 0, 1.65, 0, false); jet.rotation.x = Math.PI; g.add(jet);
      break;
    }
    case 'xmas': {
      g.add(cyl(0.18, 0.2, 0.3, 12, mat(0x8a3b2e), 0, 0.15, 0));
      const gm = mat(0x2e6b3a, { roughness: 0.8 });
      [[0.75, 0.9, 0.7], [0.6, 0.8, 1.25], [0.42, 0.65, 1.75]].forEach(([r, h, y]) => g.add(mesh(new THREE.ConeGeometry(r, h, 12), gm, 0, y, 0)));
      for (let i = 0; i < 16; i++) { const a = rand(0, 6.28), y = rand(0.5, 2.0), r = (2.2 - y) * 0.36; g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), mat(pick([0xd23c3c, 0xf2c230, 0x4f8ef7, 0xffffff]), { emissive: 0x332200, emissiveIntensity: 0.3 }), Math.cos(a) * r, y, Math.sin(a) * r, false)); }
      g.add(mesh(new THREE.OctahedronGeometry(0.12), mat(0xf2c230, { emissive: 0xf2c230, emissiveIntensity: 0.8 }), 0, 2.2, 0));
      break;
    }
    case 'balloons': {
      g.add(box(0.3, 0.1, 0.3, C.dark(), 0, 0.05, 0));
      for (let i = 0; i < 5; i++) { const x = rand(-0.25, 0.25), z = rand(-0.25, 0.25), y = rand(1.5, 2.1); g.add(cyl(0.003, 0.003, y, 3, mat(0xffffff), x / 2, y / 2, z / 2)); const b = mesh(new THREE.SphereGeometry(0.17, 14, 10), mat(pick([0xff6b6b, 0xffd23f, 0x4fb3ff, 0x7ac27a, 0xb57be0]), { roughness: 0.25 }), x, y + 0.15, z); b.scale.set(1, 1.2, 1); g.add(b); }
      break;
    }
    case 'poster': case 'painting': case 'clock': case 'neon': case 'screen': {
      const zb = -d / 2 + 0.1;
      if (item.model === 'poster') g.add(box(0.7, 0.95, 0.02, new THREE.MeshStandardMaterial({ map: signTex('TAZE', 'her gün', pick(['#2fb380', '#2a5bb8', '#ff7a45'])), roughness: 0.7 }), 0, 1.6, zb));
      if (item.model === 'painting') {
        g.add(box(w - 0.3, 1.0, 0.05, C.woodDark(), 0, 1.65, zb));
        g.add(box(w - 0.45, 0.85, 0.06, new THREE.MeshStandardMaterial({ map: canvasTex(256, 128, (c) => { const gr = c.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#9fd3ef'); gr.addColorStop(1, '#f2d9a8'); c.fillStyle = gr; c.fillRect(0, 0, 256, 128); c.fillStyle = '#3d6b57'; c.beginPath(); c.moveTo(0, 110); c.lineTo(80, 50); c.lineTo(150, 100); c.lineTo(210, 60); c.lineTo(256, 100); c.lineTo(256, 128); c.lineTo(0, 128); c.fill(); c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(190, 30, 14, 0, 7); c.fill(); }), roughness: 0.8 }), 0, 1.65, zb + 0.01));
      }
      if (item.model === 'clock') { const f = mesh(cylGeo(0.25, 0.25, 0.05, 30), mat(0xffffff), 0, 2.0, zb); f.rotation.x = Math.PI / 2; g.add(f); const r = mesh(new THREE.TorusGeometry(0.25, 0.025, 8, 30), C.dark(), 0, 2.0, zb + 0.02); g.add(r); g.add(box(0.02, 0.17, 0.01, C.dark(), 0, 2.07, zb + 0.035)); const hh = box(0.12, 0.02, 0.01, C.dark(), 0.05, 2.0, zb + 0.035); g.add(hh); }
      if (item.model === 'neon') {
        const tex = canvasTex(512, 160, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, 512, 160); c.shadowColor = '#ff4fa3'; c.shadowBlur = 24; c.strokeStyle = '#ff7ac0'; c.lineWidth = 8; c.font = '900 92px sans-serif'; c.textAlign = 'center'; c.strokeText('AÇIĞIZ', 256, 112); });
        g.add(box(w - 0.2, 0.62, 0.04, new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 1.4, map: tex }), 0, 2.0, zb));
      }
      if (item.model === 'screen') {
        g.add(box(w - 0.1, 0.95, 0.06, C.dark(), 0, 1.75, zb));
        const tex = signTex('YENİ', 'ürünler geldi', '#2a5bb8');
        const sm = new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.7 }); ud.screenMat = sm;
        g.add(box(w - 0.18, 0.85, 0.01, sm, 0, 1.75, zb + 0.035, false));
      }
      break;
    }
    case 'floorlamp': case 'pendant': case 'chandelier': case 'streetlamp': {
      const pm = mat(0x2c3038, { roughness: 0.4, metalness: 0.5 });
      let ly = 1.65, range = 8, max = 7;
      if (item.model === 'floorlamp') { g.add(cyl(0.18, 0.2, 0.04, 16, pm, 0, 0.02, 0)); g.add(cyl(0.02, 0.02, 1.6, 8, pm, 0, 0.82, 0)); g.add(cyl(0.15, 0.25, 0.3, 16, mat(0xf3ead8, { side: THREE.DoubleSide }), 0, 1.72, 0)); }
      if (item.model === 'pendant') { g.add(cyl(0.006, 0.006, 0.7, 4, pm, 0, ceilY - 0.35, 0)); g.add(mesh(new THREE.ConeGeometry(0.25, 0.22, 20, 1, true), mat(0x2c3038, { side: THREE.DoubleSide }), 0, ceilY - 0.75, 0)); ly = ceilY - 0.82; range = 9; max = 8; }
      if (item.model === 'chandelier') {
        g.add(cyl(0.01, 0.01, 0.5, 4, mat(0xc9a06a, { metalness: 0.8 }), 0, ceilY - 0.25, 0));
        const gold = mat(0xc9a06a, { metalness: 0.8, roughness: 0.3 });
        const ring = mesh(new THREE.TorusGeometry(0.4, 0.02, 6, 24), gold, 0, ceilY - 0.6, 0); ring.rotation.x = Math.PI / 2; g.add(ring);
        for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), mat(0xfff6dd, { emissive: 0xffe0a0, emissiveIntensity: 1 }), Math.cos(a) * 0.4, ceilY - 0.52, Math.sin(a) * 0.4, false)); }
        for (let i = 0; i < 16; i++) { const a = rand(0, 6.28), r = rand(0.1, 0.38); g.add(mesh(new THREE.OctahedronGeometry(0.025), mat(0xffffff, { roughness: 0.05, metalness: 0.2 }), Math.cos(a) * r, ceilY - rand(0.65, 0.95), Math.sin(a) * r, false)); }
        ly = ceilY - 0.7; range = 11; max = 12;
      }
      if (item.model === 'streetlamp') { g.add(cyl(0.06, 0.09, 4.2, 12, pm, 0, 2.1, 0)); g.add(box(0.08, 0.08, 0.9, pm, 0, 4.15, 0.4)); g.add(box(0.36, 0.1, 0.5, pm, 0, 4.1, 0.85)); ly = 4.0; range = 14; max = 18; }
      const bulbM = new THREE.MeshStandardMaterial({ color: 0xfff3d0, emissive: 0xffd590, emissiveIntensity: 0 });
      const bulb = mesh(new THREE.SphereGeometry(item.model === 'streetlamp' ? 0.12 : 0.08, 12, 8), bulbM, 0, ly, item.model === 'streetlamp' ? 0.85 : 0, false, false); g.add(bulb);
      const pl = new THREE.PointLight(0xffd6a0, 0, range, 1.6); pl.position.copy(bulb.position); pl.position.y -= 0.1; g.add(pl);
      ud.light = pl; ud.bulb = bulbM; ud.lightMax = max;
      break;
    }
    case 'parking': {
      const lm = mat(0xf2efe6, { roughness: 0.7 });
      g.add(box(0.1, 0.012, d - 0.1, lm, -w / 2 + 0.05, 0.035, 0, false)); g.add(box(0.1, 0.012, d - 0.1, lm, w / 2 - 0.05, 0.035, 0, false)); g.add(box(w, 0.012, 0.1, lm, 0, 0.035, -d / 2 + 0.05, false));
      g.add(box(0.5, 0.15, 0.15, mat(0xf2c230), 0, 0.075, -d / 2 + 0.4));
      break;
    }
    case 'tree': g.add(...treeParts(1)); break;
    case 'bush': for (let i = 0; i < 4; i++) g.add(mesh(new THREE.IcosahedronGeometry(rand(0.28, 0.4), 1), mat(pick([0x3e7a3a, 0x4c8c40]), { roughness: 0.85 }), rand(-0.15, 0.15), 0.3 + rand(0, 0.15), rand(-0.15, 0.15))); break;
    case 'fence': { const fm = mat(0xf3efe6, { roughness: 0.6 }); for (const x of [-0.4, 0, 0.4]) g.add(box(0.07, 0.9, 0.07, fm, x, 0.45, 0)); g.add(box(1, 0.08, 0.04, fm, 0, 0.7, 0)); g.add(box(1, 0.08, 0.04, fm, 0, 0.35, 0)); break; }
    case 'planter': {
      g.add(box(w - 0.2, 0.4, 0.6, mat(0x7a7f87), 0, 0.2, 0)); g.add(box(w - 0.3, 0.05, 0.5, mat(0x4a3423), 0, 0.41, 0));
      for (let i = 0; i < 16; i++) { const x = rand(-w / 2 + 0.25, w / 2 - 0.25), z = rand(-0.2, 0.2); g.add(cyl(0.01, 0.01, 0.2, 4, mat(0x3f8f45), x, 0.52, z)); g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), mat(pick([0xff6f91, 0xffd23f, 0xffffff, 0xb57be0, 0xff8c42])), x, 0.64, z)); }
      break;
    }
    case 'flag': {
      g.add(cyl(0.04, 0.05, 6, 10, mat(0xd8dce2, { metalness: 0.8, roughness: 0.3 }), 0, 3, 0)); g.add(box(0.5, 0.2, 0.5, mat(0x8a8f99), 0, 0.1, 0));
      const tex = canvasTex(300, 200, (c) => { c.fillStyle = '#ff6b35'; c.fillRect(0, 0, 300, 200); c.fillStyle = '#fff'; c.font = '900 50px sans-serif'; c.textAlign = 'center'; c.fillText('MAHALLE', 150, 90); c.font = '800 36px sans-serif'; c.fillText('MARKET', 150, 140); });
      const fl = mesh(new THREE.PlaneGeometry(1.5, 1.0, 8, 1), new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.8 }), 0.78, 5.4, 0, true, false); g.add(fl); ud.flag = fl;
      break;
    }
    case 'billboard': case 'totem': {
      const pm = mat(0x5b616b, { metalness: 0.5, roughness: 0.4 });
      if (item.model === 'billboard') {
        for (const sx of [-1, 1]) g.add(cyl(0.07, 0.07, 3.2, 10, pm, sx * 0.7, 1.6, 0));
        g.add(box(2.2, 1.2, 0.12, [pm, pm, pm, pm, new THREE.MeshStandardMaterial({ map: signTex('MAHALLE', 'Her gün taze, her gün yakın'), roughness: 0.5 }), pm], 0, 3.4, 0));
      } else {
        g.add(box(0.8, 4.2, 0.5, mat(0x2c3038, { roughness: 0.4 }), 0, 2.1, 0));
        const tex = canvasTex(160, 480, (c) => { c.fillStyle = '#ff6b35'; c.fillRect(0, 0, 160, 480); c.fillStyle = '#fff'; c.font = '900 34px sans-serif'; c.textAlign = 'center'; 'MARKET'.split('').forEach((ch, i) => c.fillText(ch, 80, 80 + i * 62)); });
        const em = new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.5 }); ud.glowMat = em;
        g.add(box(0.7, 3.4, 0.02, em, 0, 2.4, 0.26, false)); g.add(box(0.7, 3.4, 0.02, em, 0, 2.4, -0.26, false));
      }
      break;
    }
    case 'stairs': case 'escalator': {
      // basamaklar ön (+z) taraftan arkaya doğru yükselir
      const esc = item.model === 'escalator'; const steps = 14; const run = d - 0.4, rise = 3.0;
      const sm = esc ? mat(0x9aa1ab, { metalness: 0.6, roughness: 0.3 }) : mat(0xd9d5ce, { roughness: 0.6 });
      for (let i = 0; i < steps; i++) { const z = d / 2 - 0.2 - (i + 0.5) * run / steps; const y = (i + 1) * rise / steps; g.add(box(w - (esc ? 0.4 : 0.2), y, run / steps + 0.01, sm, 0, y / 2, z)); }
      const rail = esc ? mat(0x1d2027, { roughness: 0.4 }) : mat(0x2c3038, { metalness: 0.6 });
      for (const sx of [-1, 1]) {
        const len = Math.hypot(run, rise);
        const r = box(esc ? 0.12 : 0.05, esc ? 0.9 : 0.05, len, esc ? mat(0xe9edf1) : rail, sx * (w / 2 - (esc ? 0.1 : 0.05)), rise / 2 + (esc ? 0.45 : 0.95), 0.0); r.rotation.x = Math.atan2(rise, run); g.add(r);
        if (esc) { const hr = box(0.1, 0.05, len, rail, sx * (w / 2 - 0.1), rise / 2 + 0.95, 0); hr.rotation.x = Math.atan2(rise, run); g.add(hr); }
      }
      break;
    }
    case 'elevator': {
      const fm = mat(0xc0c4ca, { metalness: 0.7, roughness: 0.3 });
      g.add(box(w - 0.1, 0.1, d - 0.1, fm, 0, 0.05, 0));
      ud.shaft = true;
      break;
    }
  }
  ud.surfaces = surfaces; ud.slots = slots;
  g.traverse(m => { if (m.isMesh && m.castShadow === undefined) m.castShadow = true; });
  return g;
}

// rafta ürün dizilimi -> yerel konum listesi
export function displaySlots(item, ud, pid) {
  if (ud.slots) return ud.slots.map(s => ({ ...s }));
  const geo = productGeo(pid); const s = geo.boundingBox.getSize(new THREE.Vector3());
  const pos = [];
  for (const sf of ud.surfaces) {
    const lay = sf.lay; const sx = (lay ? s.y : s.x) + 0.015, sz = (lay ? s.x : s.z) + 0.015;
    const nx = Math.max(1, Math.floor((sf.x1 - sf.x0) / sx)), nz = Math.max(1, Math.floor((sf.z1 - sf.z0) / sz));
    const layers = sf.pile ? 2 : (lay ? 2 : 1);
    for (let l = 0; l < layers; l++) for (let k = nz - 1; k >= 0; k--) for (let i = 0; i < nx; i++) {
      const x = sf.x0 + (i + 0.5) * ((sf.x1 - sf.x0) / nx), z = sf.z0 + (k + 0.5) * ((sf.z1 - sf.z0) / nz);
      pos.push({ x: x + (sf.pile ? rand(-0.01, 0.01) : 0), y: sf.y + l * (lay ? s.x * 0.9 : s.y * 0.75), z, lay, ry: sf.pile ? rand(0, 6) : 0 });
    }
  }
  return pos;
}

// ================================================================ ağaç
export function treeParts(s = 1) {
  const parts = [];
  parts.push(cyl(0.1 * s, 0.16 * s, 2.2 * s, 8, mat(0x6b4a33, { roughness: 0.9 }), 0, 1.1 * s, 0));
  const lms = [mat(0x3e7a3a, { roughness: 0.85 }), mat(0x4c8c40, { roughness: 0.85 }), mat(0x356b33, { roughness: 0.85 })];
  for (let i = 0; i < 7; i++) {
    const r = rand(0.55, 0.85) * s; const a = (i / 7) * Math.PI * 2;
    parts.push(mesh(new THREE.IcosahedronGeometry(r, 2), pick(lms), Math.cos(a) * 0.45 * s, (2.3 + rand(-0.2, 0.6)) * s, Math.sin(a) * 0.45 * s));
  }
  parts.push(mesh(new THREE.IcosahedronGeometry(0.8 * s, 2), lms[1], 0, 3.0 * s, 0));
  return parts;
}
