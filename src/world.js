import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { G, scene, renderer, camera, mat, box, cyl, mesh, boxGeo, canvasTex, TEX, rand, pick, clamp, lerp } from './core.js';
import { treeParts, makeCar, makeVan, makeTruck, makeCarton } from './models.js';
import { PLOT_X0, PLOT_Z0, CHUNK, CHUNK_COLS, CHUNK_ROWS, SIDEWALK_Z0, ROAD_Z0 } from './data.js';

export const ROAD = { z0: ROAD_Z0, z1: ROAD_Z0 + 6, stopZ: ROAD_Z0 + 1.0, lane1: ROAD_Z0 + 3.0, lane2: ROAD_Z0 + 5.0 };
export const DOCK = { x: -14, stopX: -3.5, padX0: -17, padX1: -3, padZ: 41.6 };
export const cityBlocks = [];

// ---------------------------------------------------------------- gökyüzü + ışık
export const sky = new Sky(); sky.scale.setScalar(4000);
const skyU = sky.material.uniforms;
skyU.turbidity.value = 5; skyU.rayleigh.value = 1.4; skyU.mieCoefficient.value = 0.004; skyU.mieDirectionalG.value = 0.82;
scene.add(sky);
const pmrem = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene(); const envSky = new Sky(); envSky.scale.setScalar(1000); envScene.add(envSky);
Object.keys(skyU).forEach(k => { if (envSky.material.uniforms[k]) envSky.material.uniforms[k].value = skyU[k].value; });
let envRT = null;

export const sun = new THREE.DirectionalLight(0xffffff, 3);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 220 });
sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.04; sun.shadow.camera.updateProjectionMatrix();
scene.add(sun, sun.target);
export const hemi = new THREE.HemisphereLight(0xcfe6ff, 0x5b6b3e, 0.35); scene.add(hemi);
scene.fog = new THREE.Fog(0xcfe0ee, 120, 420);

export function applyShadowSetting() {
  const q = G.settings.shadows;
  sun.castShadow = q > 0; renderer.shadowMap.enabled = q > 0;
  const s = q >= 2 ? 4096 : 2048;
  if (sun.shadow.mapSize.x !== s) { sun.shadow.mapSize.set(s, s); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
  scene.traverse(o => { if (o.material) o.material.needsUpdate = true; });
}

const sunDir = new THREE.Vector3();
let lastEnvH = -99;
export const nightMats = []; export const lampLights = [];
export function dayFactor(h) {
  // 0 = gece, 1 = gündüz
  if (h >= 7 && h <= 18) return 1;
  if (h > 18 && h < 20.5) return 1 - (h - 18) / 2.5;
  if (h > 5 && h < 7) return (h - 5) / 2;
  return 0;
}
export function updateSky(h, target) {
  const day = dayFactor(h);
  // güneş yayı: 6:00 doğu, 12:00 tepe, 19:30 batı
  const t = (h - 6) / 13.5; const elev = Math.sin(clamp(t, -0.15, 1.15) * Math.PI) * 62 - 4; const az = 110 + t * 140;
  const phi = THREE.MathUtils.degToRad(90 - elev), theta = THREE.MathUtils.degToRad(az);
  sunDir.setFromSphericalCoords(1, phi, theta);
  skyU.sunPosition.value.copy(sunDir);
  const night = 1 - day;
  skyU.rayleigh.value = lerp(1.4, 0.3, night); skyU.turbidity.value = lerp(5, 1.5, night);
  // güneş ışığı / ay ışığı
  const elevN = clamp(elev / 25, 0, 1);
  if (elev > -2) {
    sun.position.copy(target).addScaledVector(sunDir, 120);
    sun.intensity = 2.9 * elevN * day + 0.05;
    const warm = 1 - clamp(elev / 18, 0, 1);
    sun.color.setRGB(1, lerp(0.97, 0.68, warm), lerp(0.92, 0.45, warm));
  } else {
    sun.position.copy(target).add(new THREE.Vector3(-40, 90, 30));
    sun.intensity = 0.35; sun.color.setRGB(0.6, 0.7, 1);
  }
  sun.target.position.copy(target);
  hemi.intensity = 0.18 + 0.5 * day;
  scene.environmentIntensity = 0.06 + 0.16 * day;
  renderer.toneMappingExposure = lerp(0.75, 0.95, day);
  scene.fog.color.setRGB(lerp(0.06, 0.8, day), lerp(0.08, 0.86, day), lerp(0.14, 0.93, day));
  if (Math.abs(h - lastEnvH) > 0.25 || !envRT) {
    lastEnvH = h;
    Object.keys(skyU).forEach(k => { if (envSky.material.uniforms[k]) envSky.material.uniforms[k].value = skyU[k].value; });
    envSky.material.uniforms.sunPosition.value.copy(sunDir);
    if (envRT) envRT.dispose();
    envRT = pmrem.fromScene(envScene, 0.04); scene.environment = envRT.texture;
  }
  const lights = clamp((0.6 - day) / 0.4, 0, 1);
  nightMats.forEach(m => m.emissiveIntensity = lights * (m.userData.maxE ?? 1));
  lampLights.forEach(l => l.intensity = lights * l.userData.max);
  return lights;
}

// ---------------------------------------------------------------- statik dünya
export function buildWorld() {
  // çimen
  const gt = TEX.grass.clone(); gt.needsUpdate = true; gt.repeat.set(90, 90);
  const grass = mesh(new THREE.PlaneGeometry(500, 500), new THREE.MeshStandardMaterial({ map: gt, roughness: 0.95 }), 30, 0, 0, false, true);
  grass.rotation.x = -Math.PI / 2; scene.add(grass);

  // kaldırımlar
  const sw = (x0, x1, z0, z1) => {
    const t = TEX.sidewalk.clone(); t.needsUpdate = true; t.repeat.set((x1 - x0) / 2, (z1 - z0) / 2);
    const m = mesh(boxGeo(x1 - x0, 0.15, z1 - z0), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), (x0 + x1) / 2, 0.075, (z0 + z1) / 2, false, true);
    scene.add(m);
  };
  sw(-200, 260, SIDEWALK_Z0, ROAD.z0);
  sw(-200, 260, ROAD.z1, ROAD.z1 + 2.5);
  // bordürler
  scene.add(box(460, 0.18, 0.15, mat(0xb4ada0), 30, 0.09, ROAD.z0 - 0.07, false));
  scene.add(box(460, 0.18, 0.15, mat(0xb4ada0), 30, 0.09, ROAD.z1 + 0.07, false));
  // yol
  const at = TEX.asphalt.clone(); at.needsUpdate = true; at.repeat.set(460 / 6, 1);
  const road = mesh(new THREE.PlaneGeometry(460, 6), new THREE.MeshStandardMaterial({ map: at, roughness: 0.92 }), 30, 0.01, ROAD.z0 + 3, false, true);
  road.rotation.x = -Math.PI / 2; scene.add(road);
  const lineM = mat(0xf2efe6, { roughness: 0.7 });
  for (let x = -200; x < 260; x += 6) scene.add(box(3, 0.01, 0.14, lineM, x, 0.02, ROAD.z0 + 4, false));
  scene.add(box(460, 0.01, 0.1, lineM, 30, 0.02, ROAD.z0 + 2, false));
  // park şeridi çizgileri
  for (let x = -200; x < 260; x += 6) scene.add(box(0.1, 0.01, 1.6, lineM, x, 0.02, ROAD.z0 + 1, false));

  buildCity();
  buildDepot();
  // sokak lambaları (bizim kaldırım + karşı kaldırım)
  for (let x = -60; x <= 120; x += 16) { streetLamp(x, SIDEWALK_Z0 + 1.6, 0, Math.abs(x - 32) < 50); streetLamp(x + 8, ROAD.z1 + 1.2, Math.PI, false); }
  // kaldırım ağaçları
  for (let x = -56; x <= 120; x += 16) if (x < PLOT_X0 - 18 || x > PLOT_X0 + CHUNK * CHUNK_COLS + 2) addTree(x, SIDEWALK_Z0 + 1, 0.8);
  for (let x = -52; x <= 120; x += 16) addTree(x, ROAD.z1 + 1.4, 0.8);
  // arsa arkasındaki park
  for (let i = 0; i < 60; i++) addTree(rand(-30, 90), rand(-40, PLOT_Z0 - 2), rand(0.8, 1.4));
  for (let i = 0; i < 25; i++) addTree(rand(PLOT_X0 + 48 + 3, PLOT_X0 + 48 + 8), rand(PLOT_Z0, 40), rand(0.8, 1.2));
  for (let i = 0; i < 14; i++) addTree(rand(-3, PLOT_X0 - 2), rand(PLOT_Z0, 22), rand(0.8, 1.2));
  // park edilmiş arabalar karşı tarafta
  for (let x = -40; x < 120; x += rand(9, 16)) { const c = makeCar(); c.position.set(x, 0, ROAD.z1 - 0.9); c.rotation.y = Math.PI; scene.add(c); }
}
function addTree(x, z, s) { const g = new THREE.Group(); g.add(...treeParts(s)); g.position.set(x, 0, z); g.rotation.y = rand(0, 6); scene.add(g); }
function streetLamp(x, z, ry, withLight) {
  const g = new THREE.Group(); const pm = mat(0x2c3038, { roughness: 0.4, metalness: 0.6 });
  g.add(cyl(0.07, 0.1, 5, 10, pm, 0, 2.5, 0));
  g.add(box(0.08, 0.08, 1.4, pm, 0, 4.95, 0.65));
  g.add(box(0.4, 0.12, 0.6, pm, 0, 4.9, 1.3));
  const bm = new THREE.MeshStandardMaterial({ color: 0xfff6dd, emissive: 0xffd9a0, emissiveIntensity: 0 }); bm.userData.maxE = 2.2; nightMats.push(bm);
  g.add(box(0.3, 0.03, 0.45, bm, 0, 4.83, 1.3, false));
  if (withLight) { const pl = new THREE.SpotLight(0xffd8a8, 0, 22, 1.0, 0.6, 1.4); pl.position.set(0, 4.75, 1.3); pl.target.position.set(0, 0, 2.2); g.add(pl, pl.target); pl.userData.max = 60; lampLights.push(pl); }
  g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
}

// ---------------------------------------------------------------- şehir binaları
function windowTex(cols, rows, style) {
  const lit = [];
  const t = canvasTex(cols * 32, rows * 48, (g, w, h) => {
    g.fillStyle = style.wall; g.fillRect(0, 0, w, h);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(c * 32 + 5, r * 48 + 9, 22, 32);
      g.fillStyle = style.glass; g.fillRect(c * 32 + 7, r * 48 + 10, 18, 28);
      g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(c * 32 + 7, r * 48 + 10, 18, 4);
      g.fillStyle = style.sill; g.fillRect(c * 32 + 4, r * 48 + 38, 24, 3);
    }
  });
  const e = canvasTex(cols * 32, rows * 48, (g, w, h) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (Math.random() < 0.45) { g.fillStyle = pick(['#ffd28a', '#ffe7b8', '#fff1d6', '#ffc76b']); g.fillRect(c * 32 + 7, r * 48 + 10, 18, 28); }
  });
  return [t, e];
}
const facadeStyles = [
  { wall: '#e8d5c0', glass: '#4b5d70', sill: '#b9a590' }, { wall: '#c9b3a3', glass: '#3e4f62', sill: '#9c8576' },
  { wall: '#d9dfe3', glass: '#44586d', sill: '#a8b0b6' }, { wall: '#efe2c4', glass: '#4f6175', sill: '#c2b08a' },
  { wall: '#b86e55', glass: '#3a4a5c', sill: '#8a4d3a' }, { wall: '#9fb2a4', glass: '#3c4e5f', sill: '#7a8c7f' },
  { wall: '#f1ece4', glass: '#506377', sill: '#c9c2b6' },
];
const awnColors = [0x2fb380, 0xd23c3c, 0x2a5bb8, 0xf2b134, 0x6b4a8f, 0x1f6f5c, 0xc85a2a];
function building(x, z, w, d, floors, ry = 0, shopfront = true) {
  const g = new THREE.Group();
  const st = pick(facadeStyles); const fh = 3.1; const groundH = shopfront ? 3.8 : fh;
  const hUp = (floors - 1) * fh;
  const cols = Math.max(2, Math.round(w / 2.4)), rows = Math.max(1, floors - 1);
  const [wt, we] = windowTex(cols, rows, st);
  const fm = new THREE.MeshStandardMaterial({ map: wt, emissiveMap: we, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.85 });
  fm.userData.maxE = 1.1; nightMats.push(fm);
  const plain = mat(new THREE.Color(st.wall).getHex(), { roughness: 0.9 });
  if (floors > 1) {
    const up = mesh(boxGeo(w, hUp, d), [plain, plain, plain, plain, fm, fm], 0, groundH + hUp / 2, 0); g.add(up);
  }
  // zemin kat
  if (shopfront) {
    g.add(box(w, groundH, d - 0.6, mat(0x2b2f36, { roughness: 0.6 }), 0, groundH / 2, -0.3));
    const glass = new THREE.MeshStandardMaterial({ color: 0x9fb9cc, roughness: 0.08, metalness: 0.6, emissive: 0xffe1a8, emissiveIntensity: 0 });
    glass.userData.maxE = 0.6; nightMats.push(glass);
    g.add(box(w - 0.6, 2.4, 0.05, glass, 0, 1.4, d / 2 - 0.6));
    const ac = pick(awnColors);
    const awn = box(w - 0.4, 0.08, 1.4, mat(ac, { roughness: 0.7 }), 0, 3.0, d / 2 + 0.05); awn.rotation.x = 0.28; g.add(awn);
    g.add(box(w - 0.4, 0.5, 0.08, mat(0xf3efe6), 0, 3.55, d / 2 - 0.55));
  } else g.add(box(w, groundH, d, plain, 0, groundH / 2, 0));
  // çatı
  const top = groundH + hUp;
  g.add(box(w + 0.2, 0.3, d + 0.2, mat(0x7c746b, { roughness: 0.9 }), 0, top + 0.15, 0));
  if (Math.random() < 0.7) g.add(box(1.2, 0.8, 1.0, mat(0xa9adb3, { metalness: 0.4, roughness: 0.5 }), rand(-w / 3, w / 3), top + 0.7, rand(-d / 4, d / 4)));
  if (floors > 1) for (let f = 1; f < floors; f++) if (Math.random() < 0.4) g.add(box(w * 0.4, 0.12, 0.9, mat(0xd8d2c8), rand(-w / 4, w / 4), groundH + f * fh - 0.1, d / 2 + 0.45));
  g.position.set(x, 0, z); g.rotation.y = ry;
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  scene.add(g); cityBlocks.push({ g, x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, h: groundH + hUp, front: ry === 0 ? z + d / 2 : z - d / 2, facing: ry === 0 ? 1 : -1 });
}
function buildCity() {
  // karşı sıra (yola bakan)
  let x = -90;
  while (x < 170) { const w = rand(8, 14); building(x + w / 2, ROAD.z1 + 2.5 + 6, w - 0.3, 12, Math.floor(rand(2, 6)), Math.PI); x += w; }
  // arka sıra
  x = -90; while (x < 170) { const w = rand(10, 16); building(x + w / 2, ROAD.z1 + 22, w - 0.4, 12, Math.floor(rand(3, 8)), Math.PI, false); x += w + rand(0, 3); }
  // arsanın sağında
  x = PLOT_X0 + CHUNK * CHUNK_COLS + 10;
  while (x < 170) { const w = rand(9, 14); building(x + w / 2, SIDEWALK_Z0 - 7, w - 0.3, 12, Math.floor(rand(2, 5)), 0); x += w; }
  // deponun solunda
  x = -90; while (x < -26) { const w = rand(9, 14); building(x + w / 2, SIDEWALK_Z0 - 7, w - 0.3, 12, Math.floor(rand(2, 5)), 0); x += w; }
}

// ---------------------------------------------------------------- toptancı rampası
export const dockGroup = new THREE.Group();
function buildDepot() {
  const g = new THREE.Group();
  const wallM = mat(0xc9ccd1, { roughness: 0.8 }), trim = mat(0x2a5bb8, { roughness: 0.5 });
  g.add(box(18, 7, 14, wallM, -10, 3.5, 30));
  g.add(box(18.4, 0.6, 14.4, trim, -10, 7.2, 30));
  // rampa platformu
  const dt = TEX.dock.clone(); dt.needsUpdate = true; dt.repeat.set(4, 1);
  g.add(mesh(boxGeo(18, 1.2, 6.2), new THREE.MeshStandardMaterial({ map: dt, roughness: 0.9 }), -10, 0.6, 40.1));
  g.add(box(18, 0.12, 0.2, mat(0xf2c230), -10, 1.21, 43.1, false));
  for (const rx of [-16, -10, -4]) {
    g.add(box(3.6, 4, 0.1, mat(0x9aa1ab, { metalness: 0.5, roughness: 0.4 }), rx, 3.2, 37.02));
    for (let k = 0; k < 10; k++) g.add(box(3.6, 0.03, 0.12, mat(0x7b828c), rx, 1.4 + k * 0.38, 37.05, false));
    g.add(box(4, 0.3, 0.3, mat(0x2c3038), rx, 5.35, 37.1));
  }
  const tex = canvasTex(1024, 160, (c) => { c.fillStyle = '#2a5bb8'; c.fillRect(0, 0, 1024, 160); c.fillStyle = '#fff'; c.font = '900 92px sans-serif'; c.textAlign = 'center'; c.fillText('TOPTANCI HALİ', 512, 112); });
  g.add(box(14, 2.2, 0.1, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }), -10, 6.1, 37.05));
  // giriş kaldırımı (rampa bölgesinde yol bağlantısı)
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  scene.add(g); scene.add(dockGroup);
}
// rampadaki paletleri yeniden çiz
const palletGeo = boxGeo(1.1, 0.14, 1.1);
export function renderDock(units) {
  while (dockGroup.children.length) dockGroup.remove(dockGroup.children[0]);
  const boxes = Math.ceil(units / 12); if (!boxes) return;
  const perPallet = 12; const pallets = Math.ceil(boxes / perPallet);
  for (let p = 0; p < Math.min(pallets, 18); p++) {
    const px = DOCK.padX0 + 1 + (p % 9) * 1.5, pz = 40.2 + Math.floor(p / 9) * 1.7;
    dockGroup.add(mesh(palletGeo, mat(0xa8774a), px, 1.27, pz));
    const n = Math.min(perPallet, boxes - p * perPallet);
    for (let i = 0; i < n; i++) { const c = makeCarton(); c.position.set(px - 0.25 + (i % 2) * 0.5, 1.35 + Math.floor(i / 4) * 0.42 + 0.14, pz - 0.25 + (Math.floor(i / 2) % 2) * 0.5); dockGroup.add(c); }
  }
}

// ---------------------------------------------------------------- trafik
const cars = [];
export function initTraffic() {
  for (let i = 0; i < 14; i++) {
    const c = makeCar(); const lane = i % 2;
    const car = { mesh: c, lane, x: rand(-120, 180), v: rand(8, 12) };
    c.position.set(car.x, 0, lane ? ROAD.lane2 : ROAD.lane1); c.rotation.y = lane ? Math.PI : 0;
    scene.add(c); cars.push(car);
  }
}
export function updateTraffic(dt) {
  for (const c of cars) {
    const dir = c.lane ? -1 : 1;
    // öndeki araçla mesafe
    let gap = 999;
    for (const o of cars) if (o !== c && o.lane === c.lane) { const d = (o.x - c.x) * dir; if (d > 0 && d < gap) gap = d; }
    const target = gap < 10 ? Math.max(0, (gap - 6) * 2) : c.v;
    c.cur = lerp(c.cur ?? c.v, target, Math.min(1, dt * 2));
    c.x += dir * c.cur * dt;
    if (c.x > 190) c.x = -130; if (c.x < -130) c.x = 190;
    c.mesh.position.x = c.x;
  }
}

// ---------------------------------------------------------------- mağaza minibüsü ve tedarik kamyonu
export const van = { mesh: makeVan(), x: 0, z: 0, state: 'parked', load: {}, timer: 0, pts: [], i: 0 };
export function setVanModel(id) {
  const old = van.mesh; const m = id === 'kamyon' ? makeTruck('MARKET') : makeVan();
  if (id === 'kamyonet') m.scale.set(1.15, 1.12, 1.05);
  if (id === 'kamyon') m.scale.set(0.8, 0.85, 0.85);
  m.position.copy(old.position); m.rotation.copy(old.rotation); scene.remove(old); scene.add(m); van.mesh = m;
}
export const truck = { mesh: makeTruck(), x: -140, state: 'idle', timer: 0 };
export function initVehicles(homeX) {
  van.x = homeX; van.z = ROAD.stopZ; van.mesh.position.set(van.x, 0, van.z); scene.add(van.mesh);
  truck.mesh.position.set(truck.x, 0, ROAD.stopZ); scene.add(truck.mesh);
}

// ---------------------------------------------------------------- arsa görselleri
export const plotGroup = new THREE.Group(); scene.add(plotGroup);
export function rebuildPlotVisual() {
  while (plotGroup.children.length) plotGroup.remove(plotGroup.children[0]);
  const owned = new Set(G.S.chunks);
  const edgeM = mat(0xff7a45, { roughness: 0.5, emissive: 0xff7a45, emissiveIntensity: 0.15 });
  const dirtM = new THREE.MeshStandardMaterial({ color: 0x8fae6a, roughness: 1, transparent: true, opacity: 0.35 });
  for (let cx = 0; cx < CHUNK_COLS; cx++) for (let cz = 0; cz < CHUNK_ROWS; cz++) {
    const k = cx + ',' + cz; const x0 = PLOT_X0 + cx * CHUNK, z0 = PLOT_Z0 + cz * CHUNK;
    if (!owned.has(k)) continue;
    const p = mesh(new THREE.PlaneGeometry(CHUNK, CHUNK), dirtM, x0 + CHUNK / 2, 0.006, z0 + CHUNK / 2, false, true); p.rotation.x = -Math.PI / 2; plotGroup.add(p);
    const n = [[0, -1, 'top'], [0, 1, 'bot'], [-1, 0, 'left'], [1, 0, 'right']];
    for (const [dx, dz, s] of n) {
      if (owned.has((cx + dx) + ',' + (cz + dz))) continue;
      if (s === 'top') plotGroup.add(box(CHUNK, 0.06, 0.1, edgeM, x0 + CHUNK / 2, 0.03, z0 + 0.05, false));
      if (s === 'bot') plotGroup.add(box(CHUNK, 0.06, 0.1, edgeM, x0 + CHUNK / 2, 0.03, z0 + CHUNK - 0.05, false));
      if (s === 'left') plotGroup.add(box(0.1, 0.06, CHUNK, edgeM, x0 + 0.05, 0.03, z0 + CHUNK / 2, false));
      if (s === 'right') plotGroup.add(box(0.1, 0.06, CHUNK, edgeM, x0 + CHUNK - 0.05, 0.03, z0 + CHUNK / 2, false));
    }
  }
}

// kamera ile hedef arasındaki binaları gizle
const _seg = new THREE.Vector3();
export function cullBuildings(camPos, target) {
  for (const b of cityBlocks) {
    let hide = false;
    for (let i = 0; i <= 8 && !hide; i++) {
      _seg.lerpVectors(target, camPos, i / 8);
      if (_seg.x > b.x0 - 0.5 && _seg.x < b.x1 + 0.5 && _seg.z > b.z0 - 0.5 && _seg.z < b.z1 + 0.5 && _seg.y < b.h + 1) hide = true;
    }
    b.g.visible = !hide;
  }
}
