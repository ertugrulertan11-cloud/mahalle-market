import * as THREE from 'three';
import { G, scene, mat, box, mesh, boxGeo, TEX, clamp } from './core.js';
import { lampLights, nightMats } from './world.js';
import { ITEM_BY_ID, WALLS, OPENINGS, FLOORS, WALL_H, PRODUCT_BY_ID } from './data.js';
import { occ, idx, walls, floors, footprint, edgeCells } from './grid.js';
import { buildItemMesh, displaySlots, productGeo, productMat } from './models.js';

// ================================================================ eşyalar
export const objects = new Map();
let nextId = 1;
export function placeObject(type, x, z, rot, extra = {}) {
  const item = ITEM_BY_ID[type];
  const { cells, fw, fd } = footprint(item, x, z, rot);
  const o = { id: extra.id || nextId++, type, x, z, rot, product: null, stock: 0, ...extra };
  nextId = Math.max(nextId, o.id + 1);
  Object.assign(o, { cells, fw, fd, queue: [], cashier: null, reserved: null });
  cells.forEach(([cx, cz]) => occ[idx(cx, cz)] = o.id);
  o.mesh = buildItemMesh(item);
  o.mesh.position.set(x + fw / 2, 0, z + fd / 2);
  o.mesh.rotation.y = rot * Math.PI / 2;
  o.mesh.traverse(m => { if (m.isMesh) { m.receiveShadow = true; if (m.castShadow !== false) m.castShadow = true; } });
  scene.add(o.mesh);
  objects.set(o.id, o);
  const ud0 = o.mesh.userData;
  if (ud0.light) { ud0.light.userData.max = ud0.lightMax; lampLights.push(ud0.light); ud0.bulb.userData.maxE = 2; nightMats.push(ud0.bulb); }
  updateDisplay(o);
  if (item.kind === 'storage') refreshStorageVisuals();
  return o;
}
export function removeObject(o) {
  o.cells.forEach(([cx, cz]) => { if (occ[idx(cx, cz)] === o.id) occ[idx(cx, cz)] = 0; });
  scene.remove(o.mesh); objects.delete(o.id);
  const ud0 = o.mesh.userData;
  if (ud0.light) { const i = lampLights.indexOf(ud0.light); if (i >= 0) lampLights.splice(i, 1); const j = nightMats.indexOf(ud0.bulb); if (j >= 0) nightMats.splice(j, 1); }
  if (ITEM_BY_ID[o.type].kind === 'storage') refreshStorageVisuals();
}
export const itemOf = o => ITEM_BY_ID[o.type];
export const objCenter = o => new THREE.Vector3(o.x + o.fw / 2, 0, o.z + o.fd / 2);
export const ofKind = k => [...objects.values()].filter(o => ITEM_BY_ID[o.type].kind === k);
export const shelves = () => ofKind('shelf');
export const registers = () => [...objects.values()].filter(o => ['register', 'selfcheck'].includes(ITEM_BY_ID[o.type].kind));
export function appeal() { let a = 0; objects.forEach(o => a += ITEM_BY_ID[o.type].appeal || 0); return a; }

// raf üzerindeki ürün görseli
export function updateDisplay(o) {
  const item = ITEM_BY_ID[o.type]; if (item.kind !== 'shelf') return;
  const ud = o.mesh.userData;
  if (ud.display && (ud.displayPid !== o.product)) { o.mesh.remove(ud.display); ud.display.dispose(); ud.display = null; }
  if (!o.product) return;
  if (!ud.display) {
    const slots = displaySlots(item, ud, o.product);
    const im = new THREE.InstancedMesh(productGeo(o.product), productMat, slots.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    slots.forEach((s, i) => { e.set(s.lay ? -Math.PI / 2 : 0, s.rot, 0); q.setFromEuler(e); m4.compose(new THREE.Vector3(s.x, s.y, s.z), q, new THREE.Vector3(1, 1, 1)); im.setMatrixAt(i, m4); });
    im.castShadow = true; im.receiveShadow = true;
    ud.display = im; ud.displayPid = o.product; ud.slotCount = slots.length; o.mesh.add(im);
  }
  ud.display.count = Math.min(ud.slotCount, Math.ceil(ud.slotCount * o.stock / item.cap));
}

// ================================================================ depo
export function storageCap() { let c = 0; objects.forEach(o => { const it = ITEM_BY_ID[o.type]; if (it.kind === 'storage') c += it.cap; }); return c; }
export function storageUsed() { let u = 0; for (const k in G.S.storage) u += G.S.storage[k]; return u; }
export function storageFree() { return Math.max(0, storageCap() - storageUsed()); }
const m4 = new THREE.Matrix4();
export function refreshStorageVisuals() {
  const racks = ofKind('storage'); if (!racks.length) return;
  const fill = clamp(storageUsed() / Math.max(1, storageCap()), 0, 1);
  racks.forEach(o => {
    const ud = o.mesh.userData, it = ITEM_BY_ID[o.type];
    const levels = ud.storageLevels, cols = ud.storageCols * (o.type === 'deporaf' ? 1 : 1), rows = ud.storageRows;
    const per = levels.length * cols * rows * (o.type === 'deporaf' ? 1 : 1);
    const slots = []; const w = it.w, d = it.d;
    levels.forEach((y, li) => {
      if (ud.pallet) { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) slots.push([-0.75 + i * 0.5, y + 0.21 + 0.0, -0.75 + j * 0.5]); }
      else for (let i = 0; i < cols; i++) slots.push([-w / 2 + 0.38 + i * ((w - 0.76) / (cols - 1)), y + 0.24, 0]);
    });
    const n = Math.round(slots.length * fill);
    slots.forEach((s, i) => { m4.makeTranslation(s[0], s[1], s[2]); ud.storageBoxes.setMatrixAt(i, m4); });
    ud.storageBoxes.count = Math.min(n, slots.length); ud.storageBoxes.instanceMatrix.needsUpdate = true;
  });
}

// ================================================================ duvarlar
const wallGroup = new THREE.Group(); scene.add(wallGroup);
export const wallMeshes = new Map();
const postMeshes = new Map();
const plasterMats = new Map();
function wallMat(w) {
  const def = WALLS.find(x => x.id === w.type);
  if (def.glass) return glassWallMat;
  if (def.tex === 'brick') return brickMat;
  const c = w.color ?? def.color;
  if (!plasterMats.has(c)) plasterMats.set(c, new THREE.MeshStandardMaterial({ color: c, map: TEX.plaster, roughness: 0.9 }));
  return plasterMats.get(c);
}
let brickMat, glassWallMat;
export function initStoreMats() {
  const bt = TEX.brick.clone(); bt.needsUpdate = true; bt.wrapS = bt.wrapT = THREE.RepeatWrapping; bt.repeat.set(1, 2.8);
  brickMat = new THREE.MeshStandardMaterial({ map: bt, roughness: 0.9 });
  glassWallMat = new THREE.MeshPhysicalMaterial({ color: 0xcfe8f5, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.3, depthWrite: false });
}
const frameM = () => mat(0x3a3f49, { roughness: 0.4, metalness: 0.4 });
export function parseEdge(key) { const [t, x, z] = key.split(','); return { t, x: +x, z: +z }; }
function edgeTransform(key, g) {
  const { t, x, z } = parseEdge(key);
  if (t === 'h') { g.position.set(x + 0.5, 0, z); g.rotation.y = 0; } else { g.position.set(x, 0, z + 0.5); g.rotation.y = Math.PI / 2; }
}
export function renderWall(key) {
  const old = wallMeshes.get(key); if (old) { wallGroup.remove(old); }
  const w = walls.get(key); if (!w) { wallMeshes.delete(key); renderPosts(key); return; }
  const g = new THREE.Group(); const m = wallMat(w); const T = 0.14;
  const piece = (y0, y1) => { const p = mesh(boxGeo(1, y1 - y0, T), m, 0, (y0 + y1) / 2, 0); if (m === glassWallMat) { p.castShadow = false; } g.add(p); return p; };
  const op = w.open && OPENINGS.find(o => o.id === w.open.id);
  if (!op) piece(0, WALL_H);
  else if (op.kind === 'door') {
    piece(2.25, WALL_H);
    const fm = frameM();
    if (op.span === 1) {
      g.add(box(0.06, 2.25, T + 0.04, fm, -0.47, 1.125, 0), box(0.06, 2.25, T + 0.04, fm, 0.47, 1.125, 0));
      const door = new THREE.Group(); door.position.set(-0.44, 0, 0);
      door.add(box(0.86, 2.15, 0.05, mat(0x8a5a3a, { roughness: 0.6 }), 0.43, 1.08, 0));
      door.add(box(0.04, 0.04, 0.14, mat(0xd8d8d8, { metalness: 0.8, roughness: 0.3 }), 0.78, 1.05, 0));
      g.add(door); g.userData.swing = door;
    } else {
      // 2 segmentlik otomatik kapı: her segment bir kanat
      const glass = new THREE.MeshPhysicalMaterial({ color: 0xd6eef8, roughness: 0.05, transparent: true, opacity: 0.35, depthWrite: false });
      const side = (w.open.part === 0 ? -1 : 1) * (parseEdge(key).t === 'v' ? -1 : 1);
      g.add(box(1, 0.12, T + 0.06, fm, 0, 2.2, 0));
      if (side < 0) g.add(box(0.07, 2.25, T + 0.06, fm, -0.47, 1.125, 0)); else g.add(box(0.07, 2.25, T + 0.06, fm, 0.47, 1.125, 0));
      const leaf = new THREE.Group();
      leaf.add(mesh(boxGeo(0.95, 2.12, 0.03), glass, 0, 1.08, 0, false));
      leaf.add(box(0.95, 0.06, 0.05, fm, 0, 2.12, 0), box(0.95, 0.06, 0.05, fm, 0, 0.04, 0), box(0.05, 2.12, 0.05, fm, side * 0.45, 1.08, 0));
      g.add(leaf); g.userData.slide = leaf; g.userData.slideDir = side;
    }
  } else { // pencere
    const big = op.big; const y0 = big ? 0.35 : 0.95, y1 = big ? 2.55 : 2.15;
    piece(0, y0); piece(y1, WALL_H);
    const fm = frameM();
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xcfe8f5, roughness: 0.05, transparent: true, opacity: 0.28, depthWrite: false });
    g.add(mesh(boxGeo(0.96, y1 - y0, 0.03), glass, 0, (y0 + y1) / 2, 0, false));
    g.add(box(1, 0.05, T + 0.06, fm, 0, y0, 0), box(1, 0.05, T + 0.06, fm, 0, y1, 0));
    g.add(box(0.05, y1 - y0, T + 0.04, fm, -0.475, (y0 + y1) / 2, 0), box(0.05, y1 - y0, T + 0.04, fm, 0.475, (y0 + y1) / 2, 0));
    if (!big) g.add(box(0.03, y1 - y0, 0.05, fm, 0, (y0 + y1) / 2, 0));
  }
  edgeTransform(key, g);
  g.scale.y = G.wallsLow ? 0.2 : 1;
  wallGroup.add(g); wallMeshes.set(key, g);
  renderPosts(key);
}
function vertsOf(key) { const { t, x, z } = parseEdge(key); return t === 'h' ? [[x, z], [x + 1, z]] : [[x, z], [x, z + 1]]; }
function renderPosts(key) {
  for (const [vx, vz] of vertsOf(key)) {
    const k = vx + ',' + vz;
    const touching = [`h,${vx},${vz}`, `h,${vx - 1},${vz}`, `v,${vx},${vz}`, `v,${vx},${vz - 1}`].filter(e => walls.has(e));
    const old = postMeshes.get(k); if (old) { wallGroup.remove(old); postMeshes.delete(k); }
    if (!touching.length) continue;
    const w = walls.get(touching[0]); const m = wallMat(w);
    const p = new THREE.Group(); p.add(box(0.16, WALL_H + 0.02, 0.16, m === glassWallMat ? frameM() : m, 0, (WALL_H + 0.02) / 2, 0)); p.position.set(vx, 0, vz);
    p.scale.y = G.wallsLow ? 0.2 : 1;
    wallGroup.add(p); postMeshes.set(k, p);
  }
}
export function setWallsLow(low) {
  G.wallsLow = low;
  wallMeshes.forEach(g => g.scale.y = low ? 0.2 : 1);
  postMeshes.forEach(p => p.scale.y = low ? 0.2 : 1);
}
export function clearWalls() { wallMeshes.forEach(g => wallGroup.remove(g)); postMeshes.forEach(p => wallGroup.remove(p)); wallMeshes.clear(); postMeshes.clear(); walls.clear(); }
// otomatik kapı animasyonu
export function animateDoors(dt, agentsPos) {
  wallMeshes.forEach((g, key) => {
    const u = g.userData; if (!u.slide && !u.swing) return;
    const c = g.position; let near = false;
    for (const p of agentsPos) if (Math.abs(p.x - c.x) < 1.6 && Math.abs(p.z - c.z) < 1.6) { near = true; break; }
    u.t = clamp((u.t || 0) + (near ? dt * 2.5 : -dt * 1.8), 0, 1);
    if (u.slide) u.slide.position.x = u.slideDir * u.t * 0.85;
    if (u.swing) u.swing.rotation.y = -u.t * 1.4;
  });
}

// ================================================================ zemin
const floorGroup = new THREE.Group(); scene.add(floorGroup);
const floorGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
const floorMats = {};
export function rebuildFloors() {
  while (floorGroup.children.length) { const c = floorGroup.children[0]; floorGroup.remove(c); c.dispose?.(); }
  const by = {};
  floors.forEach((t, k) => { (by[t] ||= []).push(k); });
  for (const t in by) {
    if (!floorMats[t]) floorMats[t] = new THREE.MeshStandardMaterial({ map: TEX.floors[t], roughness: t === 'mermer' ? 0.25 : t === 'fayans' ? 0.4 : 0.75, metalness: 0 });
    const im = new THREE.InstancedMesh(floorGeo, floorMats[t], by[t].length);
    by[t].forEach((k, i) => { const [x, z] = k.split(',').map(Number); m4.makeTranslation(x + 0.5, 0.025, z + 0.5); im.setMatrixAt(i, m4); });
    im.receiveShadow = true; floorGroup.add(im);
  }
  rebuildInteriorLights();
}
export function isIndoor(x, z) { return floors.has(x + ',' + z); }

// ================================================================ otomatik iç aydınlatma (gece)
const interiorLights = [];
export function rebuildInteriorLights() {
  interiorLights.forEach(l => { scene.remove(l); const i = lampLights.indexOf(l); if (i >= 0) lampLights.splice(i, 1); }); interiorLights.length = 0;
  const cnt = new Map();
  floors.forEach((t, k) => { const [x, z] = k.split(',').map(Number); const ck = Math.floor(x / 6) + ',' + Math.floor(z / 6); const c = cnt.get(ck) || { n: 0, sx: 0, sz: 0 }; c.n++; c.sx += x + 0.5; c.sz += z + 0.5; cnt.set(ck, c); });
  [...cnt.values()].filter(c => c.n >= 12).slice(0, 10).forEach(c => {
    const l = new THREE.PointLight(0xfff1dc, 0, 11, 1.4); l.position.set(c.sx / c.n, 2.9, c.sz / c.n); l.userData.max = 9; scene.add(l); interiorLights.push(l); lampLights.push(l);
  });
}
