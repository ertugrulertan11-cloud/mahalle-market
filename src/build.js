import * as THREE from 'three';
import { G, scene, mat, box, mesh, boxGeo, fmt, sfx } from './core.js';
import { ITEM_BY_ID, WALLS, OPENINGS, OPENING_BY_ID, FLOORS, FLOOR_BY_ID, WALL_H, FLOOR_H, PLOT_X0, PLOT_Z0, CHUNK, CHUNK_COLS, CHUNK_ROWS, chunkPrice, UPPER_FLOOR_EXTRA, LEVELS, W, H } from './data.js';
import { walls, floors, occ, pocc, holes, idx, inBounds, isOwned, placeProblem, edgeOwned, chunkBuyable, footprint, parseEdge } from './grid.js';
import { objects, placeObject, removeObject, renderWall, rebuildFloors, applyView, viewLevel, decorMap, structureChanged, flushStructure } from './store.js';
import { buildItemMesh } from './models.js';
import { repathAll, agents } from './sim.js';
import { rebuildPlotVisual } from './world.js';
import { toast, floatText, refreshPanel, confirmBox, updateBuildBar } from './ui.js';

export const B = { tool: null, rot: 0, ghost: null, drag: null, moving: null, hover: null };
const ghostOk = new THREE.MeshStandardMaterial({ color: 0x48e08a, transparent: true, opacity: 0.5, depthWrite: false, emissive: 0x1a7a40, emissiveIntensity: 0.4 });
const ghostBad = new THREE.MeshStandardMaterial({ color: 0xff5a5a, transparent: true, opacity: 0.5, depthWrite: false, emissive: 0x7a1a1a, emissiveIntensity: 0.4 });
const preview = new THREE.Group(); scene.add(preview);
let gridLines = null;
const LY = () => viewLevel() * FLOOR_H;

// ---------------------------------------------------------------- mod geçişleri
export function enterBuild() { G.mode = 'build'; if (G.view >= LEVELS) G.view = 0; applyView(); showGrid(true); updateBuildBar(); }
export function exitBuild() { cancelTool(); G.mode = 'play'; applyView(); showGrid(false); clearPreview(); updateBuildBar(); }
export function setTool(tool) { cancelTool(); B.tool = tool; if (tool.kind === 'item') makeGhost(ITEM_BY_ID[tool.id]); updateBuildBar(); }
export function cancelTool() {
  if (B.moving) { const m = B.moving; B.moving = null; placeObject(m.type, m.x, m.z, m.rot, m.extra); repathAll(); }
  if (B.ghost) { scene.remove(B.ghost); B.ghost = null; }
  B.tool = null; B.drag = null; B.dragInfo = null; clearPreview(); updateBuildBar();
}
function makeGhost(item) {
  if (B.ghost) scene.remove(B.ghost);
  const g = buildItemMesh(item);
  g.traverse(m => { if (m.isMesh) { m.material = ghostOk; m.castShadow = false; m.receiveShadow = false; } if (m.isLight) m.intensity = 0; });
  const arrow = mesh(new THREE.ConeGeometry(0.16, 0.36, 3), ghostOk, 0, 0.08, item.d / 2 + 0.35, false, false); arrow.rotation.x = Math.PI / 2; g.add(arrow);
  B.ghost = g; scene.add(g);
}
export function showGrid(on) {
  if (gridLines) { scene.remove(gridLines); gridLines = null; }
  if (!on) return;
  const pts = []; const y = LY() + 0.04;
  for (const k of G.S.chunks) {
    const [cx, cz] = k.split(',').map(Number); const x0 = PLOT_X0 + cx * CHUNK, z0 = PLOT_Z0 + cz * CHUNK;
    for (let i = 0; i <= CHUNK; i++) { pts.push(x0 + i, y, z0, x0 + i, y, z0 + CHUNK); pts.push(x0, y, z0 + i, x0 + CHUNK, y, z0 + i); }
  }
  const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  gridLines = new THREE.LineSegments(gg, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22 }));
  scene.add(gridLines);
}
function clearPreview() { while (preview.children.length) preview.remove(preview.children[0]); }

// ---------------------------------------------------------------- dekorasyon haritası
let decorMesh = null;
const _m4 = new THREE.Matrix4(), _c = new THREE.Color();
export function renderDecorOverlay() {
  if (decorMesh) { scene.remove(decorMesh); decorMesh.dispose(); decorMesh = null; }
  if (!G.decorOverlay) return;
  flushStructure();
  const l = viewLevel(); const cells = [];
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
    if (!isOwned(x, z)) continue;
    if (l > 0 && (!floors.has(`${x},${z},${l}`) || holes[l].has(idx(x, z)))) continue;
    if (occ[l][idx(x, z)]) continue;
    cells.push([x, z, decorMap[l][idx(x, z)]]);
  }
  if (!cells.length) return;
  const geo = new THREE.PlaneGeometry(0.94, 0.94).rotateX(-Math.PI / 2);
  decorMesh = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.55, depthWrite: false }), cells.length);
  cells.forEach(([x, z, v], i) => {
    _m4.makeTranslation(x + 0.5, l * FLOOR_H + 0.06, z + 0.5); decorMesh.setMatrixAt(i, _m4);
    const t = Math.max(0, Math.min(1, v / 5));
    if (v <= 0.05) _c.set(0x6b6f78); else _c.setHSL(t * 0.33, 0.85, 0.5);
    decorMesh.setColorAt(i, _c);
  });
  decorMesh.renderOrder = 2; scene.add(decorMesh);
}
export function toggleDecorOverlay(on = !G.decorOverlay) { G.decorOverlay = on; renderDecorOverlay(); }

// ---------------------------------------------------------------- yardımcılar
export function nearestEdge(p) {
  const rx = Math.round(p.x), rz = Math.round(p.z); const l = viewLevel();
  const dx = Math.abs(p.x - rx), dz = Math.abs(p.z - rz);
  if (dx < dz) return { key: `v,${rx},${Math.floor(p.z)},${l}`, dist: dx, along: p.z - Math.floor(p.z) };
  return { key: `h,${Math.floor(p.x)},${rz},${l}`, dist: dz, along: p.x - Math.floor(p.x) };
}
function edgeBox(key, color, h = WALL_H) {
  const { t, x, z, l } = parseEdge(key); const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.45, depthWrite: false });
  const g = new THREE.Group(); g.add(mesh(boxGeo(1, h, 0.2), m, 0, h / 2, 0, false, false));
  if (t === 'h') g.position.set(x + 0.5, l * FLOOR_H, z); else { g.position.set(x, l * FLOOR_H, z + 0.5); g.rotation.y = Math.PI / 2; }
  return g;
}
function cellQuad(x, z, color, l = viewLevel()) {
  const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.4, depthWrite: false });
  const q = mesh(new THREE.PlaneGeometry(0.96, 0.96), m, x + 0.5, l * FLOOR_H + 0.07, z + 0.5, false, false); q.rotation.x = -Math.PI / 2; return q;
}
function anchorFor(item, cell, rot) {
  const fw = rot % 2 ? item.d : item.w, fd = rot % 2 ? item.w : item.d;
  return [cell[0] - Math.floor((fw - 1) / 2), cell[1] - Math.floor((fd - 1) / 2), fw, fd];
}
function wallSegments(a, b, l) {
  const segs = []; const dx = b[0] - a[0], dz = b[1] - a[1];
  if (Math.abs(dx) >= Math.abs(dz)) { const s = Math.min(a[0], b[0]), e = Math.max(a[0], b[0]); for (let x = s; x < e; x++) segs.push(`h,${x},${a[1]},${l}`); }
  else { const s = Math.min(a[1], b[1]), e = Math.max(a[1], b[1]); for (let z = s; z < e; z++) segs.push(`v,${a[0]},${z},${l}`); }
  return segs;
}
function openingSegs(e, op) {
  const { t, x, z, l } = parseEdge(e.key); const k = (i) => t === 'h' ? `h,${x + i},${z},${l}` : `v,${x},${z + i},${l}`;
  if (op.span === 1) return [e.key];
  if (op.span === 2) return e.along > 0.5 ? [k(0), k(1)] : [k(-1), k(0)];
  return [k(-1), k(0), k(1)];
}
const spend = (n) => { G.S.money -= n; G.S.today.build += n; };
const objAtCell = (x, z, l) => inBounds(x, z) ? (objects.get(occ[l][idx(x, z)]) || objects.get(pocc[l][idx(x, z)]) || null) : null;

// ---------------------------------------------------------------- imleç olayları
export function buildPointer(type, p, e) {
  if (!p) return;
  const t = B.tool; const cell = [Math.floor(p.x), Math.floor(p.z)];
  B.hover = cell;
  if (!t) { clearPreview(); return; }
  if (t.kind === 'item' || (t.kind === 'move' && B.moving)) return itemTool(type, cell);
  if (t.kind === 'wall') return wallTool(type, p);
  if (t.kind === 'floor') return floorTool(type, cell);
  if (t.kind === 'opening') return openingTool(type, p);
  if (t.kind === 'paint') return paintTool(type, p);
  if (t.kind === 'move') return moveTool(type, cell);
  if (t.kind === 'sell') return sellTool(type, p, cell);
}
function itemTool(type, cell) {
  const item = B.moving ? ITEM_BY_ID[B.moving.type] : ITEM_BY_ID[B.tool.id];
  const l = viewLevel();
  const [ax, az, fw, fd] = anchorFor(item, cell, B.rot);
  const free = !!B.moving;
  const prob = placeProblem(item, ax, az, B.rot, l) || (!free && G.S.money < item.price ? 'Yeterli paran yok' : null);
  if (B.ghost) {
    B.ghost.position.set(ax + fw / 2, l * FLOOR_H + 0.01, az + fd / 2); B.ghost.rotation.y = B.rot * Math.PI / 2; B.ghost.visible = true;
    B.ghost.traverse(m => { if (m.isMesh) m.material = prob ? ghostBad : ghostOk; });
  }
  B.dragInfo = prob; updateBuildBar();
  if (type !== 'down') return;
  if (prob) { sfx.bad(); toast(prob, 'bad'); return; }
  if (B.moving) {
    const m = B.moving; B.moving = null; placeObject(m.type, ax, az, B.rot, { ...m.extra, level: l });
    scene.remove(B.ghost); B.ghost = null; B.tool = { kind: 'move' }; sfx.place(); repathAll(); updateBuildBar(); return;
  }
  spend(item.price); placeObject(item.id, ax, az, B.rot, { level: l }); sfx.place(); repathAll();
  floatText('-' + fmt(item.price), new THREE.Vector3(ax + fw / 2, l * FLOOR_H + 1.5, az + fd / 2), true);
  refreshPanel(); updateBuildBar(); if (G.decorOverlay) renderDecorOverlay();
}
function wallTool(type, p) {
  const v = [Math.round(p.x), Math.round(p.z)]; const l = viewLevel();
  const def = WALLS.find(w => w.id === B.tool.id);
  if (type === 'down') B.drag = { start: v };
  clearPreview();
  const segs = B.drag ? wallSegments(B.drag.start, v, l) : [];
  const valid = segs.filter(k => edgeOwned(k) && !walls.has(k));
  const cost = valid.length * def.price;
  if (!B.drag) { const mk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.1, 12), ghostOk); mk.position.set(v[0], l * FLOOR_H + 0.06, v[1]); preview.add(mk); }
  segs.forEach(k => preview.add(edgeBox(k, valid.includes(k) ? 0x48e08a : 0xff5a5a)));
  B.dragInfo = B.drag ? `${valid.length} m duvar · ${fmt(cost)}` : null; updateBuildBar();
  if (type === 'up' && B.drag) {
    B.drag = null; B.dragInfo = null; clearPreview();
    if (!valid.length) return;
    if (cost > G.S.money) { toast('Yeterli paran yok', 'bad'); sfx.bad(); return; }
    spend(cost);
    valid.forEach(k => { walls.set(k, { type: def.id, color: null, open: null }); renderWall(k); });
    structureChanged(); sfx.place(); repathAll(); refreshPanel(); updateBuildBar();
  }
}
function floorTool(type, cell) {
  const l = viewLevel();
  const def = FLOOR_BY_ID[B.tool.id] || { id: 'none', price: 0 };
  if (type === 'down') B.drag = { start: cell };
  clearPreview();
  const a = B.drag ? B.drag.start : cell;
  const x0 = Math.min(a[0], cell[0]), x1 = Math.max(a[0], cell[0]), z0 = Math.min(a[1], cell[1]), z1 = Math.max(a[1], cell[1]);
  const cells = []; let cost = 0;
  for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) {
    const k = `${x},${z},${l}`; const i = inBounds(x, z) ? idx(x, z) : -1;
    let ok = inBounds(x, z) && isOwned(x, z) && !holes[l].has(i);
    if (ok && def.id === 'none') ok = floors.has(k) && !(l > 0 && (occ[l][i] || pocc[l][i]));
    else if (ok) ok = floors.get(k) !== def.id && !(l > 0 && def.outdoor) && !(def.road && (occ[0][i]));
    if (cells.length < 900) preview.add(cellQuad(x, z, ok ? 0x48e08a : 0xff5a5a, l));
    if (ok) { cells.push(k); cost += def.price + (l > 0 && !floors.has(k) ? UPPER_FLOOR_EXTRA : 0); }
  }
  B.dragInfo = B.drag ? `${cells.length} m² · ${fmt(cost)}${l > 0 ? ' (kat döşemesi dahil)' : ''}` : null; updateBuildBar();
  if (type === 'up' && B.drag) {
    B.drag = null; B.dragInfo = null; clearPreview();
    if (!cells.length) return;
    if (cost > G.S.money) { toast('Yeterli paran yok', 'bad'); sfx.bad(); return; }
    spend(cost);
    cells.forEach(k => { if (def.id === 'none') floors.delete(k); else floors.set(k, def.id); });
    if (def.id === 'none' && l > 0) { // zemini kalkan katın duvarlarını da kaldır
      walls.forEach((w, k) => { const e = parseEdge(k); if (e.l === l && !edgeOwned(k)) { walls.delete(k); renderWall(k); } });
    }
    rebuildFloors(); sfx.place(); repathAll(); refreshPanel(); updateBuildBar(); if (G.decorOverlay) renderDecorOverlay();
  }
}
function openingTool(type, p) {
  const op = OPENING_BY_ID[B.tool.id];
  const e = nearestEdge(p); clearPreview();
  if (e.dist > 0.45) return;
  const segs = openingSegs(e, op);
  const ok = segs.every(k => walls.has(k) && !walls.get(k).open && edgeOwned(k)) && G.S.money >= op.price;
  segs.forEach(k => preview.add(edgeBox(k, ok ? 0x48e08a : 0xff5a5a)));
  if (type !== 'down') return;
  if (!ok) { sfx.bad(); toast(G.S.money < op.price ? 'Yeterli paran yok' : segs.every(k => walls.has(k)) ? 'Burası uygun değil' : `${op.name} ${op.span > 1 ? op.span + ' m düz' : 'bir'} duvarın üzerine yerleştirilir`, 'bad'); return; }
  spend(op.price);
  segs.forEach((k, i) => { walls.get(k).open = { id: op.id, part: i, pair: segs.slice() }; renderWall(k); });
  structureChanged(); sfx.place(); repathAll(); refreshPanel(); clearPreview(); updateBuildBar();
}
function paintTool(type, p) {
  const e = nearestEdge(p); clearPreview();
  if (e.dist > 0.45 || !walls.has(e.key)) return;
  const w = walls.get(e.key); const def = WALLS.find(x => x.id === w.type);
  preview.add(edgeBox(e.key, B.tool.color));
  if (type === 'down') B.drag = true; if (type === 'up') B.drag = null;
  if ((type === 'down' || (type === 'move' && B.drag)) && !def.glass && !def.tex && w.color !== B.tool.color) {
    if (G.S.money < 2) return; spend(2); w.color = B.tool.color; renderWall(e.key);
  }
}
function moveTool(type, cell) {
  clearPreview(); const l = viewLevel();
  const o = objAtCell(cell[0], cell[1], l);
  if (o) o.cells.forEach(([x, z]) => preview.add(cellQuad(x, z, 0x4fa3ff, l)));
  if (type !== 'down' || !o) return;
  B.moving = { type: o.type, x: o.x, z: o.z, rot: o.rot, extra: { id: o.id, product: o.product, stock: o.stock, level: o.level } };
  removeObject(o); B.rot = o.rot; makeGhost(ITEM_BY_ID[o.type]); repathAll(); updateBuildBar();
}
function sellTool(type, p, cell) {
  clearPreview(); const l = viewLevel();
  const o = objAtCell(cell[0], cell[1], l);
  const e = nearestEdge(p);
  let target = null;
  if (o) { target = { o }; o.cells.forEach(([x, z]) => preview.add(cellQuad(x, z, 0xff5a5a, l))); }
  else if (e.dist < 0.35 && walls.has(e.key)) { target = { wall: e.key }; preview.add(edgeBox(e.key, 0xff5a5a)); }
  if (type !== 'down' || !target) return;
  if (target.o) {
    const it = ITEM_BY_ID[o.type];
    if (it.kind === 'stairs' || it.kind === 'elevator') { /* üst kattaki boşluk kapanır */ }
    const refund = Math.round(it.price * 0.5);
    if (o.product && o.stock) G.S.storage[o.product] = (G.S.storage[o.product] || 0) + o.stock;
    removeObject(o); G.S.money += refund; floatText('+' + fmt(refund), new THREE.Vector3(o.x + o.fw / 2, l * FLOOR_H + 1.5, o.z + o.fd / 2));
    agents.forEach(a => { if (a.register === o || a.shelf === o) a.path = []; });
    if (it.kind === 'stairs' || it.kind === 'elevator') rebuildFloors();
  } else {
    const w = walls.get(target.wall);
    if (w.open) {
      const op = OPENING_BY_ID[w.open.id]; const pair = w.open.pair || [target.wall];
      pair.forEach(k => { const ww = walls.get(k); if (ww) { ww.open = null; renderWall(k); } });
      G.S.money += Math.round(op.price * 0.5);
    } else {
      const def = WALLS.find(x => x.id === w.type);
      walls.delete(target.wall); renderWall(target.wall); G.S.money += Math.round(def.price * 0.5);
    }
    structureChanged();
  }
  sfx.place(); repathAll(); refreshPanel(); clearPreview(); if (G.decorOverlay) renderDecorOverlay();
}
export function rotateTool() { B.rot = (B.rot + 1) % 4; sfx.click(); }

// ---------------------------------------------------------------- arazi modu
const landGroup = new THREE.Group(); scene.add(landGroup);
export const landLabels = [];
export function enterLand() { G.mode = 'land'; renderLand(); }
export function exitLand() { G.mode = 'play'; while (landGroup.children.length) landGroup.remove(landGroup.children[0]); landLabels.forEach(l => l.el.remove()); landLabels.length = 0; }
export function renderLand() {
  while (landGroup.children.length) landGroup.remove(landGroup.children[0]);
  landLabels.forEach(l => l.el.remove()); landLabels.length = 0;
  const price = chunkPrice(G.S.chunks.length);
  for (let cx = 0; cx < CHUNK_COLS; cx++) for (let cz = 0; cz < CHUNK_ROWS; cz++) {
    const k = cx + ',' + cz; if (G.S.chunks.includes(k)) continue;
    const buy = chunkBuyable(k);
    const m = new THREE.MeshBasicMaterial({ color: buy ? 0x2fb380 : 0x555a63, transparent: true, opacity: buy ? 0.32 : 0.22, depthWrite: false });
    const q = mesh(new THREE.PlaneGeometry(CHUNK - 0.3, CHUNK - 0.3), m, PLOT_X0 + cx * CHUNK + CHUNK / 2, 0.08, PLOT_Z0 + cz * CHUNK + CHUNK / 2, false, false);
    q.rotation.x = -Math.PI / 2; landGroup.add(q);
    if (buy) {
      const el = document.createElement('div'); el.className = 'landTag'; el.innerHTML = `<b>${fmt(price)}</b><span>${CHUNK}×${CHUNK} m</span>`;
      document.getElementById('bubbles').appendChild(el);
      landLabels.push({ el, pos: new THREE.Vector3(q.position.x, 0.5, q.position.z) });
    }
  }
}
export function landClick(p) {
  if (!p) return;
  const cx = Math.floor((p.x - PLOT_X0) / CHUNK), cz = Math.floor((p.z - PLOT_Z0) / CHUNK);
  const k = cx + ',' + cz;
  if (cx < 0 || cz < 0 || cx >= CHUNK_COLS || cz >= CHUNK_ROWS || G.S.chunks.includes(k)) return;
  if (!chunkBuyable(k)) { toast('Sadece arsana bitişik araziler satın alınabilir', 'bad'); sfx.bad(); return; }
  const price = chunkPrice(G.S.chunks.length);
  confirmBox('Arazi satın al', `${CHUNK}×${CHUNK} m yeni arazi <b>${fmt(price)}</b>. Satın almak istiyor musun?`, 'Satın al', () => {
    if (G.S.money < price) { toast('Yeterli paran yok', 'bad'); sfx.bad(); return; }
    spend(price); G.S.chunks.push(k); rebuildPlotVisual(); renderLand(); structureChanged(); sfx.level();
    toast('Arazi satın alındı', 'good'); refreshPanel();
  });
}
