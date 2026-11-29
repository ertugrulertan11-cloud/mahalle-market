import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mat, box, cyl, mesh, boxGeo, cylGeo, canvasTex, TEX, pick, rand } from './core.js';
import { PRODUCTS, PRODUCT_BY_ID } from './data.js';

// ================================================================ ürün geometrileri
function colored(geo, color) {
  const g = geo.toNonIndexed ? geo.toNonIndexed() : geo;
  const c = new THREE.Color(color); const n = g.attributes.position.count; const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g;
}
const T = (geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => {
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
  geo.applyMatrix4(m); return geo;
};
const productGeoCache = new Map();
export function productGeo(pid) {
  if (productGeoCache.has(pid)) return productGeoCache.get(pid);
  const p = PRODUCT_BY_ID[pid]; const a = p.c1, b = p.c2;
  const parts = [];
  const add = (geo, color) => parts.push(colored(geo, color));
  switch (p.shape) {
    case 'box': add(T(new THREE.BoxGeometry(0.13, 0.2, 0.06), 0, 0.1), a); add(T(new THREE.BoxGeometry(0.132, 0.06, 0.062), 0, 0.12), b); break;
    case 'bag': add(T(new THREE.CylinderGeometry(0.075, 0.08, 0.2, 8), 0, 0.1, 0, 0, 0, 0, 1, 1, 0.45), a); add(T(new THREE.BoxGeometry(0.15, 0.025, 0.02), 0, 0.205), b); add(T(new THREE.BoxGeometry(0.09, 0.07, 0.072), 0, 0.09), b); break;
    case 'bottle': add(T(new THREE.CylinderGeometry(0.038, 0.04, 0.2, 12), 0, 0.1), a); add(T(new THREE.CylinderGeometry(0.016, 0.034, 0.06, 12), 0, 0.23), a); add(T(new THREE.CylinderGeometry(0.017, 0.017, 0.025, 10), 0, 0.27), b); add(T(new THREE.CylinderGeometry(0.041, 0.041, 0.07, 12), 0, 0.1), b); break;
    case 'can': add(T(new THREE.CylinderGeometry(0.033, 0.033, 0.12, 14), 0, 0.06), a); add(T(new THREE.CylinderGeometry(0.03, 0.033, 0.01, 14), 0, 0.125), 0xcfd3d8); add(T(new THREE.CylinderGeometry(0.0335, 0.0335, 0.03, 14), 0, 0.07), b); break;
    case 'carton': add(T(new THREE.BoxGeometry(0.07, 0.17, 0.07), 0, 0.085), a); add(T(new THREE.CylinderGeometry(0.0, 0.05, 0.04, 4, 1), 0, 0.19, 0, 0, Math.PI / 4), a); add(T(new THREE.BoxGeometry(0.072, 0.06, 0.072), 0, 0.09), b); break;
    case 'tub': add(T(new THREE.CylinderGeometry(0.06, 0.05, 0.08, 16), 0, 0.04), a); add(T(new THREE.CylinderGeometry(0.063, 0.063, 0.012, 16), 0, 0.085), b); break;
    case 'jar': add(T(new THREE.CylinderGeometry(0.045, 0.045, 0.13, 14), 0, 0.065), a); add(T(new THREE.CylinderGeometry(0.042, 0.042, 0.03, 14), 0, 0.145), b); add(T(new THREE.CylinderGeometry(0.046, 0.046, 0.05, 14), 0, 0.07), b); break;
    case 'jug': add(T(new THREE.BoxGeometry(0.12, 0.2, 0.08), 0, 0.1), a); add(T(new THREE.CylinderGeometry(0.02, 0.02, 0.03, 10), -0.03, 0.215), b); add(T(new THREE.TorusGeometry(0.03, 0.01, 6, 10), 0.03, 0.2, 0, 0, Math.PI / 2), a); add(T(new THREE.BoxGeometry(0.1, 0.08, 0.082), 0, 0.1), b); break;
    case 'bar': add(T(new THREE.BoxGeometry(0.16, 0.025, 0.07), 0, 0.013), a); add(T(new THREE.BoxGeometry(0.05, 0.027, 0.072), 0.03, 0.013), b); break;
    case 'loaf': add(T(new THREE.CapsuleGeometry(0.055, 0.14, 4, 10), 0, 0.05, 0, 0, 0, Math.PI / 2, 1, 0.8, 1), a); add(T(new THREE.BoxGeometry(0.15, 0.01, 0.03), 0, 0.093), b); break;
    case 'fruit': add(T(new THREE.SphereGeometry(0.045, 12, 10), 0, 0.045), a); add(T(new THREE.CylinderGeometry(0.004, 0.004, 0.02, 4), 0, 0.095), b); break;
    case 'banana': add(T(new THREE.TorusGeometry(0.08, 0.018, 6, 12, Math.PI * 0.75), 0, 0.03, 0, Math.PI / 2, 0, 0.3), a); add(T(new THREE.TorusGeometry(0.08, 0.018, 6, 12, Math.PI * 0.75), 0.02, 0.05, 0.01, Math.PI / 2, 0, 0.5), a); break;
    case 'ring': add(T(new THREE.TorusGeometry(0.06, 0.018, 8, 18), 0, 0.018, 0, Math.PI / 2), a); break;
    case 'flatbox': add(T(new THREE.BoxGeometry(0.2, 0.04, 0.2), 0, 0.02), a); add(T(new THREE.BoxGeometry(0.12, 0.042, 0.12), 0, 0.02), b); break;
    case 'roll': add(T(new THREE.CylinderGeometry(0.05, 0.05, 0.2, 14), 0, 0.1), a); add(T(new THREE.CylinderGeometry(0.051, 0.051, 0.05, 14), 0, 0.1), b); break;
    default: add(T(new THREE.BoxGeometry(0.1, 0.15, 0.1), 0, 0.075), a);
  }
  const g = mergeGeometries(parts); g.computeBoundingBox(); g.computeVertexNormals();
  productGeoCache.set(pid, g); return g;
}
export const productMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.02 });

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

// ================================================================ eşya modelleri
// Yerel koordinat: genişlik x, derinlik z, ön yüz +z. Merkez = ayak izi merkezi.
// userData.surfaces: ürünlerin dizileceği yüzeyler [{y, x0, x1, z0, z1}]
const C = {
  white: () => mat(0xf3f3f1, { roughness: 0.5 }),
  metal: () => mat(0xb9bec6, { roughness: 0.35, metalness: 0.6 }),
  dark: () => mat(0x2c3038, { roughness: 0.5 }),
  wood: () => mat(0xa8774a, { roughness: 0.7 }),
  woodDark: () => mat(0x6f4a2c, { roughness: 0.7 }),
  accent: () => mat(0xff7a45, { roughness: 0.5 }),
  green: () => mat(0x2fb380, { roughness: 0.5 }),
  glass: () => new THREE.MeshPhysicalMaterial({ color: 0xdff2ff, roughness: 0.05, metalness: 0, transmission: 0, transparent: true, opacity: 0.22, depthWrite: false }),
};
function gondola(g, w, d) {
  // klasik market rafı
  const wm = C.white(), mm = C.metal();
  g.add(box(w - 0.04, 0.12, d - 0.1, C.dark(), 0, 0.06, 0));
  g.add(box(w - 0.04, 1.75, 0.05, wm, 0, 0.95, -d / 2 + 0.12));
  for (const sx of [-1, 1]) g.add(box(0.05, 1.8, d - 0.12, wm, sx * (w / 2 - 0.045), 0.9, 0));
  const ys = [0.16, 0.56, 0.96, 1.36]; const surfaces = [];
  ys.forEach(y => {
    g.add(box(w - 0.12, 0.03, d - 0.28, mm, 0, y, 0.02));
    g.add(box(w - 0.12, 0.05, 0.015, C.accent(), 0, y + 0.01, d / 2 - 0.13, false));
    surfaces.push({ y: y + 0.015, x0: -w / 2 + 0.1, x1: w / 2 - 0.1, z0: -d / 2 + 0.2, z1: d / 2 - 0.18 });
  });
  g.add(box(w - 0.04, 0.22, 0.04, C.accent(), 0, 1.9, -d / 2 + 0.12));
  return surfaces;
}
export function buildItemMesh(item) {
  const g = new THREE.Group(); const w = item.w, d = item.d; let surfaces = [];
  const ud = g.userData;
  switch (item.id) {
    case 'marketraf': case 'uzunraf': surfaces = gondola(g, w, d); break;
    case 'manav': {
      const wd = C.wood();
      g.add(box(w - 0.1, 0.55, d - 0.15, wd, 0, 0.275, 0));
      const t1 = box(w - 0.12, 0.08, 0.38, C.woodDark(), 0, 0.62, 0.18); t1.rotation.x = 0.18; g.add(t1);
      const t2 = box(w - 0.12, 0.08, 0.34, C.woodDark(), 0, 0.86, -0.2); t2.rotation.x = 0.18; g.add(t2);
      g.add(box(w - 0.1, 1.1, 0.05, wd, 0, 1.0, -d / 2 + 0.1));
      g.add(box(w - 0.1, 0.25, 0.06, C.green(), 0, 1.5, -d / 2 + 0.12));
      surfaces = [{ y: 0.66, x0: -w / 2 + 0.12, x1: w / 2 - 0.12, z0: 0.02, z1: 0.32, pile: true }, { y: 0.9, x0: -w / 2 + 0.12, x1: w / 2 - 0.12, z0: -0.36, z1: -0.06, pile: true }];
      break;
    }
    case 'firin': {
      const wd = C.wood();
      g.add(box(w - 0.1, 0.7, d - 0.2, wd, 0, 0.35, 0));
      g.add(box(w - 0.1, 0.04, d - 0.2, C.woodDark(), 0, 0.72, 0));
      g.add(box(w - 0.1, 0.04, 0.4, C.woodDark(), 0, 1.1, -0.15));
      for (const sx of [-1, 1]) g.add(box(0.05, 1.4, 0.05, C.woodDark(), sx * (w / 2 - 0.1), 0.9, -0.3));
      g.add(box(w - 0.1, 0.28, 0.04, mat(0xf2d24a), 0, 1.5, -0.3));
      surfaces = [{ y: 0.74, x0: -w / 2 + 0.12, x1: w / 2 - 0.12, z0: -0.2, z1: 0.32 }, { y: 1.12, x0: -w / 2 + 0.12, x1: w / 2 - 0.12, z0: -0.32, z1: 0.02 }];
      break;
    }
    case 'icecekdolap': {
      const body = mat(0x30353f, { roughness: 0.4 }), inner = mat(0xeef6fb, { emissive: 0xbfe6ff, emissiveIntensity: 0.35 });
      g.add(box(w - 0.04, 2.05, 0.06, body, 0, 1.025, -d / 2 + 0.06));
      for (const sx of [-1, 1]) g.add(box(0.06, 2.05, d - 0.08, body, sx * (w / 2 - 0.05), 1.025, 0));
      g.add(box(w - 0.04, 0.18, d - 0.08, body, 0, 0.09, 0)); g.add(box(w - 0.04, 0.22, d - 0.08, body, 0, 1.97, 0));
      g.add(box(w - 0.16, 1.7, 0.02, inner, 0, 1.03, -d / 2 + 0.1, false));
      g.add(box(w - 0.1, 0.12, 0.02, C.accent(), 0, 1.97, d / 2 - 0.03, false));
      const gl = mesh(boxGeo(w / 2 - 0.08, 1.7, 0.02), C.glass(), -w / 4 + 0.01, 1.03, d / 2 - 0.06, false, false); g.add(gl);
      const gl2 = gl.clone(); gl2.position.x = w / 4 - 0.01; g.add(gl2);
      g.add(box(0.02, 1.72, 0.04, body, 0, 1.03, d / 2 - 0.06));
      [0.22, 0.62, 1.02, 1.42].forEach(y => { g.add(box(w - 0.16, 0.02, d - 0.25, C.metal(), 0, y, 0, false)); surfaces.push({ y: y + 0.01, x0: -w / 2 + 0.12, x1: w / 2 - 0.12, z0: -d / 2 + 0.16, z1: d / 2 - 0.16 }); });
      ud.coolLight = true;
      break;
    }
    case 'sutdolap': {
      const body = mat(0xe9edf1, { roughness: 0.4 }), inner = mat(0xdde7ef, { emissive: 0xbfe6ff, emissiveIntensity: 0.25 });
      g.add(box(w - 0.04, 2.0, 0.1, body, 0, 1.0, -d / 2 + 0.08));
      for (const sx of [-1, 1]) g.add(box(0.06, 2.0, d - 0.1, body, sx * (w / 2 - 0.05), 1.0, 0));
      g.add(box(w - 0.04, 0.45, d - 0.1, body, 0, 0.225, 0.02));
      g.add(box(w - 0.04, 0.2, 0.55, body, 0, 1.92, -0.2));
      g.add(box(w - 0.04, 0.08, 0.03, mat(0x2f7fd8, { emissive: 0x2f7fd8, emissiveIntensity: 0.6 }), 0, 1.86, 0.09, false));
      g.add(box(w - 0.2, 1.4, 0.02, inner, 0, 1.15, -d / 2 + 0.14, false));
      [0.47, 0.85, 1.2, 1.52].forEach((y, i) => { const dz = i === 0 ? 0.3 : 0.18; g.add(box(w - 0.16, 0.02, 0.5, C.metal(), 0, y, -0.12 + (i === 0 ? 0.08 : 0), false)); surfaces.push({ y: y + 0.01, x0: -w / 2 + 0.12, x1: w / 2 - 0.12, z0: -0.34, z1: -0.34 + dz + 0.12 }); });
      ud.coolLight = true;
      break;
    }
    case 'dondurucu': {
      const body = mat(0xf4f6f8, { roughness: 0.35 });
      g.add(box(w - 0.06, 0.82, d - 0.12, body, 0, 0.41, 0));
      g.add(box(w - 0.2, 0.02, d - 0.26, mat(0xcfe9f7, { emissive: 0x9fd6f2, emissiveIntensity: 0.3 }), 0, 0.6, 0, false));
      const gl = mesh(boxGeo(w - 0.1, 0.02, d - 0.16), C.glass(), 0, 0.85, 0, false, false); g.add(gl);
      g.add(box(w - 0.06, 0.06, 0.04, mat(0x2f7fd8), 0, 0.84, d / 2 - 0.08));
      surfaces = [{ y: 0.61, x0: -w / 2 + 0.14, x1: w / 2 - 0.14, z0: -d / 2 + 0.16, z1: d / 2 - 0.16, lay: true }];
      break;
    }
    case 'kasa': {
      g.add(box(w - 0.1, 0.88, 0.62, C.wood(), 0, 0.44, 0.05));
      g.add(box(w - 0.06, 0.04, 0.66, mat(0x3a3f49), 0, 0.9, 0.05));
      g.add(box(1.1, 0.03, 0.36, mat(0x15171b, { roughness: 0.9 }), -0.3, 0.93, 0.1));
      g.add(box(0.06, 0.06, 0.4, C.metal(), 0.27, 0.95, 0.1));
      const scr = box(0.38, 0.26, 0.04, mat(0x1d2027), 0.62, 1.22, -0.16); scr.rotation.x = -0.25; g.add(scr);
      const glow = box(0.33, 0.21, 0.01, mat(0x9ff2c6, { emissive: 0x3fdc88, emissiveIntensity: 0.4 }), 0.62, 1.225, -0.135, false); glow.rotation.x = -0.25; g.add(glow); ud.screen = glow;
      g.add(cyl(0.025, 0.025, 0.25, 8, C.dark(), 0.62, 1.03, -0.18));
      g.add(box(0.12, 0.05, 0.18, C.dark(), 0.55, 0.96, 0.25));
      g.add(box(0.3, 0.12, 0.3, mat(0x9aa1ab), 0.62, 0.98, -0.18));
      ud.queueSide = true;
      break;
    }
    case 'selfkasa': {
      g.add(box(0.7, 0.85, 0.55, mat(0xe7eaee), 0, 0.425, 0));
      g.add(box(0.72, 0.04, 0.6, C.dark(), 0, 0.87, 0.02));
      const scr = box(0.45, 0.34, 0.05, C.dark(), 0, 1.25, -0.12); scr.rotation.x = -0.35; g.add(scr);
      const glow = box(0.4, 0.29, 0.01, mat(0x9fd7ff, { emissive: 0x4fb3ff, emissiveIntensity: 0.6 }), 0, 1.255, -0.093, false); glow.rotation.x = -0.35; g.add(glow); ud.screen = glow;
      g.add(cyl(0.02, 0.02, 0.35, 8, C.dark(), 0, 1.05, -0.17));
      g.add(box(0.7, 0.12, 0.04, C.green(), 0, 0.7, 0.28, false));
      break;
    }
    case 'deporaf': case 'palet': {
      if (item.id === 'deporaf') {
        const up = mat(0x2a5bb8, { roughness: 0.5 }), beam = mat(0xf28c28, { roughness: 0.5 });
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(box(0.07, 2.4, 0.07, up, sx * (w / 2 - 0.06), 1.2, sz * (d / 2 - 0.1)));
        [0.1, 0.9, 1.7].forEach(y => { for (const sz of [-1, 1]) g.add(box(w - 0.06, 0.08, 0.05, beam, 0, y, sz * (d / 2 - 0.1))); g.add(box(w - 0.12, 0.02, d - 0.2, mat(0x9a9fa6, { metalness: 0.5, roughness: 0.4 }), 0, y + 0.05, 0, false)); });
        ud.storageLevels = [0.16, 0.96, 1.76]; ud.storageCols = 3; ud.storageRows = 1;
      } else {
        for (const [px, pz] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) g.add(box(0.9, 0.12, 0.9, C.wood(), px, 0.06, pz));
        ud.storageLevels = [0.12, 0.62, 1.12]; ud.storageCols = 4; ud.storageRows = 4; ud.pallet = true;
      }
      ud.storageBoxes = new THREE.InstancedMesh(boxGeo(0.44, 0.42, 0.44), new THREE.MeshStandardMaterial({ map: TEX.cardboard, roughness: 0.85 }), 64);
      ud.storageBoxes.count = 0; ud.storageBoxes.castShadow = true; g.add(ud.storageBoxes);
      break;
    }
    case 'mudurmasa': {
      g.add(box(w - 0.2, 0.05, d - 0.25, C.woodDark(), 0, 0.75, 0));
      for (const sx of [-1, 1]) g.add(box(0.05, 0.73, d - 0.3, C.dark(), sx * (w / 2 - 0.15), 0.37, 0));
      const mon = box(0.55, 0.33, 0.03, C.dark(), 0.1, 1.05, -0.15); g.add(mon);
      g.add(box(0.5, 0.28, 0.01, mat(0x9fd7ff, { emissive: 0x4f9fdf, emissiveIntensity: 0.5 }), 0.1, 1.05, -0.134, false));
      g.add(cyl(0.02, 0.02, 0.15, 8, C.dark(), 0.1, 0.85, -0.17));
      g.add(box(0.4, 0.02, 0.14, C.dark(), 0.1, 0.785, 0.08));
      const chair = new THREE.Group(); chair.add(box(0.48, 0.07, 0.48, C.dark(), 0, 0.48, 0)); chair.add(box(0.48, 0.55, 0.06, C.dark(), 0, 0.8, 0.22)); chair.add(cyl(0.03, 0.03, 0.42, 8, C.metal(), 0, 0.24, 0));
      chair.position.set(0.1, 0, 0.42); g.add(chair);
      break;
    }
    case 'copkutu': g.add(cyl(0.2, 0.17, 0.7, 16, mat(0x6f7782, { metalness: 0.5, roughness: 0.4 }), 0, 0.35, 0)); g.add(cyl(0.21, 0.21, 0.04, 16, C.dark(), 0, 0.71, 0)); break;
    case 'konteyner': {
      const gm = mat(0x2e7d4f, { roughness: 0.6 });
      g.add(box(w - 0.2, 1.1, d - 0.2, gm, 0, 0.6, 0));
      const lid = box(w - 0.16, 0.06, d - 0.15, mat(0x24343a), 0, 1.18, 0); lid.rotation.x = -0.08; g.add(lid);
      for (const sx of [-1, 1]) g.add(cyl(0.06, 0.06, 0.06, 10, C.dark(), sx * (w / 2 - 0.3), 0.06, 0.25));
      break;
    }
    case 'kamera': {
      g.add(cyl(0.04, 0.05, 2.6, 10, mat(0x9aa1ab, { metalness: 0.5 }), 0, 1.3, 0));
      const head = new THREE.Group(); head.add(box(0.12, 0.12, 0.3, mat(0xf3f3f1), 0, 0, 0)); head.add(cyl(0.04, 0.04, 0.03, 12, C.dark(), 0, 0, 0.16)).rotation.x = Math.PI / 2;
      const led = box(0.02, 0.02, 0.02, mat(0xff3030, { emissive: 0xff2020, emissiveIntensity: 2 }), 0.04, 0.05, 0.14, false); head.add(led);
      head.position.set(0, 2.55, 0.1); head.rotation.x = 0.35; g.add(head); ud.camHead = head;
      break;
    }
    case 'bitki': case 'buyukbitki': {
      const s = item.id === 'bitki' ? 1 : 1.5;
      g.add(cyl(0.2 * s, 0.15 * s, 0.38 * s, 16, mat(0xd8d2c8), 0, 0.19 * s, 0));
      const lm = mat(0x3f8f45, { roughness: 0.8 }), lm2 = mat(0x56a85a, { roughness: 0.8 });
      for (let i = 0; i < 6; i++) { const l = mesh(new THREE.SphereGeometry(0.16 * s, 10, 8), i % 2 ? lm : lm2, rand(-0.1, 0.1) * s, (0.5 + i * 0.09) * s + 0.1, rand(-0.1, 0.1) * s); l.scale.set(1, 1.3, 1); g.add(l); }
      break;
    }
    case 'kampanya': {
      g.add(box(0.7, 0.9, 0.5, mat(0xff7a45), 0, 0.45, 0));
      const signTex = canvasTex(256, 256, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#ff7a45'; c.font = '900 64px sans-serif'; c.textAlign = 'center'; c.fillText('%25', 128, 120); c.fillStyle = '#2b2a33'; c.font = '800 30px sans-serif'; c.fillText('İNDİRİM', 128, 170); });
      g.add(cyl(0.02, 0.02, 0.8, 8, C.dark(), 0, 1.3, 0));
      g.add(box(0.6, 0.6, 0.03, new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.6 }), 0, 1.75, 0));
      for (let i = 0; i < 8; i++) g.add(box(0.14, 0.18, 0.1, mat(pick([0xd2432c, 0x2a5bb8, 0xf2b134, 0x3aa35a])), -0.24 + (i % 4) * 0.16, 0.99, -0.1 + Math.floor(i / 4) * 0.2));
      break;
    }
    case 'banko': {
      g.add(box(w - 0.3, 0.06, 0.45, C.wood(), 0, 0.45, 0));
      g.add(box(w - 0.3, 0.4, 0.05, C.wood(), 0, 0.72, -0.2));
      for (const sx of [-1, 1]) g.add(box(0.06, 0.45, 0.45, C.dark(), sx * (w / 2 - 0.25), 0.225, 0));
      break;
    }
    case 'lamba': case 'sokaklamba': {
      const tall = item.id === 'sokaklamba';
      const pm = mat(0x2c3038, { roughness: 0.4, metalness: 0.5 });
      if (tall) {
        g.add(cyl(0.06, 0.09, 4.2, 12, pm, 0, 2.1, 0));
        g.add(box(0.08, 0.08, 0.9, pm, 0, 4.15, 0.4));
        g.add(box(0.36, 0.1, 0.5, pm, 0, 4.1, 0.85));
      } else {
        g.add(cyl(0.18, 0.2, 0.04, 16, pm, 0, 0.02, 0)); g.add(cyl(0.02, 0.02, 1.6, 8, pm, 0, 0.82, 0));
        g.add(cyl(0.15, 0.25, 0.3, 16, mat(0xf3ead8, { side: THREE.DoubleSide }), 0, 1.72, 0));
      }
      const bulbM = new THREE.MeshStandardMaterial({ color: 0xfff3d0, emissive: 0xffd590, emissiveIntensity: 0 });
      const bulb = mesh(new THREE.SphereGeometry(tall ? 0.12 : 0.08, 12, 8), bulbM, 0, tall ? 4.02 : 1.65, tall ? 0.85 : 0, false, false); g.add(bulb);
      const pl = new THREE.PointLight(0xffd6a0, 0, tall ? 14 : 8, 1.8); pl.position.copy(bulb.position); pl.position.y -= 0.1; g.add(pl);
      ud.light = pl; ud.bulb = bulbM; ud.lightMax = tall ? 18 : 7;
      break;
    }
    case 'agac': g.add(...treeParts(1)); break;
    case 'cicek': {
      g.add(box(w - 0.2, 0.4, 0.6, mat(0x7a7f87), 0, 0.2, 0));
      g.add(box(w - 0.3, 0.05, 0.5, mat(0x4a3423), 0, 0.41, 0));
      for (let i = 0; i < 16; i++) { const x = rand(-w / 2 + 0.25, w / 2 - 0.25), z = rand(-0.2, 0.2); g.add(cyl(0.01, 0.01, 0.2, 4, mat(0x3f8f45), x, 0.52, z)); g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), mat(pick([0xff6f91, 0xffd23f, 0xffffff, 0xb57be0, 0xff8c42])), x, 0.64, z)); }
      break;
    }
    case 'reklam': {
      const pm = mat(0x5b616b, { metalness: 0.5, roughness: 0.4 });
      for (const sx of [-1, 1]) g.add(cyl(0.07, 0.07, 3.2, 10, pm, sx * 0.7, 1.6, 0));
      const tex = canvasTex(512, 256, (c) => {
        const gr = c.createLinearGradient(0, 0, 512, 256); gr.addColorStop(0, '#ff7a45'); gr.addColorStop(1, '#ffb347'); c.fillStyle = gr; c.fillRect(0, 0, 512, 256);
        c.fillStyle = '#fff'; c.font = '900 70px sans-serif'; c.textAlign = 'center'; c.fillText('MAHALLE', 256, 110); c.font = '800 54px sans-serif'; c.fillText('MARKET', 256, 172); c.font = '700 26px sans-serif'; c.fillText('Her gün taze, her gün yakın', 256, 222);
      });
      g.add(box(2.2, 1.2, 0.12, [pm, pm, pm, pm, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 }), pm], 0, 3.4, 0));
      break;
    }
  }
  ud.surfaces = surfaces;
  g.traverse(m => { if (m.isMesh && m.castShadow === undefined) m.castShadow = true; });
  return g;
}

// rafta ürün dizilimi -> yerel konum listesi
export function displaySlots(item, ud, pid) {
  const geo = productGeo(pid); const s = geo.boundingBox.getSize(new THREE.Vector3());
  const pos = [];
  for (const sf of ud.surfaces) {
    const lay = sf.lay; const sx = (lay ? s.y : s.x) + 0.015, sz = (lay ? s.x : s.z) + 0.015;
    const nx = Math.max(1, Math.floor((sf.x1 - sf.x0) / sx)), nz = Math.max(1, Math.floor((sf.z1 - sf.z0) / sz));
    const layers = sf.pile ? 2 : (lay ? 2 : 1);
    for (let l = 0; l < layers; l++) for (let k = nz - 1; k >= 0; k--) for (let i = 0; i < nx; i++) {
      const x = sf.x0 + (i + 0.5) * ((sf.x1 - sf.x0) / nx), z = sf.z0 + (k + 0.5) * ((sf.z1 - sf.z0) / nz);
      pos.push({ x: x + (sf.pile ? rand(-0.01, 0.01) : 0), y: sf.y + l * (lay ? s.x * 0.9 : s.y * 0.75), z, lay, rot: sf.pile ? rand(0, 6) : 0 });
    }
  }
  return pos;
}

// ================================================================ ağaç
export function treeParts(s = 1) {
  const parts = [];
  parts.push(cyl(0.1 * s, 0.16 * s, 2.2 * s, 8, mat(0x6b4a33, { roughness: 0.9 }), 0, 1.1 * s, 0));
  const lms = [mat(0x3e7a3a, { roughness: 0.85 }), mat(0x4c8c40, { roughness: 0.85 }), mat(0x356b33, { roughness: 0.85 })];
  const n = 7;
  for (let i = 0; i < n; i++) {
    const r = rand(0.55, 0.85) * s; const a = (i / n) * Math.PI * 2;
    const l = mesh(new THREE.IcosahedronGeometry(r, 2), pick(lms), Math.cos(a) * 0.45 * s, (2.3 + rand(-0.2, 0.6)) * s, Math.sin(a) * 0.45 * s);
    parts.push(l);
  }
  parts.push(mesh(new THREE.IcosahedronGeometry(0.8 * s, 2), lms[1], 0, 3.0 * s, 0));
  return parts;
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
export function makeTruck() {
  const g = new THREE.Group();
  const body = mat(0xf3f3f1, { roughness: 0.5 });
  g.add(box(5.2, 2.6, 2.3, body, -1.0, 1.95, 0));
  g.add(box(1.8, 2.0, 2.2, mat(0x2a5bb8, { roughness: 0.4, metalness: 0.3 }), 2.6, 1.5, 0));
  g.add(box(0.05, 0.8, 1.9, mat(0x1d2633, { roughness: 0.1, metalness: 0.6 }), 3.51, 1.9, 0, false));
  g.add(box(7.3, 0.3, 2.3, mat(0x2c3038), -0.15, 0.55, 0));
  const lm = new THREE.MeshStandardMaterial({ map: logoTex('TOPTAN GIDA'), roughness: 0.5 });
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
