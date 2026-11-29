import * as THREE from 'three';
import { G, scene, mat, box, mesh, boxGeo, TEX, clamp } from './core.js';
import { ITEM_BY_ID, WALLS, OPENINGS, OPENING_BY_ID, FLOORS, FLOOR_BY_ID, WALL_H, FLOOR_H, LEVELS, W, H, SIDEWALK_Z0, PLOT_FRONT_Z } from './data.js';
import { occ, pocc, holes, idx, nid, walls, floors, footprint, parseEdge, setLinks, accessCells, backCells, FRONT, inBounds, isOwned, asphaltReach, isAsphalt, walkable } from './grid.js';
import { buildItemMesh, displaySlots, productGeo, productMat } from './models.js';
import { lampLights, nightMats } from './world.js';

// ================================================================ kat grupları
export const levelGroups = [];
for (let l = 0; l < LEVELS; l++) { const g = new THREE.Group(); g.position.y = l * FLOOR_H; scene.add(g); levelGroups.push(g); }
const wallGroups = levelGroups.map(g => { const w = new THREE.Group(); g.add(w); return w; });
const floorGroups = levelGroups.map(g => { const f = new THREE.Group(); g.add(f); return f; });
export const roofGroup = new THREE.Group(); scene.add(roofGroup);
G.view = 0; // 0..LEVELS-1 = kat, LEVELS = çatı görünümü
export function applyView() {
  const V = G.view;
  levelGroups.forEach((g, l) => g.visible = V >= LEVELS || l <= V);
  roofGroup.visible = V >= LEVELS;
  const low = G.mode === 'build' || G.userWallsLow;
  wallMeshes.forEach((g, key) => { const l = parseEdge(key).l; g.scale.y = (low && V < LEVELS && l === V) ? 0.2 : 1; });
  postMeshes.forEach((p, k) => { const l = +k.split(',')[2]; p.scale.y = (low && V < LEVELS && l === V) ? 0.2 : 1; });
}
export const viewLevel = () => Math.min(G.view, LEVELS - 1);

// ================================================================ eşyalar
export const objects = new Map();
let nextId = 1;
export const itemOf = o => ITEM_BY_ID[o.type];
export function placeObject(type, x, z, rot, extra = {}) {
  const item = ITEM_BY_ID[type];
  const { cells, fw, fd } = footprint(item, x, z, rot);
  const o = { id: extra.id || nextId++, type, x, z, rot, level: 0, product: null, stock: 0, ...extra };
  nextId = Math.max(nextId, o.id + 1);
  Object.assign(o, { cells, fw, fd, queue: [], cashier: null, reserved: null, rep: null });
  const layer = item.walk ? pocc : occ;
  cells.forEach(([cx, cz]) => layer[o.level][idx(cx, cz)] = o.id);
  if (item.kind === 'stairs') cells.forEach(([cx, cz]) => holes[o.level + 1].add(idx(cx, cz)));
  if (item.kind === 'elevator') for (let k = o.level + 1; k < LEVELS; k++) cells.forEach(([cx, cz]) => holes[k].add(idx(cx, cz)));
  o.mesh = buildItemMesh(item);
  o.mesh.position.set(x + fw / 2, 0, z + fd / 2);
  o.mesh.rotation.y = rot * Math.PI / 2;
  o.mesh.traverse(m => { if (m.isMesh) { m.receiveShadow = true; if (m.castShadow !== false) m.castShadow = true; } });
  if (item.kind === 'elevator') buildShaft(o);
  levelGroups[o.level].add(o.mesh);
  objects.set(o.id, o);
  const ud = o.mesh.userData;
  if (ud.light) { ud.light.userData.max = ud.lightMax; lampLights.push(ud.light); ud.bulb.userData.maxE = 2; nightMats.push(ud.bulb); }
  if (ud.glowMat) { ud.glowMat.userData.maxE = 1.2; nightMats.push(ud.glowMat); }
  updateDisplay(o);
  if (item.kind === 'storage') refreshStorageVisuals();
  structureChanged();
  return o;
}
export function removeObject(o) {
  const item = ITEM_BY_ID[o.type]; const layer = item.walk ? pocc : occ;
  o.cells.forEach(([cx, cz]) => { if (layer[o.level][idx(cx, cz)] === o.id) layer[o.level][idx(cx, cz)] = 0; });
  if (item.kind === 'stairs') o.cells.forEach(([cx, cz]) => holes[o.level + 1].delete(idx(cx, cz)));
  if (item.kind === 'elevator') for (let k = o.level + 1; k < LEVELS; k++) o.cells.forEach(([cx, cz]) => holes[k].delete(idx(cx, cz)));
  if (o.shaft) o.shaft.forEach(s => s.parent && s.parent.remove(s));
  levelGroups[o.level].remove(o.mesh); objects.delete(o.id);
  const ud = o.mesh.userData;
  if (ud.light) { const i = lampLights.indexOf(ud.light); if (i >= 0) lampLights.splice(i, 1); const j = nightMats.indexOf(ud.bulb); if (j >= 0) nightMats.splice(j, 1); }
  if (ud.glowMat) { const j = nightMats.indexOf(ud.glowMat); if (j >= 0) nightMats.splice(j, 1); }
  if (item.kind === 'storage') refreshStorageVisuals();
  structureChanged();
}
function buildShaft(o) {
  o.shaft = [];
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xcfe8f5, roughness: 0.05, transparent: true, opacity: 0.25, depthWrite: false });
  const fm = mat(0x9aa1ab, { metalness: 0.7, roughness: 0.3 });
  for (let l = o.level; l < LEVELS; l++) {
    const g = new THREE.Group(); g.position.set(o.x + o.fw / 2, 0, o.z + o.fd / 2); g.rotation.y = o.rot * Math.PI / 2;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(box(0.1, WALL_H, 0.1, fm, sx * 0.95, WALL_H / 2, sz * 0.95));
    g.add(mesh(boxGeo(0.02, WALL_H, 1.9), glass, -0.97, WALL_H / 2, 0, false, false), mesh(boxGeo(0.02, WALL_H, 1.9), glass, 0.97, WALL_H / 2, 0, false, false), mesh(boxGeo(1.9, WALL_H, 0.02), glass, 0, WALL_H / 2, -0.97, false, false));
    g.add(box(2, 0.12, 2, fm, 0, WALL_H - 0.06, 0));
    if (l === o.level) { const cab = new THREE.Group(); cab.add(box(1.7, 0.08, 1.7, mat(0xd8dce2, { metalness: 0.6 }), 0, 0.04, 0)); cab.add(box(1.7, 2.2, 0.05, mat(0xd8dce2, { metalness: 0.6, roughness: 0.3 }), 0, 1.1, -0.82)); g.add(cab); o.cab = cab; }
    levelGroups[l].add(g); o.shaft.push(g);
  }
}
export const objCenter = o => new THREE.Vector3(o.x + o.fw / 2, (o.level || 0) * FLOOR_H, o.z + o.fd / 2);
export const ofKind = k => [...objects.values()].filter(o => ITEM_BY_ID[o.type].kind === k);
export const shelves = () => ofKind('shelf');
export const registers = () => [...objects.values()].filter(o => ['register', 'selfcheck'].includes(ITEM_BY_ID[o.type].kind));
export function appeal() { let a = 0; objects.forEach(o => a += ITEM_BY_ID[o.type].appeal || 0); return a; }
export function salesBonus() { let b = 0; objects.forEach(o => b += ITEM_BY_ID[o.type].bonus || 0); return Math.min(0.2, b); }

const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3();
export function updateDisplay(o) {
  const item = ITEM_BY_ID[o.type]; if (item.kind !== 'shelf') return;
  const ud = o.mesh.userData;
  if (ud.display && (ud.displayPid !== o.product)) { o.mesh.remove(ud.display); ud.display.dispose(); ud.display = null; }
  if (!o.product) return;
  if (!ud.display) {
    const slots = displaySlots(item, ud, o.product);
    const im = new THREE.InstancedMesh(productGeo(o.product), productMat, slots.length);
    slots.forEach((s, i) => { _e.set(s.lay ? -Math.PI / 2 : 0, s.ry || 0, 0); _q.setFromEuler(_e); const sc = s.scale || 1; _m4.compose(_v.set(s.x, s.y, s.z), _q, _s.set(sc, sc, sc)); im.setMatrixAt(i, _m4); });
    im.castShadow = true; im.receiveShadow = true;
    ud.display = im; ud.displayPid = o.product; ud.slotCount = slots.length; o.mesh.add(im);
  }
  ud.display.count = o.stock > 0 ? Math.max(1, Math.min(ud.slotCount, Math.ceil(ud.slotCount * o.stock / item.cap))) : 0;
}

// ================================================================ depo
export function storageCap() { let c = 0; objects.forEach(o => { const it = ITEM_BY_ID[o.type]; if (it.kind === 'storage') c += it.cap; }); return c; }
export function storageUsed() { let u = 0; for (const k in G.S.storage) u += G.S.storage[k]; return u; }
export function storageFree() { return Math.max(0, storageCap() - storageUsed()); }
export function refreshStorageVisuals() {
  const racks = ofKind('storage'); if (!racks.length) return;
  const fill = clamp(storageUsed() / Math.max(1, storageCap()), 0, 1);
  racks.forEach(o => {
    const ud = o.mesh.userData, it = ITEM_BY_ID[o.type]; const w = it.w;
    const slots = [];
    ud.storageLevels.forEach(y => {
      if (ud.pallet) { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) slots.push([-0.75 + i * 0.5, y + 0.21, -0.75 + j * 0.5]); }
      else for (let i = 0; i < ud.storageCols; i++) slots.push([-w / 2 + 0.38 + i * ((w - 0.76) / Math.max(1, ud.storageCols - 1)), y + 0.24, 0]);
    });
    const n = Math.round(slots.length * fill);
    slots.forEach((s, i) => { _m4.makeTranslation(s[0], s[1], s[2]); ud.storageBoxes.setMatrixAt(i, _m4); });
    ud.storageBoxes.count = Math.min(n, slots.length); ud.storageBoxes.instanceMatrix.needsUpdate = true;
  });
}

// ================================================================ duvarlar
export const wallMeshes = new Map();
const postMeshes = new Map();
const plasterMats = new Map();
let brickMat, glassWallMat, concreteMat, woodMat;
export function initStoreMats() {
  const t = (src, ry) => { const x = src.clone(); x.needsUpdate = true; x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set(1, ry); return x; };
  brickMat = new THREE.MeshStandardMaterial({ map: t(TEX.brick, 2.8), roughness: 0.9 });
  concreteMat = new THREE.MeshStandardMaterial({ map: t(TEX.floors.beton, 2.8), roughness: 0.95, color: 0xdddddd });
  woodMat = new THREE.MeshStandardMaterial({ map: t(TEX.floors.parke, 2.8), roughness: 0.7 });
  glassWallMat = new THREE.MeshPhysicalMaterial({ color: 0xcfe8f5, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.3, depthWrite: false });
}
function wallMat(w) {
  const def = WALLS.find(x => x.id === w.type) || WALLS[0];
  if (def.glass) return glassWallMat;
  if (def.tex === 'brick') return brickMat;
  if (def.tex === 'concrete') return concreteMat;
  if (def.tex === 'wood') return woodMat;
  const c = w.color ?? def.color;
  if (!plasterMats.has(c)) plasterMats.set(c, new THREE.MeshStandardMaterial({ color: c, map: TEX.plaster, roughness: 0.9 }));
  return plasterMats.get(c);
}
const frameM = () => mat(0x3a3f49, { roughness: 0.4, metalness: 0.4 });
function edgeTransform(key, g) {
  const { t, x, z } = parseEdge(key);
  if (t === 'h') { g.position.set(x + 0.5, 0, z); g.rotation.y = 0; } else { g.position.set(x, 0, z + 0.5); g.rotation.y = Math.PI / 2; }
}
export function renderWall(key) {
  const { l } = parseEdge(key);
  const old = wallMeshes.get(key); if (old) wallGroups[l].remove(old);
  const w = walls.get(key); if (!w) { wallMeshes.delete(key); renderPosts(key); return; }
  const g = new THREE.Group(); const m = wallMat(w); const T = 0.14;
  const piece = (y0, y1) => { const p = mesh(boxGeo(1, y1 - y0, T), m, 0, (y0 + y1) / 2, 0); if (m === glassWallMat) p.castShadow = false; g.add(p); return p; };
  const op = w.open && OPENING_BY_ID[w.open.id];
  const flip = parseEdge(key).t === 'v' ? -1 : 1;
  if (!op) piece(0, WALL_H);
  else if (op.kind === 'door') {
    const fm = frameM();
    if (op.garage) {
      piece(2.55, WALL_H);
      const part = w.open.part, n = (w.open.pair || [key]).length;
      g.add(box(1, 0.1, T + 0.08, mat(0xf2c230), 0, 2.5, 0));
      if (part === 0) g.add(box(0.1, 2.55, T + 0.08, mat(0xf2c230), -0.47 * flip, 1.275, 0));
      if (part === n - 1) g.add(box(0.1, 2.55, T + 0.08, mat(0xf2c230), 0.47 * flip, 1.275, 0));
      const roll = new THREE.Group();
      for (let k = 0; k < 9; k++) roll.add(box(1, 0.26, 0.05, mat(0xb9bec6, { metalness: 0.5, roughness: 0.4 }), 0, 0.14 + k * 0.27, 0));
      g.add(roll); g.userData.roll = roll;
    } else if (op.span === 1) {
      piece(2.25, WALL_H);
      g.add(box(0.06, 2.25, T + 0.04, fm, -0.47, 1.125, 0), box(0.06, 2.25, T + 0.04, fm, 0.47, 1.125, 0));
      const door = new THREE.Group(); door.position.set(-0.44, 0, 0);
      door.add(box(0.86, 2.15, 0.05, mat(op.staff ? 0x6f7782 : 0x8a5a3a, { roughness: 0.6 }), 0.43, 1.08, 0));
      door.add(box(0.04, 0.04, 0.14, mat(0xd8d8d8, { metalness: 0.8, roughness: 0.3 }), 0.78, 1.05, 0));
      if (op.staff) { const sg = new THREE.MeshStandardMaterial({ map: TEX.staffSign, roughness: 0.6 }); door.add(box(0.4, 0.14, 0.06, sg, 0.43, 1.65, 0)); }
      g.add(door); g.userData.swing = door;
    } else {
      piece(2.25, WALL_H);
      const glass = new THREE.MeshPhysicalMaterial({ color: 0xd6eef8, roughness: 0.05, transparent: true, opacity: 0.35, depthWrite: false });
      const side = (w.open.part === 0 ? -1 : 1) * flip;
      g.add(box(1, 0.12, T + 0.06, fm, 0, 2.2, 0));
      g.add(box(0.07, 2.25, T + 0.06, fm, side * 0.47, 1.125, 0));
      const leaf = new THREE.Group();
      leaf.add(mesh(boxGeo(0.95, 2.12, 0.03), glass, 0, 1.08, 0, false));
      leaf.add(box(0.95, 0.06, 0.05, fm, 0, 2.12, 0), box(0.95, 0.06, 0.05, fm, 0, 0.04, 0), box(0.05, 2.12, 0.05, fm, side * 0.45, 1.08, 0));
      g.add(leaf); g.userData.slide = leaf; g.userData.slideDir = side;
    }
  } else {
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
  wallGroups[l].add(g); wallMeshes.set(key, g);
  renderPosts(key); applyView();
}
function vertsOf(key) { const { t, x, z } = parseEdge(key); return t === 'h' ? [[x, z], [x + 1, z]] : [[x, z], [x, z + 1]]; }
function renderPosts(key) {
  const { l } = parseEdge(key);
  for (const [vx, vz] of vertsOf(key)) {
    const k = vx + ',' + vz + ',' + l;
    const touching = [`h,${vx},${vz},${l}`, `h,${vx - 1},${vz},${l}`, `v,${vx},${vz},${l}`, `v,${vx},${vz - 1},${l}`].filter(e => walls.has(e));
    const old = postMeshes.get(k); if (old) { wallGroups[l].remove(old); postMeshes.delete(k); }
    if (!touching.length) continue;
    const m = wallMat(walls.get(touching[0]));
    const p = new THREE.Group(); p.add(box(0.16, WALL_H + 0.02, 0.16, m === glassWallMat ? frameM() : m, 0, (WALL_H + 0.02) / 2, 0)); p.position.set(vx, 0, vz);
    wallGroups[l].add(p); postMeshes.set(k, p);
  }
}
export function clearWalls() { wallMeshes.forEach((g, k) => wallGroups[parseEdge(k).l].remove(g)); postMeshes.forEach((p, k) => wallGroups[+k.split(',')[2]].remove(p)); wallMeshes.clear(); postMeshes.clear(); walls.clear(); }
export function animateDoors(dt, positions, vehicles) {
  wallMeshes.forEach((g, key) => {
    const u = g.userData; if (!u.slide && !u.swing && !u.roll) return;
    const l = parseEdge(key).l; const c = g.position; let near = false;
    for (const p of positions) if (Math.abs(p.y - l * FLOOR_H) < 1 && Math.abs(p.x - c.x) < 1.6 && Math.abs(p.z - c.z) < 1.6) { near = true; break; }
    if (u.roll) for (const v of vehicles) if (Math.abs(v.x - c.x) < 5 && Math.abs(v.z - c.z) < 5) { near = true; break; }
    u.t = clamp((u.t || 0) + (near ? dt * 2 : -dt * 1.5), 0, 1);
    if (u.slide) u.slide.position.x = u.slideDir * u.t * 0.85;
    if (u.swing) u.swing.rotation.y = -u.t * 1.4;
    if (u.roll) { u.roll.position.y = u.t * 2.3; u.roll.scale.y = 1 - u.t * 0.85; }
  });
}

// ================================================================ zemin
const floorGeo0 = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
const slabGeo = new THREE.BoxGeometry(1, 0.2, 1).translate(0, -0.1, 0);
const floorMats = {};
const slabSide = () => mat(0xcfccc6, { roughness: 0.9 });
function floorMat(t) {
  if (!floorMats[t]) {
    const map = t === 'asfalt' ? TEX.asphaltTile : t === 'cim' ? TEX.grassTile : t === 'kaldirim' ? TEX.paver : TEX.floors[t];
    floorMats[t] = new THREE.MeshStandardMaterial({ map, roughness: t === 'mermer' ? 0.25 : t === 'fayans' ? 0.4 : 0.8, metalness: 0 });
  }
  return floorMats[t];
}
export function rebuildFloors() {
  floorGroups.forEach(fg => { while (fg.children.length) { const c = fg.children[0]; fg.remove(c); c.dispose?.(); } });
  const by = {};
  floors.forEach((t, k) => { const [x, z, l] = k.split(',').map(Number); if (l > 0 && holes[l].has(idx(x, z))) return; ((by[l] ||= {})[t] ||= []).push([x, z]); });
  for (const l in by) for (const t in by[l]) {
    const list = by[l][t]; const L = +l;
    const im = L === 0 ? new THREE.InstancedMesh(floorGeo0, floorMat(t), list.length) : new THREE.InstancedMesh(slabGeo, [slabSide(), slabSide(), floorMat(t), slabSide(), slabSide(), slabSide()], list.length);
    list.forEach(([x, z], i) => { _m4.makeTranslation(x + 0.5, L === 0 ? (t === 'asfalt' ? 0.022 : 0.025) : 0, z + 0.5); im.setMatrixAt(i, _m4); });
    im.receiveShadow = true; im.castShadow = L > 0; floorGroups[L].add(im);
  }
  const ent = []; for (let x = 0; x < W; x++) if (floors.get(`${x},${PLOT_FRONT_Z},0`) === 'asfalt' && isOwned(x, PLOT_FRONT_Z)) ent.push(x);
  if (ent.length) {
    const im = new THREE.InstancedMesh(floorGeo0, floorMat('asfalt'), ent.length * 2);
    ent.forEach((x, i) => { for (let k = 0; k < 2; k++) { _m4.makeTranslation(x + 0.5, 0.158, SIDEWALK_Z0 + k + 0.5); im.setMatrixAt(i * 2 + k, _m4); } });
    im.receiveShadow = true; floorGroups[0].add(im);
  }
  structureChanged();
}

// ================================================================ yapı değişince: bağlantılar, çatı, ışıklar, dekor, otopark
export function structureChanged() { G.structDirty = true; }
export function flushStructure() {
  if (!G.structDirty) return; G.structDirty = false;
  rebuildLinks(); rebuildRoof(); rebuildInteriorLights(); computeDecor(); computeParking();
}
function rebuildLinks() {
  const list = [];
  objects.forEach(o => {
    const it = ITEM_BY_ID[o.type];
    if (it.kind === 'stairs') {
      const ent = accessCells(o), ex = backCells(o);
      const axis = o.rot % 2 ? 1 : 0; const key = c => c[axis];
      ent.sort((a, b) => key(a) - key(b)); ex.sort((a, b) => key(a) - key(b));
      for (let i = 0; i < Math.min(ent.length, ex.length); i++) list.push({ a: nid(ent[i][0], ent[i][1], o.level), b: nid(ex[i][0], ex[i][1], o.level + 1), cost: it.fast ? 4 : 7 });
    } else if (it.kind === 'elevator') {
      const ac = accessCells(o)[0]; if (!ac) return;
      for (let a = o.level; a < LEVELS; a++) for (let b = a + 1; b < LEVELS; b++) list.push({ a: nid(ac[0], ac[1], a), b: nid(ac[0], ac[1], b), cost: 8 + (b - a) * 2 });
    }
  });
  setLinks(list);
}
export const indoor = Array.from({ length: LEVELS }, () => new Uint8Array(W * H));
function computeIndoor(l) {
  const out = new Uint8Array(W * H); const q = [];
  for (let x = 0; x < W; x++) for (const z of [0, H - 1]) { out[idx(x, z)] = 1; q.push([x, z]); }
  for (let z = 0; z < H; z++) for (const x of [0, W - 1]) { out[idx(x, z)] = 1; q.push([x, z]); }
  while (q.length) {
    const [x, z] = q.pop();
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, nz = z + dz; if (!inBounds(nx, nz)) continue; const i = idx(nx, nz);
      if (out[i]) continue;
      const key = dx === 1 ? `v,${nx},${z},${l}` : dx === -1 ? `v,${x},${z},${l}` : dz === 1 ? `h,${x},${nz},${l}` : `h,${x},${z},${l}`;
      if (walls.has(key)) continue;
      out[i] = 1; q.push([nx, nz]);
    }
  }
  const res = indoor[l]; res.fill(0);
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) { const i = idx(x, z); if (!out[i] && isOwned(x, z) && (l === 0 || floors.has(`${x},${z},${l}`))) res[i] = 1; }
}
function rebuildRoof() {
  while (roofGroup.children.length) roofGroup.remove(roofGroup.children[0]);
  for (let l = 0; l < LEVELS; l++) computeIndoor(l);
  const cells = [];
  for (let l = 0; l < LEVELS; l++) for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
    if (!indoor[l][idx(x, z)]) continue;
    if (l + 1 < LEVELS && floors.has(`${x},${z},${l + 1}`)) continue;
    cells.push([x, z, l]);
  }
  if (!cells.length) return;
  const set = new Set(cells.map(c => c.join(',')));
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.25, 1), mat(0x8f9399, { roughness: 0.95 }), cells.length);
  cells.forEach(([x, z, l], i) => { _m4.makeTranslation(x + 0.5, l * FLOOR_H + WALL_H + 0.125, z + 0.5); im.setMatrixAt(i, _m4); });
  im.castShadow = true; im.receiveShadow = true; roofGroup.add(im);
  const par = []; const pm = mat(0xd9d5ce, { roughness: 0.8 });
  cells.forEach(([x, z, l]) => {
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!set.has(`${x + dx},${z + dz},${l}`)) par.push([x + 0.5 + dx * 0.47, l * FLOOR_H + WALL_H + 0.45, z + 0.5 + dz * 0.47, dx !== 0]);
  });
  if (par.length) {
    const pg = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.5, 0.14), pm, par.length);
    par.forEach(([x, y, z, vert], i) => { _q.setFromEuler(_e.set(0, vert ? Math.PI / 2 : 0, 0)); _m4.compose(_v.set(x, y, z), _q, _s.set(1, 1, 1)); pg.setMatrixAt(i, _m4); });
    pg.castShadow = true; roofGroup.add(pg);
  }
  cells.forEach(([x, z, l]) => { if (Math.abs((x * 73856093) ^ (z * 19349663)) % 31 === 0) roofGroup.add(box(1.1, 0.7, 0.9, mat(0xb9bec6, { metalness: 0.4, roughness: 0.5 }), x + 0.5, l * FLOOR_H + WALL_H + 0.6, z + 0.5)); });
}
const interiorLights = [];
function rebuildInteriorLights() {
  interiorLights.forEach(l => { l.parent && l.parent.remove(l); const i = lampLights.indexOf(l); if (i >= 0) lampLights.splice(i, 1); }); interiorLights.length = 0;
  const cnt = new Map();
  for (let l = 0; l < LEVELS; l++) for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
    if (!indoor[l][idx(x, z)]) continue;
    const ck = Math.floor(x / 6) + ',' + Math.floor(z / 6) + ',' + l; const c = cnt.get(ck) || { n: 0, sx: 0, sz: 0, l }; c.n++; c.sx += x + 0.5; c.sz += z + 0.5; cnt.set(ck, c);
  }
  [...cnt.values()].filter(c => c.n >= 10).slice(0, 12).forEach(c => {
    const lt = new THREE.PointLight(0xfff1dc, 0, 11, 1.4); lt.position.set(c.sx / c.n, 2.6, c.sz / c.n); lt.userData.max = 9;
    levelGroups[c.l].add(lt); interiorLights.push(lt); lampLights.push(lt);
  });
}
export const decorMap = Array.from({ length: LEVELS }, () => new Float32Array(W * H));
function computeDecor() {
  for (let l = 0; l < LEVELS; l++) {
    const m = decorMap[l]; m.fill(0);
    floors.forEach((t, k) => { const [x, z, ll] = k.split(',').map(Number); if (ll === l) m[idx(x, z)] = FLOOR_BY_ID[t]?.decor || 0; });
  }
  objects.forEach(o => {
    const it = ITEM_BY_ID[o.type]; const v = it.decor; if (!v) return;
    const c = objCenter(o); const R = 4.5; const m = decorMap[o.level];
    for (let z = Math.floor(c.z - R); z <= c.z + R; z++) for (let x = Math.floor(c.x - R); x <= c.x + R; x++) {
      if (!inBounds(x, z)) continue; const d = Math.hypot(x + 0.5 - c.x, z + 0.5 - c.z); if (d > R) continue;
      m[idx(x, z)] += v * (1 - d / R) * 1.1;
    }
  });
}
export const decorAt = (x, z, l) => inBounds(x, z) ? decorMap[l][idx(x, z)] : 0;
export const parking = { spots: [], connected: 0, garages: [] };
function computeParking() {
  const reach = asphaltReach();
  parking.spots = ofKind('parking').map(o => {
    const ac = accessCells(o).filter(([x, z]) => reach.has(z * W + x));
    return { o, access: ac[0] || null };
  }).filter(s => s.access);
  parking.connected = parking.spots.length;
  const seen = new Set(); parking.garages = [];
  walls.forEach((w, k) => {
    if (!w.open || w.open.id !== 'garajkapi' || seen.has(k)) return;
    const pair = w.open.pair || [k]; pair.forEach(p => seen.add(p));
    const { l } = parseEdge(k); if (l !== 0) return;
    const mid = pair[Math.floor(pair.length / 2)]; const e = parseEdge(mid);
    const sides = e.t === 'h' ? [[e.x, e.z - 1], [e.x, e.z]] : [[e.x - 1, e.z], [e.x, e.z]];
    const out = sides.find(([x, z]) => reach.has(z * W + x)); const inside = sides.find(c => c !== out);
    if (out) parking.garages.push({ key: mid, out, inside, dir: e.t, pair });
  });
}
