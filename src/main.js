import * as THREE from 'three';
import { G, $, scene, camera, renderer, resize, clamp, lerp, makeTextures, sfx, native, fmt } from './core.js';
import { icon } from './icons.js';
import { PRODUCTS, START_CHUNKS, START_MONEY, GAME_VERSION, ITEM_BY_ID, W, SIDEWALK_Z0 } from './data.js';
import { walls, floors, occ, idx, inBounds } from './grid.js';
import { objects, placeObject, renderWall, rebuildFloors, clearWalls, initStoreMats, setWallsLow, registers, shelves, itemOf, objCenter, refreshStorageVisuals, animateDoors, ofKind } from './store.js';
import { makeThumbs } from './models.js';
import * as W_ from './world.js';
import { buildWorld, initTraffic, updateTraffic, updateSky, rebuildPlotVisual, initVehicles, van, truck, renderDock, applyShadowSetting } from './world.js';
import { agents, litter, updateSim, removeAgent, hireStaff, staffList, addLitter, cleanLitter, manualCheckout, regStaffed, freshToday, dockUnits, repathAll } from './sim.js';
import { B, buildPointer, cancelTool, exitBuild, rotateTool, landClick, landLabels, exitLand, setTool } from './build.js';
import { initUI, updateHUD, refreshPanel, openPanel, closePanel, currentPanel, toast, showMainMenu, showPause, hidePause, makeItemThumbs, renderBuildDock, toolbarAction, markToolbar, project, updateBuildBar } from './ui.js';

const SAVE_KEY = 'mahalleMarket_v2';
const SET_KEY = 'mahalleMarket_settings';

// ================================================================ başlatma
try { Object.assign(G.settings, JSON.parse(localStorage.getItem(SET_KEY) || '{}')); } catch (e) { }
resize();
makeTextures(); initStoreMats();
buildWorld(); initTraffic();
makeThumbs(renderer); makeItemThumbs();
initUI(); applyShadowSetting();
G.homeX = 32; initVehicles(G.homeX);
window.__litterCount = () => litter.length;

// ================================================================ durum
function baseState() {
  const prices = {}; PRODUCTS.forEach(p => prices[p.id] = p.base);
  return {
    version: GAME_VERSION, money: START_MONEY, xp: 0, level: 1, day: 1, time: 9, open: false, rating: 3.5,
    chunks: [...START_CHUNKS], walls: [], floors: [], objects: [], storage: {}, dock: {}, orders: [],
    prices, staff: [], mgr: { targets: {}, instant: false }, litter: [], today: freshToday(), history: [], stats: { sold: 0, revenue: 0 },
  };
}
function starterLayout(S) {
  // hazır küçük dükkan: 12 x 10 m
  const X0 = 26, X1 = 38, Z0 = 33, Z1 = 43;
  for (let x = X0; x < X1; x++) for (let z = Z0; z < Z1; z++) S.floors.push([x + ',' + z, 'fayans']);
  for (let x = X0 - 2; x < X1 + 2; x++) for (let z = Z1; z < Z1 + 1; z++) S.floors.push([x + ',' + z, 'beton']);
  const wl = (k, type = 'siva', color = 0xefe8dc) => S.walls.push([k, { type, color, open: null }]);
  for (let x = X0; x < X1; x++) { wl(`h,${x},${Z0}`); wl(`h,${x},${Z1}`, 'tugla'); }
  for (let z = Z0; z < Z1; z++) { wl(`v,${X0},${z}`); wl(`v,${X1},${z}`); }
  const setOpen = (keys, id) => keys.forEach((k, i) => { const w = S.walls.find(e => e[0] === k); w[1].open = { id, part: i, pair: keys }; });
  setOpen([`h,31,${Z1}`, `h,32,${Z1}`], 'otokapi');
  [27, 28, 29, 34, 35, 36].forEach(x => setOpen([`h,${x},${Z1}`], 'vitrin'));
  [35, 38].forEach(z => setOpen([`v,${X0},${z}`], 'pencere'));
  let id = 1; const ob = (type, x, z, rot, product = null, stock = 0) => S.objects.push({ id: id++, type, x, z, rot, product, stock });
  ob('marketraf', 27, 33, 0, 'makarna', 30); ob('marketraf', 29, 33, 0, 'cips', 30);
  ob('icecekdolap', 31, 33, 0, 'su', 36); ob('icecekdolap', 33, 33, 0, 'kola', 30);
  ob('deporaf', 35, 33, 0); ob('deporaf', 37, 35, 3);
  ob('manav', 28, 36, 0, 'elma', 45); ob('manav', 31, 36, 0, 'domates', 45); ob('firin', 34, 37, 0, 'ekmek', 30);
  ob('kasa', 28, 40, 0); ob('bitki', 26, 42, 0); ob('bitki', 37, 42, 0); ob('copkutu', 30, 42, 0); ob('lamba', 37, 39, 0); ob('lamba', 26, 36, 0);
  ob('konteyner', 24, 30, 1); ob('agac', 24, 42, 0); ob('agac', 39, 42, 0); ob('cicek', 34, 44 - 1, 0);
  S.objects = S.objects.filter(o => !(o.type === 'cicek'));
  S.storage = { makarna: 30, cips: 30, su: 36, kola: 36, elma: 30, domates: 30, ekmek: 30 };
  return S;
}
function clearWorld() {
  [...agents].forEach(removeAgent);
  [...objects.values()].forEach(o => scene.remove(o.mesh)); objects.clear(); occ.fill(0);
  clearWalls(); floors.clear(); rebuildFloors();
  [...litter].forEach(cleanLitter);
}
function loadState(data) {
  clearWorld();
  const S = G.S = Object.assign(baseState(), data);
  S.prices = { ...baseState().prices, ...(data.prices || {}) };
  S.mgr = { targets: {}, instant: false, ...(data.mgr || {}) };
  S.today = { ...freshToday(), ...(data.today || {}) };
  rebuildPlotVisual();
  S.floors.forEach(([k, t]) => floors.set(k, t)); rebuildFloors();
  S.walls.forEach(([k, w]) => { walls.set(k, { ...w }); }); walls.forEach((w, k) => renderWall(k));
  S.objects.forEach(o => placeObject(o.type, o.x, o.z, o.rot, { id: o.id, product: o.product, stock: o.stock }));
  (S.litter || []).forEach(([x, z]) => addLitter(x, z));
  (S.staff || []).forEach(s => hireStaff(s.role, s));
  van.state = 'parked'; van.x = G.homeX; truck.state = 'idle'; truck.x = -150;
  refreshStorageVisuals(); renderDock(dockUnits());
  setWallsLow(G.userWallsLow);
}
function serialize() {
  const S = G.S;
  return {
    ...S, version: GAME_VERSION,
    walls: [...walls.entries()].map(([k, w]) => [k, { type: w.type, color: w.color, open: w.open }]),
    floors: [...floors.entries()],
    objects: [...objects.values()].map(o => ({ id: o.id, type: o.type, x: o.x, z: o.z, rot: o.rot, product: o.product, stock: o.stock })),
    staff: staffList().map(a => ({ sid: a.sid, role: a.role, name: a.name, level: a.level, xp: a.xp, paused: a.paused })),
    litter: litter.map(l => [l.x, l.z]),
  };
}
function saveGame() {
  if (!G.running || !G.S) return;
  // minibüsteki ve yoldaki yük kaybolmasın
  const data = serialize();
  if (van.load) for (const pid in van.load) data.storage[pid] = (data.storage[pid] || 0) + van.load[pid];
  agents.forEach(a => { if (a.job && a.job.units) data.storage[a.job.pid] = (data.storage[a.job.pid] || 0) + a.job.units; });
  if (truck.cargo) truck.cargo.forEach(o => data.orders.push({ items: o.items, eta: 5 }));
  const json = JSON.stringify(data);
  try { if (native) native.saveGame(json); else localStorage.setItem(SAVE_KEY, json); } catch (e) { console.error(e); }
}
function readSave() {
  try { const s = native ? native.loadGame() : localStorage.getItem(SAVE_KEY); return s ? JSON.parse(s) : null; } catch (e) { return null; }
}
window.__hasSave = () => !!readSave();
window.__saveGame = saveGame;
window.__applySettings = () => { localStorage.setItem(SET_KEY, JSON.stringify(G.settings)); resize(); applyShadowSetting(); };

// ================================================================ oyun akışı
function startRunning() {
  G.running = true; G.paused = false; showMainMenu(false);
  $('#hud').classList.add('show'); $('#toolbar').classList.add('show');
  cam.yaw = 0.35; cam.pitch = 0.9; cam.dist = 30; cam.target.set(32, 0, 37);
  updateHUD(); markToolbar();
}
window.__newGame = () => {
  loadState(starterLayout(baseState())); startRunning();
  setTimeout(() => toast(`${icon('info', 16)} Hoş geldin! Mağazanı açmak için üstteki <b>KAPALI</b> düğmesine tıkla.`, 'good', 7000), 600);
};
window.__continueGame = () => { const d = readSave(); if (!d) return window.__newGame(); loadState(d); startRunning(); };
window.__toMenu = () => {
  G.running = false; closePanel(); if (G.mode === 'build') exitBuild(); if (G.mode === 'land') exitLand();
  $('#hud').classList.remove('show'); $('#toolbar').classList.remove('show'); showMainMenu(true);
};
G.userWallsLow = false;
window.__toggleWalls = () => { G.userWallsLow = !G.userWallsLow; if (G.mode !== 'build') setWallsLow(G.userWallsLow); sfx.click(); toast(G.userWallsLow ? 'Duvarlar alçaltıldı' : 'Duvarlar tam yükseklikte'); };

// menü arka planı: hazır dükkânın vitrin görüntüsü
loadState(starterLayout(baseState()));
showMainMenu(true);

// ================================================================ kamera (RTS)
const cam = { target: new THREE.Vector3(32, 0, 37), yaw: 0.35, pitch: 0.9, dist: 30, vel: new THREE.Vector3() };
const keys = {};
let drag = null; const mouse = new THREE.Vector2(); let mouseIn = true;
const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
function groundPoint(cx, cy) {
  const n = new THREE.Vector2(cx / innerWidth * 2 - 1, -(cy / innerHeight) * 2 + 1);
  ray.setFromCamera(n, camera); const p = new THREE.Vector3();
  return ray.ray.intersectPlane(plane, p) ? p : null;
}
function updateCamera(dt) {
  if (!G.running) {
    cam.yaw += dt * 0.05; cam.pitch = 0.55; cam.dist = 34; cam.target.set(32, 1.5, 38);
  } else if (!G.paused) {
    const sp = 22 * G.settings.camSpeed * (cam.dist / 30) * dt;
    let mx = 0, mz = 0;
    if (!document.activeElement || document.activeElement.tagName !== 'INPUT') {
      if (keys['w'] || keys['arrowup']) mz -= 1; if (keys['s'] || keys['arrowdown']) mz += 1;
      if (keys['a'] || keys['arrowleft']) mx -= 1; if (keys['d'] || keys['arrowright']) mx += 1;
      if (keys['q']) cam.yaw += dt * 1.6 * G.settings.camSpeed; if (keys['e']) cam.yaw -= dt * 1.6 * G.settings.camSpeed;
    }
    if (G.settings.edgeScroll && mouseIn && !drag) {
      const m = 12; if (lastMX < m) mx -= 1; if (lastMX > innerWidth - m) mx += 1; if (lastMY < m) mz -= 1; if (lastMY > innerHeight - m) mz += 1;
    }
    if (mx || mz) {
      const s = Math.sin(cam.yaw), c = Math.cos(cam.yaw);
      cam.target.x += (mx * c + mz * s) * sp; cam.target.z += (-mx * s + mz * c) * sp;
    }
    cam.target.x = clamp(cam.target.x, -30, 90); cam.target.z = clamp(cam.target.z, -10, 62);
  }
  const cp = Math.cos(cam.pitch);
  camera.position.set(cam.target.x + Math.sin(cam.yaw) * cp * cam.dist, cam.target.y + Math.sin(cam.pitch) * cam.dist, cam.target.z + Math.cos(cam.yaw) * cp * cam.dist);
  camera.lookAt(cam.target);
}

// ================================================================ girdi
let lastMX = 0, lastMY = 0, downAt = null;
canvas().addEventListener('contextmenu', e => e.preventDefault());
function canvas() { return renderer.domElement; }
canvas().addEventListener('pointerdown', e => {
  if (!G.running || G.paused) return;
  canvas().setPointerCapture(e.pointerId);
  downAt = { x: e.clientX, y: e.clientY, b: e.button, moved: false };
  if (e.button === 2 || e.button === 1) { drag = { b: e.button, x: e.clientX, y: e.clientY }; return; }
  if (e.button === 0) {
    const p = groundPoint(e.clientX, e.clientY);
    if (G.mode === 'build') buildPointer('down', p, e);
    else if (G.mode === 'land') landClick(p);
    else playClick(p);
  }
});
canvas().addEventListener('pointermove', e => {
  lastMX = e.clientX; lastMY = e.clientY;
  if (downAt && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 4) downAt.moved = true;
  if (drag) {
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY;
    if (drag.b === 2) { cam.yaw -= dx * 0.005; cam.pitch = clamp(cam.pitch + dy * 0.004, 0.35, 1.45); }
    else { const s = cam.dist * 0.0022, sn = Math.sin(cam.yaw), cs = Math.cos(cam.yaw); cam.target.x -= (dx * cs + dy * sn) * s; cam.target.z -= (-dx * sn + dy * cs) * s; }
    return;
  }
  if (!G.running || G.paused) return;
  const p = groundPoint(e.clientX, e.clientY);
  if (G.mode === 'build') buildPointer('move', p, e);
  else hoverCursor(p);
});
canvas().addEventListener('pointerup', e => {
  if (drag && e.button === drag.b) {
    drag = null;
    if (e.button === 2 && downAt && !downAt.moved && G.mode === 'build' && B.tool) { cancelTool(); renderBuildDock(); }
  } else if (e.button === 0 && G.mode === 'build' && G.running) buildPointer('up', groundPoint(e.clientX, e.clientY), e);
  downAt = null;
});
canvas().addEventListener('pointerleave', () => { mouseIn = false; });
canvas().addEventListener('pointerenter', () => { mouseIn = true; });
canvas().addEventListener('wheel', e => { if (!G.running || G.paused) return; cam.dist = clamp(cam.dist * (1 + Math.sign(e.deltaY) * 0.1), 7, 85); e.preventDefault(); }, { passive: false });

function objAt(p) { if (!p) return null; const x = Math.floor(p.x), z = Math.floor(p.z); if (!inBounds(x, z)) return null; return objects.get(occ[idx(x, z)]) || null; }
function litterAt(p) { if (!p) return null; return litter.find(l => Math.abs(l.mesh.position.x - p.x) < 0.5 && Math.abs(l.mesh.position.z - p.z) < 0.5); }
function hoverCursor(p) {
  const o = objAt(p); const l = litterAt(p);
  const k = o && ['shelf', 'register', 'storage', 'desk'].includes(itemOf(o).kind);
  canvas().style.cursor = k || l ? 'pointer' : 'default';
}
function playClick(p) {
  const l = litterAt(p); if (l) { cleanLitter(l); sfx.click(); return; }
  const o = objAt(p); if (!o) return;
  const kind = itemOf(o).kind;
  if (kind === 'register') { if (!manualCheckout(o)) { if (!o.queue.length) toast('Kasada bekleyen müşteri yok'); } return; }
  if (kind === 'shelf') return openPanel('shelf', o);
  if (kind === 'storage') return openPanel('stock');
  if (kind === 'desk') return openPanel('staff');
}
window.addEventListener('keydown', e => {
  const k = e.key.toLowerCase(); keys[k] = true;
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
  if (!G.running) return;
  if (k === 'escape') {
    if (G.paused) { hidePause(); return; }
    if ($('#modal').classList.contains('show')) { $('#modal').classList.remove('show'); return; }
    if (G.mode === 'build' && (B.tool || B.moving)) { cancelTool(); renderBuildDock(); return; }
    if (G.mode === 'build') { exitBuild(); markToolbar(); return; }
    if (G.mode === 'land') { exitLand(); markToolbar(); return; }
    if (currentPanel()) { closePanel(); return; }
    showPause(); return;
  }
  if (G.paused) return;
  if (G.mode === 'build') {
    if (k === 'r') { rotateTool(); return; }
    if (k === 'x' || k === 'delete') { setTool({ kind: 'sell' }); renderBuildDock(); return; }
    if (k === 'm') { setTool({ kind: 'move' }); renderBuildDock(); return; }
  }
  const map = { b: 'build', l: 'land', t: 'stock', y: 'restock', p: 'prices', h: 'staff', i: 'stats' };
  if (map[k]) toolbarAction(map[k]);
  if (k === 'v') window.__toggleWalls();
  if (k === 'o') $('#hOpen').click();
});
window.addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);
window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

// ================================================================ dünya üstü işaretler
const marks = new Map(); // obj id -> el
function updateMarks() {
  const want = new Map();
  if (G.running) {
    registers().forEach(r => { const c = r.queue[0]; if (c && !regStaffed(r) && c.slotIdx === 0 && !(c.path && c.path.length)) want.set(r.id, ['reg', r, `${icon('register', 16)}<span>Ödeme al</span>`]); });
    shelves().forEach(o => { if (o.product && o.stock === 0) want.set(o.id, ['empty', o, `${icon('alert', 15)}<span>Boş</span>`]); });
  }
  marks.forEach((el, id) => { if (!want.has(id)) { el.remove(); marks.delete(id); } });
  want.forEach(([cls, o, html], id) => {
    let el = marks.get(id);
    if (!el) { el = document.createElement('div'); el.className = 'mark ' + cls; el.innerHTML = html; if (cls === 'reg') el.onclick = () => manualCheckout(o); $('#bubbles').appendChild(el); marks.set(id, el); }
    const p = project(objCenter(o).setY(2.6)); el.style.left = p.x + 'px'; el.style.top = p.y + 'px'; el.style.display = p.vis ? 'flex' : 'none';
  });
}

// ================================================================ güncelleme bildirimi
if (native && native.onUpdate) native.onUpdate(info => {
  toast(`${icon('download', 16)} Yeni sürüm (${info.version}) indirildi. Yüklemek için tıkla, oyun yeniden başlar.`, 'good', 15000, () => { saveGame(); native.relaunch(); });
});

// ================================================================ ana döngü
let last = performance.now(), hudT = 0, saveT = 0, panelT = 0;
const doorPos = [];
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (G.running && !G.paused) {
    updateSim(dt);
    saveT += dt; if (saveT > 60) { saveT = 0; saveGame(); }
    panelT += dt; if (panelT > 1) { panelT = 0; if (currentPanel() && currentPanel() !== 'prices') refreshPanel(); }
  }
  updateTraffic(dt);
  doorPos.length = 0; agents.forEach(a => doorPos.push(a.pos));
  animateDoors(dt, doorPos);
  updateCamera(dt);
  updateSky(G.S ? G.S.time : 10, cam.target);
  W_.cullBuildings(camera.position, cam.target);
  // baloncuklar
  agents.forEach(a => {
    if (!a.bubble) return; a.bubble.t -= dt;
    if (a.bubble.t <= 0 || !a.mesh.visible) { a.bubble.el.style.display = 'none'; return; }
    const p = project(a.pos.clone().setY(2.15)); a.bubble.el.style.left = p.x + 'px'; a.bubble.el.style.top = p.y + 'px'; a.bubble.el.style.display = p.vis ? 'flex' : 'none';
  });
  landLabels.forEach(l => { const p = project(l.pos); l.el.style.left = p.x + 'px'; l.el.style.top = p.y + 'px'; l.el.style.display = p.vis ? 'flex' : 'none'; });
  updateMarks();
  hudT -= dt; if (hudT <= 0) { hudT = 0.25; if (G.running) updateHUD(); }
  renderer.render(scene, camera);
}
requestAnimationFrame(loop);
setTimeout(() => $('#loading').classList.add('hide'), 300);
window.addEventListener('beforeunload', () => saveGame());

// test kancası
window.__mm = { W_, scene, renderer, updateSimRaw: (n, dt) => { for (let i = 0; i < n; i++) updateSim(dt); }, G, objects, agents, litter, walls, floors, cam, van, truck, saveGame, setTool, buildPointer, toolbarAction, openPanel };
