import * as THREE from 'three';
import { G, scene, rand, pick, clamp, lerpAngle, fmt, sfx } from './core.js';
import { icon } from './icons.js';
import { PRODUCTS, PRODUCT_BY_ID, ITEM_BY_ID, ITEMS, STAFF, STAFF_BY_ID, FIRST_NAMES, LAST_NAMES, W, SIDEWALK_Z0, SIDEWALK_Z1, INSTANT_MARKUP, xpForLevel, FLOOR_H, LEVELS, RATING_CATS, PARKING_STANDARD, BIG_TICKET, VEHICLES } from './data.js';
import { findPath, walkable, accessCells, backCells, aroundCells, idx, occ, isOwned, carPath, driveEntrances, FRONT, edgeBlocked } from './grid.js';
import { objects, shelves, registers, ofKind, itemOf, objCenter, updateDisplay, storageFree, refreshStorageVisuals, appeal, salesBonus, indoor, decorAt, parking, levelGroups } from './store.js';
import { makePerson, animatePerson, makeBasket, makeCarton, makeLitter, makeCar, thumbs } from './models.js';
import { van, truck, ROAD, DOCK, renderDock, setVanModel } from './world.js';
import { toast, floatText, onLevelUp, refreshPanel } from './ui.js';

export const thumbOf = pid => thumbs[pid] || '';
// ================================================================ ajanlar
export const agents = [];
export const litter = [];
export const cars = [];
const cellOf = v => [clamp(Math.floor(v.x), 0, W - 1), clamp(Math.floor(v.z), 0, 55)];
function makeAgent(kind, look, extra = {}) {
  const a = { kind, mesh: makePerson(look), pos: new THREE.Vector3(), l: 0, path: null, goal: null, speed: rand(1.5, 1.9), state: 'idle', timer: 0, bubble: null, ...extra };
  scene.add(a.mesh); agents.push(a); return a;
}
export function removeAgent(a) {
  scene.remove(a.mesh); if (a.bubble) a.bubble.el.remove();
  const i = agents.indexOf(a); if (i >= 0) agents.splice(i, 1);
  if (a.register) { const q = a.register.queue; const k = q.indexOf(a); if (k >= 0) q.splice(k, 1); }
  if (a.post && a.post.cashier === a) a.post.cashier = null;
  if (a.post && a.post.rep === a) a.post.rep = null;
  if (a.job && a.job.shelf && a.job.shelf.reserved === a) a.job.shelf.reserved = null;
  if (a.job && a.job.units && a.job.pid) G.S.storage[a.job.pid] = (G.S.storage[a.job.pid] || 0) + a.job.units;
  if (a.litterT) a.litterT.reserved = null;
  if (a.car && a.car.state === 'parked') carLeave(a.car);
}
const who = a => a.kind === 'staff' ? 's' : 'c';
function goTo(a, tx, tz, tl = a.l) { const [sx, sz] = cellOf(a.pos); const p = findPath(sx, sz, a.l, tx, tz, tl, who(a)); a.path = p; a.goal = p ? [tx, tz, tl] : null; return !!p; }
export function repathAll() { agents.forEach(a => { if (a.goal && a.path) { if (!goTo(a, a.goal[0], a.goal[1], a.goal[2])) a.path = null; } }); }
const _t = new THREE.Vector3();
function step(a, dt) {
  if (!a.path) return false;
  if (!a.path.length) return true;
  const [cx, cz, cl] = a.path[0];
  _t.set(cx + 0.5, cl * FLOOR_H, cz + 0.5);
  const dx = _t.x - a.pos.x, dy = _t.y - a.pos.y, dz = _t.z - a.pos.z; const d = Math.hypot(dx, dy, dz);
  const s = a.speed * dt * (dy !== 0 && Math.abs(dx) + Math.abs(dz) < 0.1 ? 0.7 : 1);
  if (d <= s) { a.pos.copy(_t); a.l = cl; a.path.shift(); } else { a.pos.x += dx / d * s; a.pos.y += dy / d * s; a.pos.z += dz / d * s; }
  if (Math.hypot(dx, dz) > 0.01) a.mesh.rotation.y = lerpAngle(a.mesh.rotation.y, Math.atan2(dx, dz), Math.min(1, dt * 10));
  a.moving = true; return a.path.length === 0;
}
function face(a, v) { a.mesh.rotation.y = Math.atan2(v.x - a.pos.x, v.z - a.pos.z); }
function nearestReachable(a, cells, l = a.l) {
  const cs = cells.filter(([x, z]) => walkable(x, z, l));
  cs.sort((p, q) => Math.hypot(p[0] + .5 - a.pos.x, p[1] + .5 - a.pos.z) - Math.hypot(q[0] + .5 - a.pos.x, q[1] + .5 - a.pos.z));
  for (const c of cs) if (goTo(a, c[0], c[1], l)) return c;
  return null;
}
export function bubble(a, ic, cls = '', dur = 2.4) {
  if (!a.bubble) { const el = document.createElement('div'); el.className = 'bubble'; document.getElementById('bubbles').appendChild(el); a.bubble = { el, t: 0 }; }
  a.bubble.el.className = 'bubble ' + cls; a.bubble.el.innerHTML = ic.startsWith('<') ? ic : icon(ic, 16); a.bubble.t = dur; a.bubble.el.style.display = 'flex';
}

// ================================================================ puan kategorileri
export function rateCat(id, score, weight = 0.06) {
  const rc = G.S.rc; rc[id] = clamp((rc[id] ?? 3.5) * (1 - weight) + clamp(score, 1, 5) * weight, 1, 5);
  let r = 0; RATING_CATS.forEach(c => r += c.w * (rc[c.id] ?? 3.5)); G.S.rating = clamp(r, 1, 5);
}
export function varietyScore() {
  const distinct = new Set(shelves().filter(o => o.product && o.stock > 0).map(o => o.product)).size;
  const un = PRODUCTS.filter(p => p.level <= G.S.level).length;
  return clamp(1 + 4 * distinct / Math.max(4, un * 0.55), 1, 5);
}

// ================================================================ müşteriler
let spawnT = 4;
export const customers = () => agents.filter(a => a.kind === 'customer');
function stockedPids() { const s = new Set(); shelves().forEach(o => { if (o.product && o.stock > 0) s.add(o.product); }); return [...s]; }
const unlocked = () => PRODUCTS.filter(p => p.level <= G.S.level);
function weighted(list) { const tot = list.reduce((s, p) => s + p.demand, 0); let r = Math.random() * tot; for (const p of list) { r -= p.demand; if (r <= 0) return p.id; } return list[0].id; }
export function acceptChance(pid) {
  const r = G.S.prices[pid] / PRODUCT_BY_ID[pid].base;
  if (r <= 0.9) return 1; if (r <= 1.1) return 0.96; return Math.max(0, 1 - (r - 1.1) * 2.3);
}
function freeSpot() { const free = parking.spots.filter(s => !s.car && objects.has(s.o.id)); return free.length ? pick(free) : null; }
function makeCustomer(pos, l = 0) {
  const a = makeAgent('customer', {}, { speed: rand(1.45, 1.9) });
  a.pos.copy(pos); a.l = l; a.exitLeft = Math.random() < 0.5;
  const stocked = stockedPids().map(id => PRODUCT_BY_ID[id]), un = unlocked();
  const n = 1 + Math.floor(Math.random() * Math.min(4, 1.5 + G.S.level / 2));
  a.wants = [];
  for (let i = 0; i < n; i++) {
    const pid = stocked.length && Math.random() < 0.9 ? weighted(stocked) : weighted(un);
    const p = PRODUCT_BY_ID[pid]; const q = p.base > 500 ? 1 : 1 + (Math.random() < 0.4 ? 1 : 0) + (Math.random() < 0.12 ? 2 : 0);
    if (!a.wants.find(w => w.pid === pid)) a.wants.push({ pid, qty: q });
  }
  a.budget = rand(60, 450) * (1 + G.S.level * 0.35) * (Math.random() < 0.3 ? 25 : 1);
  const guards = agents.some(s => s.role === 'guvenlik'), cams = ofKind('camera').length;
  a.thief = Math.random() < (guards || cams ? 0.03 : 0.05);
  a.cart = []; a.missing = 0; a.expensive = 0; a.decorSum = 0; a.decorN = 0; a.state = 'nextItem'; a.path = [];
  a.mesh.position.copy(a.pos);
  a.basket = makeBasket(); a.basket.visible = false; a.mesh.userData.hold.add(a.basket); a.basket.position.set(0.22, -0.25, -0.2);
  return a;
}
function spawnCustomer() {
  const spot = parking.connected ? freeSpot() : null;
  const wantsCar = Math.random() < 0.7;
  if (wantsCar && spot) { spawnCar(spot); return; }
  if (wantsCar && parking.connected) rateCat('parking', 1, 0.08);
  if (!wantsCar || Math.random() < 0.45) {
    const left = Math.random() < 0.5;
    makeCustomer(new THREE.Vector3(left ? -12 : W + 12, 0, rand(SIDEWALK_Z0 + 0.3, SIDEWALK_Z1 + 0.7)));
  } else if (!parking.connected) rateCat('parking', 1.5, 0.05);
}
function leaveStore(a, mood) {
  if (a.register) { const q = a.register.queue; const k = q.indexOf(a); if (k >= 0) q.splice(k, 1); a.register = null; }
  a.state = mood === 'thief' ? 'thiefOut' : 'leaving'; a.basket.visible = false;
  if (a.car) { if (!goTo(a, a.car.access[0], a.car.access[1], 0)) a.path = []; if (mood !== 'thief') a.state = 'toCar'; }
  else {
    const ex = a.exitLeft ? 0 : W - 1;
    if (!goTo(a, ex, SIDEWALK_Z0 + (Math.random() < 0.5 ? 0 : 1), 0)) a.path = [];
    a.path.push([a.exitLeft ? -13 : W + 13, SIDEWALK_Z0 + 1, 0]);
  }
  if (mood === 'thief') return;
  rateCat('price', 5 - a.expensive * 1.6);
  rateCat('stock', mood === 'angry' ? 2 : 5 - a.missing * 1.4);
  rateCat('variety', varietyScore(), 0.03);
  rateCat('clean', 5 - Math.min(4, litter.length * 0.25));
  if (a.decorN) rateCat('decor', 1 + clamp(a.decorSum / a.decorN, 0, 6) * 0.67);
  rateCat('wait', mood === 'angry' ? 1 : 5 - Math.max(0, ((a.wait || 0) - 15) / 9));
  if (a.car) rateCat('parking', 5, 0.04);
  G.S.today.customers++;
}
function updateCustomer(a, dt) {
  switch (a.state) {
    case 'nextItem': {
      if (a.path && a.path.length) { step(a, dt); return; }
      const w = a.wants.shift();
      if (!w) { a.state = a.cart.length && a.thief ? 'steal' : 'checkBudget'; return; }
      const cands = shelves().filter(o => o.product === w.pid && o.stock > 0).sort((p, q) => objCenter(p).distanceTo(a.pos) - objCenter(q).distanceTo(a.pos));
      for (const o of cands) if (nearestReachable(a, accessCells(o), o.level)) { a.shelf = o; a.want = w; a.state = 'toShelf'; return; }
      a.missing++; bubble(a, `<img src="${thumbOf(w.pid)}">` + icon('question', 14), 'warn'); a.path = [];
      return;
    }
    case 'toShelf': {
      if (!objects.has(a.shelf?.id)) { a.state = 'nextItem'; a.path = []; return; }
      const [cx, cz] = cellOf(a.pos); if (indoor[a.l][idx(cx, cz)]) a.basket.visible = true;
      if (step(a, dt)) { a.state = 'browse'; a.timer = rand(0.9, 1.8); face(a, objCenter(a.shelf)); a.decorSum += decorAt(cx, cz, a.l); a.decorN++; }
      else if (!a.path) { a.state = 'nextItem'; a.path = []; }
      return;
    }
    case 'browse': {
      a.timer -= dt; if (a.timer > 0) return;
      const o = a.shelf, w = a.want;
      if (o && objects.has(o.id) && o.product === w.pid && o.stock > 0) {
        if (Math.random() < acceptChance(w.pid)) {
          const n = Math.min(w.qty, o.stock); o.stock -= n; updateDisplay(o);
          a.cart.push({ pid: w.pid, n, price: G.S.prices[w.pid] }); a.basket.visible = true;
        } else { a.expensive++; bubble(a, 'nomoney', 'bad'); }
      } else { a.missing++; bubble(a, `<img src="${thumbOf(w.pid)}">` + icon('question', 14), 'warn'); }
      a.shelf = null; a.state = 'nextItem'; a.path = [];
      return;
    }
    case 'checkBudget': {
      const total = a.cart.reduce((s, it) => s + it.n * it.price, 0);
      if (total <= a.budget || a.loan) { a.state = 'toRegister'; return; }
      const desk = ofKind('findesk').find(d => d.rep && d.rep.atPost && !d.rep.paused);
      if (desk && total >= BIG_TICKET && nearestReachable(a, accessCells(desk), desk.level)) { a.state = 'toFinance'; a.desk = desk; bubble(a, 'coin', 'warn'); return; }
      a.cart.sort((p, q) => q.price - p.price);
      while (a.cart.length && a.cart.reduce((s, it) => s + it.n * it.price, 0) > a.budget) { const it = a.cart.shift(); G.S.storage[it.pid] = (G.S.storage[it.pid] || 0) + it.n; a.expensive++; }
      bubble(a, 'nomoney', 'bad'); a.state = 'toRegister';
      return;
    }
    case 'toFinance': {
      if (!objects.has(a.desk?.id)) { a.loan = true; a.state = 'toRegister'; return; }
      if (step(a, dt) || !a.path) { face(a, objCenter(a.desk)); a.timer = 4; a.state = 'financing'; }
      return;
    }
    case 'financing': a.timer -= dt; if (a.timer <= 0) { a.loan = true; bubble(a, 'check', 'good'); if (a.desk.rep) gainStaffXP(a.desk.rep, 1); a.state = 'toRegister'; } return;
    case 'toRegister': {
      if (!a.cart.length) { bubble(a, a.missing ? 'frown' : 'smile', a.missing ? 'bad' : ''); leaveStore(a); return; }
      const regs = registers().filter(r => accessCells(r).some(c => walkable(c[0], c[1], r.level)));
      if (!regs.length) { bubble(a, 'angry', 'bad'); returnCart(a); leaveStore(a, 'angry'); if (!G.warnedNoReg) { G.warnedNoReg = true; toast('Kasa yok! Müşteriler ödeme yapamıyor.', 'bad'); } return; }
      const score = r => r.queue.length * 2 + (regStaffed(r) ? 0 : 3) + objCenter(r).distanceTo(a.pos) * 0.05;
      regs.sort((p, q) => score(p) - score(q));
      a.register = regs[0]; a.register.queue.push(a); a.slotIdx = -1; a.wait = 0; a.pay = 0; a.state = 'queue';
      return;
    }
    case 'queue': {
      const r = a.register;
      if (!r || !objects.has(r.id)) { a.register = null; a.state = 'toRegister'; return; }
      const i = r.queue.indexOf(a);
      if (i !== a.slotIdx) { a.slotIdx = i; const c = slotCell(r, i); if (c) goTo(a, c[0], c[1], r.level); }
      step(a, dt);
      if (!a.path || !a.path.length) face(a, objCenter(r));
      a.wait += dt;
      if (a.wait > 32 && a.wait < 32 + dt * 1.5) bubble(a, 'hourglass', 'warn');
      if (a.wait > 60 && a.pay === 0) { bubble(a, 'angry', 'bad'); returnCart(a); leaveStore(a, 'angry'); }
      return;
    }
    case 'steal': leaveStore(a, 'thief'); return;
    case 'thiefOut': case 'leaving': case 'toCar': {
      if (a.state === 'thiefOut' && !a.caughtCheck) checkThief(a);
      const done = step(a, dt) || !a.path;
      if (done) {
        if (a.car) { carLeave(a.car); a.car.customer = null; a.car = null; }
        removeAgent(a);
      }
      return;
    }
  }
}
function returnCart(a) { a.cart.forEach(it => G.S.storage[it.pid] = (G.S.storage[it.pid] || 0) + it.n); a.cart = []; }
function checkThief(a) {
  const [cx, cz] = cellOf(a.pos);
  if (indoor[a.l][idx(cx, cz)]) {
    const gate = ofKind('gate').find(g => g.level === a.l && g.cells.some(([x, z]) => x === cx && z === cz));
    if (!gate) return;
    a.caughtCheck = true; return caught(a, Math.random() < (agents.some(s => s.role === 'guvenlik') ? 0.95 : 0.6));
  }
  a.caughtCheck = true;
  const guards = agents.filter(s => s.role === 'guvenlik' && !s.paused);
  const seenByCam = ofKind('camera').some(c => objCenter(c).distanceTo(a.pos) < 9);
  const nearGuard = guards.some(g => g.pos.distanceTo(a.pos) < (seenByCam ? 22 : 9));
  caught(a, guards.length && (nearGuard || (seenByCam && Math.random() < 0.7)));
}
function caught(a, yes) {
  const value = a.cart.reduce((s, it) => s + it.n * it.price, 0);
  if (yes) {
    const g = agents.filter(s => s.role === 'guvenlik').sort((p, q) => p.pos.distanceTo(a.pos) - q.pos.distanceTo(a.pos))[0];
    bubble(a, 'thief', 'bad', 3); if (g) { bubble(g, 'shield', 'good', 3); gainStaffXP(g, 2); }
    returnCart(a); toast(`${icon('shield', 16)} Hırsız yakalandı, ${fmt(value)} değerinde ürün kurtarıldı`, 'good');
  } else if (value > 0) {
    bubble(a, 'thief', 'bad', 3); G.S.today.stolen += value;
    toast(`${icon('thief', 16)} Hırsızlık! ${fmt(value)} değerinde ürün çalındı.`, 'bad');
  }
}
function slotCell(r, i) {
  const fr = accessCells(r); if (!fr.length) return null;
  const [fx, fz] = FRONT[r.rot];
  const base = fr[0]; let cell = base;
  for (let k = 1; k <= i; k++) { const n = [base[0] + fx * k, base[1] + fz * k]; if (walkable(n[0], n[1], r.level) && !edgeBlocked(cell[0], cell[1], n[0], n[1], r.level, 'c')) cell = n; else break; }
  return cell;
}
export function regStaffed(r) {
  if (itemOf(r).kind === 'selfcheck') return 'self';
  if (r.cashier && r.cashier.atPost && !r.cashier.paused) return 'staff';
  return null;
}
export function manualCheckout(r) {
  const c = r.queue[0]; if (!c || c.slotIdx !== 0 || (c.path && c.path.length)) return false;
  c.pay += 0.9; sfx.click(); return true;
}
function updateRegisters(dt) {
  for (const r of registers()) {
    const whoR = regStaffed(r); const c = r.queue[0];
    const scr = r.mesh.userData.screen; if (scr) scr.material.emissiveIntensity = whoR || (c && c.pay > 0) ? 1.2 : 0.25;
    if (!c || c.slotIdx !== 0 || (c.path && c.path.length)) continue;
    const items = c.cart.reduce((s, it) => s + it.n, 0);
    if (whoR === 'staff') c.pay += dt * (1 + 0.1 * (r.cashier.level - 1)); else if (whoR === 'self') c.pay += dt * 0.6;
    if (c.pay >= 1 + items * 0.45) {
      let total = c.cart.reduce((s, it) => s + it.n * it.price, 0);
      const cost = c.cart.reduce((s, it) => s + it.n * PRODUCT_BY_ID[it.pid].cost, 0);
      total *= 1 + salesBonus(); if (c.loan) total *= 1.08;
      G.S.money += total; G.S.today.revenue += total; G.S.today.profit += total - cost; G.S.stats.sold += items; G.S.stats.revenue += total;
      addXP(Math.min(total, 3000) * 0.5 + Math.max(0, total - 3000) * 0.05);
      const cp = objCenter(r); cp.y += 2; floatText('+' + fmt(total), cp);
      sfx.cash(); bubble(c, 'smile', 'good');
      if (whoR === 'staff') gainStaffXP(r.cashier, 1);
      c.paid = true; c.cart = []; leaveStore(c);
    }
  }
}

// ---------------------------------------------------------------- müşteri arabaları
const carSpeed = 7;
function entranceFor(cell) { const ents = driveEntrances(); ents.sort((p, q) => Math.abs(p[0] - cell[0]) - Math.abs(q[0] - cell[0])); return ents[0]; }
function spawnCar(spot) {
  const ent = entranceFor(spot.access); if (!ent) return;
  const cp = carPath(ent, spot.access); if (!cp) return;
  const fromLeft = Math.random() < 0.5; const laneZ = fromLeft ? ROAD.lane1 : ROAD.lane2;
  const ex = ent[0] + 0.5;
  const pts = [[fromLeft ? -70 : 140, laneZ], [ex + (fromLeft ? -5 : 5), laneZ], [ex, laneZ - 1.4], [ex, SIDEWALK_Z0 + 0.5], ...cp.map(([x, z]) => [x + 0.5, z + 0.5])];
  const o = spot.o; pts.push([o.x + o.fw / 2, o.z + o.fd / 2]);
  const mesh = makeCar(); mesh.position.set(pts[0][0], 0, pts[0][1]); scene.add(mesh);
  const car = { mesh, pts, i: 1, state: 'arriving', spot, access: spot.access, ent, speed: carSpeed, x: pts[0][0], z: pts[0][1] };
  mesh.rotation.y = fromLeft ? 0 : Math.PI;
  spot.car = car; cars.push(car);
}
function carLeave(car) {
  if (car.state === 'leaving') return;
  const cp = carPath(car.access, car.ent) || [];
  const ex = car.ent[0] + 0.5; const toLeft = Math.random() < 0.5; const laneZ = toLeft ? ROAD.lane2 : ROAD.lane1;
  car.pts = [[car.access[0] + 0.5, car.access[1] + 0.5], ...cp.map(([x, z]) => [x + 0.5, z + 0.5]), [ex, SIDEWALK_Z0 + 0.5], [ex, laneZ - 0.6], [ex + (toLeft ? -5 : 5), laneZ], [toLeft ? -80 : 150, laneZ]];
  car.i = 0; car.state = 'leaving'; car.speed = carSpeed;
}
function updateCars(dt) {
  for (const car of [...cars]) {
    if (car.state === 'parked') continue;
    const p = car.pts[car.i];
    if (!p) {
      if (car.state === 'arriving') {
        car.state = 'parked'; const o = car.spot.o; const [fx, fz] = FRONT[o.rot]; car.mesh.rotation.y = Math.atan2(-fx, -fz) - Math.PI / 2;
        const cust = makeCustomer(new THREE.Vector3(car.access[0] + 0.5, 0, car.access[1] + 0.5)); cust.car = car; car.customer = cust;
      } else { scene.remove(car.mesh); cars.splice(cars.indexOf(car), 1); if (car.spot.car === car) car.spot.car = null; }
      continue;
    }
    const dx = p[0] - car.x, dz = p[1] - car.z, d = Math.hypot(dx, dz);
    const inLot = car.i > 3 && car.i < car.pts.length - 3;
    const sp = (inLot ? 4 : car.speed) * dt;
    if (d <= sp) { car.x = p[0]; car.z = p[1]; car.i++; } else { car.x += dx / d * sp; car.z += dz / d * sp; }
    if (d > 0.05) car.mesh.rotation.y = lerpAngle(car.mesh.rotation.y, Math.atan2(dx, dz) - Math.PI / 2, Math.min(1, dt * 6));
    car.mesh.position.set(car.x, 0, car.z);
  }
}
export function clearCars() { cars.forEach(c => scene.remove(c.mesh)); cars.length = 0; parking.spots.forEach(s => s.car = null); }

// ---------------------------------------------------------------- çöp
export function addLitter(x, z, l = 0) {
  const m = makeLitter(); m.position.set(x + rand(0.2, 0.8), 0.04, z + rand(0.2, 0.8)); levelGroups[l].add(m);
  litter.push({ x, z, l, mesh: m, reserved: null });
}
export function cleanLitter(it) { it.mesh.parent && it.mesh.parent.remove(it.mesh); const i = litter.indexOf(it); if (i >= 0) litter.splice(i, 1); }
function maybeLitter(a, dt) {
  if (a.kind !== 'customer' || a.state === 'leaving' || a.state === 'thiefOut' || a.state === 'toCar') return;
  if (Math.random() > dt * 0.006) return;
  const [x, z] = cellOf(a.pos); if (!isOwned(x, z) || litter.length > 40 || occ[a.l][idx(x, z)]) return;
  if (ofKind('bin').some(b => b.level === a.l && objCenter(b).distanceTo(a.pos) < 6)) return;
  addLitter(x, z, a.l);
}

// ================================================================ personel
const ROLE_LOOK = {
  kasiyer: { top: 0x2fb380, staff: 0x1f7a57 }, reyon: { top: 0xff8c42, staff: 0xd8652a }, sofor: { top: 0x2a5bb8, cap: 0x1f3f80, staff: 0x1f3f80 },
  temizlik: { top: 0x8a94a3, staff: 0x5b6573 }, mudur: { top: 0x2c3038, pants: 0x2c3038, staff: 0xffffff }, guvenlik: { top: 0x111318, pants: 0x111318, cap: 0x111318, staff: 0xf2c230 },
  finans: { top: 0xffffff, pants: 0x2c3e50, staff: 0x2a5bb8 },
};
export const staffList = () => agents.filter(a => a.kind === 'staff');
let staffSeq = 1;
export function hireStaff(role, data = null) {
  const def = STAFF_BY_ID[role];
  const a = makeAgent('staff', ROLE_LOOK[role], { role, speed: 1.9 });
  a.sid = data?.sid || staffSeq++; staffSeq = Math.max(staffSeq, a.sid + 1);
  a.name = data?.name || pick(FIRST_NAMES) + ' ' + pick(LAST_NAMES);
  a.level = data?.level || 1; a.xp = data?.xp || 0; a.paused = data?.paused || false;
  const hx = G.homeX ?? 32; a.pos.set(hx + rand(-2, 2), 0, SIDEWALK_Z0 + 0.5); a.mesh.position.copy(a.pos);
  a.state = 'idle'; a.timer = rand(0, 1);
  if (!data) { G.S.money -= def.hire; G.S.today.wages += def.hire; }
  return a;
}
export function fireStaff(a) { if (van.driver === a) van.driver = null; removeAgent(a); }
export function gainStaffXP(a, n) {
  a.xp += n; const need = 6 + a.level * 4;
  if (a.xp >= need && a.level < 10) { a.xp -= need; a.level++; a.speed = 1.9 * (1 + 0.06 * (a.level - 1)); bubble(a, 'levelup', 'good'); toast(`${icon('levelup', 16)} ${a.name} seviye ${a.level} oldu`, 'good'); }
}
function idleWander(a, dt) {
  if (a.path && a.path.length) { step(a, dt); return; }
  a.timer -= dt; if (a.timer > 0) return; a.timer = rand(4, 9);
  for (let k = 0; k < 20; k++) { const x = Math.floor(rand(0, W)), z = Math.floor(rand(0, 46)); if (indoor[a.l][idx(x, z)] && walkable(x, z, a.l)) { goTo(a, x, z, a.l); break; } }
}
function postAt(a, dt, filter, field) {
  if (a.state === 'idle') {
    a.timer -= dt; if (a.timer > 0) { idleWander(a, dt); return; } a.timer = 1.5;
    const r = [...objects.values()].find(o => filter(o) && !o[field]);
    if (r) { r[field] = a; a.post = r; a.atPost = false; if (nearestReachable(a, backCells(r), r.level) || nearestReachable(a, aroundCells(r), r.level)) a.state = 'toPost'; else { r[field] = null; a.post = null; } }
  } else if (a.state === 'toPost') {
    if (!a.post || !objects.has(a.post.id)) { a.post = null; a.state = 'idle'; return; }
    if (step(a, dt)) { a.atPost = true; a.state = 'post'; face(a, objCenter(a.post)); } else if (!a.path) { a.post[field] = null; a.post = null; a.state = 'idle'; }
  } else if (a.state === 'post') { if (!a.post || !objects.has(a.post.id)) { a.post = null; a.atPost = false; a.state = 'idle'; } }
}
function updateStaff(a, dt) {
  if (a.paused) {
    if (a.post) { if (a.post.cashier === a) a.post.cashier = null; if (a.post.rep === a) a.post.rep = null; a.post = null; a.atPost = false; a.state = 'idle'; }
    idleWander(a, dt * 0.5); return;
  }
  switch (a.role) {
    case 'kasiyer': return postAt(a, dt, o => itemOf(o).kind === 'register', 'cashier');
    case 'finans': return postAt(a, dt, o => itemOf(o).kind === 'findesk', 'rep');
    case 'reyon': return updateRestocker(a, dt);
    case 'temizlik': return updateJanitor(a, dt);
    case 'mudur': return updateManager(a, dt);
    case 'guvenlik': return idleWander(a, dt);
    case 'sofor': return updateDriver(a, dt);
  }
}
function carry(a, on) {
  if (on && !a.carton) { a.carton = makeCarton(); a.mesh.userData.hold.add(a.carton); }
  if (!on && a.carton) { a.mesh.userData.hold.remove(a.carton); a.carton = null; }
}
function updateRestocker(a, dt) {
  switch (a.state) {
    case 'idle': {
      a.timer -= dt; if (a.timer > 0) { idleWander(a, dt); return; } a.timer = 1.2;
      const racks = ofKind('storage'); if (!racks.length) return;
      const need = shelves().filter(o => o.product && !o.reserved && o.stock < itemOf(o).cap * 0.6 && (G.S.storage[o.product] || 0) > 0)
        .sort((p, q) => p.stock / itemOf(p).cap - q.stock / itemOf(q).cap);
      for (const sh of need) {
        const rk = racks.sort((p, q) => objCenter(p).distanceTo(a.pos) - objCenter(q).distanceTo(a.pos)).find(r => nearestReachable(a, accessCells(r).concat(aroundCells(r)), r.level));
        if (rk) { sh.reserved = a; a.job = { shelf: sh, rack: rk }; a.state = 'toRack'; return; }
      }
      return;
    }
    case 'toRack': {
      const j = a.job; if (!objects.has(j.rack.id) || !objects.has(j.shelf.id)) { if (j.shelf) j.shelf.reserved = null; a.job = null; a.state = 'idle'; return; }
      if (step(a, dt) || !a.path) {
        const sh = j.shelf; const have = G.S.storage[sh.product] || 0;
        const units = Math.min(have, itemOf(sh).cap - sh.stock, 24 + a.level * 4);
        if (units <= 0 || !sh.product) { sh.reserved = null; a.job = null; a.state = 'idle'; return; }
        G.S.storage[sh.product] -= units; j.units = units; j.pid = sh.product; refreshStorageVisuals();
        carry(a, true); a.timer = 0.6; a.state = 'pickup';
      }
      return;
    }
    case 'pickup': a.timer -= dt; if (a.timer <= 0) { if (nearestReachable(a, accessCells(a.job.shelf), a.job.shelf.level)) a.state = 'toShelf'; else abortJob(a); } return;
    case 'toShelf': {
      const j = a.job; if (!objects.has(j.shelf.id)) { abortJob(a); return; }
      if (step(a, dt)) { face(a, objCenter(j.shelf)); a.timer = 1.2; a.state = 'stocking'; } else if (!a.path) abortJob(a);
      return;
    }
    case 'stocking': {
      a.timer -= dt; if (a.timer > 0) return;
      const j = a.job, sh = j.shelf;
      if (sh.product === j.pid || !sh.product) {
        const put = Math.min(j.units, itemOf(sh).cap - sh.stock); sh.product = j.pid; sh.stock += put; j.units -= put; updateDisplay(sh);
        if (j.units > 0) G.S.storage[j.pid] = (G.S.storage[j.pid] || 0) + j.units;
      } else G.S.storage[j.pid] = (G.S.storage[j.pid] || 0) + j.units;
      j.units = 0; sh.reserved = null; carry(a, false); gainStaffXP(a, 1); a.job = null; a.state = 'idle'; a.timer = 0.3; refreshStorageVisuals();
      return;
    }
  }
}
function abortJob(a) { const j = a.job; if (j) { if (j.units) G.S.storage[j.pid] = (G.S.storage[j.pid] || 0) + j.units; j.units = 0; if (j.shelf) j.shelf.reserved = null; } carry(a, false); a.job = null; a.state = 'idle'; }
function updateJanitor(a, dt) {
  const dumps = ofKind('dumpster');
  switch (a.state) {
    case 'idle': {
      a.timer -= dt; if (a.timer > 0) { idleWander(a, dt); return; } a.timer = 1;
      if (!dumps.length) { if (Math.random() < 0.1) bubble(a, 'alert', 'warn'); return; }
      if ((a.bag || 0) >= 5) { const d = dumps[0]; if (nearestReachable(a, aroundCells(d), d.level)) { a.state = 'toDump'; a.dump = d; } return; }
      const ls = litter.filter(l => !l.reserved).sort((p, q) => (Math.hypot(p.x - a.pos.x, p.z - a.pos.z) + Math.abs(p.l - a.l) * 10) - (Math.hypot(q.x - a.pos.x, q.z - a.pos.z) + Math.abs(q.l - a.l) * 10));
      for (const l of ls) { const c = walkable(l.x, l.z, l.l) ? [[l.x, l.z]] : [[l.x + 1, l.z], [l.x - 1, l.z], [l.x, l.z + 1], [l.x, l.z - 1]]; if (nearestReachable(a, c, l.l)) { l.reserved = a; a.litterT = l; a.state = 'toLitter'; return; } }
      return;
    }
    case 'toLitter': if (!litter.includes(a.litterT)) { a.litterT = null; a.state = 'idle'; return; } if (step(a, dt) || !a.path) { a.timer = 1.4; a.state = 'sweep'; } return;
    case 'sweep': a.timer -= dt; a.mesh.rotation.y += dt * 3; if (a.timer <= 0) { if (litter.includes(a.litterT)) cleanLitter(a.litterT); a.litterT = null; a.bag = (a.bag || 0) + 1; gainStaffXP(a, 1); a.state = 'idle'; } return;
    case 'toDump': if (!objects.has(a.dump?.id)) { a.state = 'idle'; return; } if (step(a, dt) || !a.path) { a.bag = 0; a.state = 'idle'; a.timer = 0.8; } return;
  }
}
function updateManager(a, dt) {
  if (a.state === 'idle') {
    a.timer -= dt; if (a.timer > 0) { idleWander(a, dt); return; } a.timer = 2;
    const d = ofKind('desk')[0]; if (!d) { if (Math.random() < 0.2) bubble(a, 'alert', 'warn'); return; }
    a.desk = d; if (nearestReachable(a, backCells(d).concat(aroundCells(d)), d.level)) a.state = 'toDesk';
  } else if (a.state === 'toDesk') {
    if (!objects.has(a.desk?.id)) { a.state = 'idle'; return; }
    if (step(a, dt) || !a.path) { a.state = 'work'; a.timer = 3; face(a, objCenter(a.desk)); }
  } else if (a.state === 'work') {
    if (!objects.has(a.desk?.id)) { a.state = 'idle'; return; }
    a.timer -= dt; if (a.timer <= 0) { a.timer = 12 - a.level * 0.5; managerOrder(a); }
  }
}
function updateDriver(a, dt) {
  if (a.state === 'idle') {
    if (a.path && a.path.length) { step(a, dt); return; }
    a.timer -= dt; if (a.timer > 0) return; a.timer = 2;
    const vp = vanCurbCell();
    if (van.state === 'parked' && dockUnits() > 0 && storageFree() > 0) { if (goTo(a, vp[0], vp[1], 0) || Math.hypot(a.pos.x - vp[0] - 0.5, a.pos.z - vp[1] - 0.5) < 1.5) a.state = 'toVan'; }
    else if (Math.hypot(a.pos.x - vp[0], a.pos.z - vp[1]) > 3) goTo(a, vp[0], vp[1], 0);
  } else if (a.state === 'toVan') {
    if (step(a, dt) || !a.path) { if (startVanTrip(a)) { a.state = 'driving'; } else a.state = 'idle'; }
  } else if (a.state === 'driving') {
    if (van.state === 'parked') { const vp = vanCurbCell(); a.pos.set(vp[0] + 0.5, 0, vp[1] + 0.5); a.l = 0; a.state = 'idle'; a.timer = 2; gainStaffXP(a, 2); }
  }
}

// ================================================================ lojistik
export const dockUnits = () => Object.values(G.S.dock).reduce((s, v) => s + v, 0);
export function onOrder(pid) { return G.S.orders.reduce((s, o) => s + (o.items[pid] || 0), 0); }
export function orderCost(items, instant) { let c = 0; for (const pid in items) c += items[pid] * PRODUCT_BY_ID[pid].cost; return c * (instant ? 1 + INSTANT_MARKUP : 1); }
export function placeOrder(items, instant, silent = false) {
  const units = Object.values(items).reduce((s, v) => s + v, 0); if (!units) return false;
  const cost = orderCost(items, instant);
  if (cost > G.S.money) { if (!silent) toast('Yeterli paran yok', 'bad'); return false; }
  if (instant && units > storageFree()) { if (!silent) toast(`Depoda yer yok (boş: ${storageFree()} adet). Depo rafı ekle.`, 'bad'); return false; }
  G.S.money -= cost; G.S.today.stock += cost;
  if (instant) { for (const pid in items) G.S.storage[pid] = (G.S.storage[pid] || 0) + items[pid]; refreshStorageVisuals(); if (!silent) toast(`${icon('bolt', 16)} Hızlı teslimat depoya ulaştı`, 'good'); }
  else { G.S.orders.push({ items: { ...items }, eta: 25 }); if (!silent) toast(`${icon('truck', 16)} Sipariş verildi. Tır toptancı rampasına gidiyor.`, 'good'); }
  sfx.place(); refreshPanel();
  return true;
}
function managerOrder(a) {
  const tgt = G.S.mgr.targets; const items = {};
  for (const pid in tgt) {
    const p = PRODUCT_BY_ID[pid]; if (!p || p.level > G.S.level || !tgt[pid]) continue;
    const have = (G.S.storage[pid] || 0) + (G.S.dock[pid] || 0) + onOrder(pid);
    if (have < tgt[pid] * 0.6) items[pid] = Math.ceil((tgt[pid] - have) / p.box) * p.box;
  }
  if (!Object.keys(items).length) return;
  if (placeOrder(items, G.S.mgr.instant, true)) { bubble(a, 'box', 'good'); gainStaffXP(a, 1); toast(`${icon('briefcase', 16)} Müdür ${a.name} sipariş verdi (${Object.keys(items).length} ürün)`); }
}
// ---- araç rotası: garaj kapısı -> asfalt -> yol -> toptancı rampası
export const vehicleDef = () => VEHICLES.find(v => v.id === (G.S.vehicle || 'minibus')) || VEHICLES[0];
const garage = () => parking.garages[0] || null;
export function vanCurbCell() { const g = garage(); if (g) return g.out; return [Math.floor(G.homeX ?? 32), SIDEWALK_Z1]; }
function vanHome() {
  const g = garage();
  if (g) {
    const c = g.out; const n = g.dir === 'h' ? [0, c[1] < g.inside[1] ? -1 : 1] : [c[0] < g.inside[0] ? -1 : 1, 0];
    // aracın arkası kapıya dönük
    return { x: c[0] + 0.5 + n[0] * 1.6, z: c[1] + 0.5 + n[1] * 1.6, ry: Math.atan2(n[0], n[1]) - Math.PI / 2, g };
  }
  return { x: G.homeX ?? 32, z: ROAD.stopZ, ry: 0, g: null };
}
function routeToRoad() {
  const g = garage(); const h = vanHome();
  if (!g) return [[h.x, h.z]];
  const ent = entranceFor(g.out); if (!ent) return [[h.x, h.z]];
  const cp = carPath(g.out, ent) || [];
  return [[h.x, h.z], ...cp.map(([x, z]) => [x + 0.5, z + 0.5]), [ent[0] + 0.5, SIDEWALK_Z0 + 0.5], [ent[0] + 0.5, ROAD.stopZ], [ent[0] - 3, ROAD.stopZ]];
}
export function startVanTrip(driver = null) {
  if (van.state !== 'parked') return false;
  if (dockUnits() <= 0) { if (!driver) toast('Rampada bekleyen koli yok', 'bad'); return false; }
  if (storageFree() <= 0) { if (!driver) toast('Depo dolu. Depo rafı ekle.', 'bad'); return false; }
  van.pts = [...routeToRoad(), [DOCK.stopX, ROAD.stopZ]]; van.i = 1;
  van.state = 'toDock'; van.driver = driver; sfx.truck(); refreshPanel(); return true;
}
function driveVan(dt, speed) {
  const p = van.pts[van.i]; if (!p) return true;
  const dx = p[0] - van.x, dz = p[1] - van.z, d = Math.hypot(dx, dz);
  const onRoad = van.z > ROAD.z0 - 0.5; const sp = (onRoad ? speed : 4) * dt;
  if (d <= sp) { van.x = p[0]; van.z = p[1]; van.i++; } else { van.x += dx / d * sp; van.z += dz / d * sp; }
  if (d > 0.05) van.mesh.rotation.y = lerpAngle(van.mesh.rotation.y, Math.atan2(dx, dz) - Math.PI / 2, Math.min(1, dt * 5));
  return false;
}
function updateVan(dt) {
  const vd = vehicleDef(); const speed = vd.speed * (van.driver ? 1 + 0.06 * (van.driver.level - 1) : 1);
  if (van.state === 'toDock') { if (driveVan(dt, speed)) { van.state = 'loading'; van.timer = 3; } }
  else if (van.state === 'loading') {
    van.timer -= dt;
    if (van.timer <= 0) {
      let cap = Math.min(vd.cap, storageFree()); van.load = {};
      for (const pid in G.S.dock) { const n = Math.min(cap, G.S.dock[pid]); if (n > 0) { van.load[pid] = n; G.S.dock[pid] -= n; cap -= n; } if (G.S.dock[pid] <= 0) delete G.S.dock[pid]; }
      renderDock(dockUnits()); van.pts = [[van.x, van.z], ...routeToRoad().reverse()]; van.i = 1; van.state = 'toStore'; refreshPanel();
    }
  } else if (van.state === 'toStore') {
    if (driveVan(dt, speed)) {
      const h = vanHome(); van.state = 'unloading'; van.timer = h.g ? 2.5 : 7;
      if (!h.g && !G.warnedGarage) { G.warnedGarage = true; toast(`${icon('alert', 16)} Garaj kapısı yok: araç kaldırımda yavaş boşaltıyor. Asfaltla yola bağlı bir garaj kapısı yap.`, 'bad', 7000); }
    }
  } else if (van.state === 'unloading') {
    van.timer -= dt;
    if (van.timer <= 0) {
      for (const pid in van.load) G.S.storage[pid] = (G.S.storage[pid] || 0) + van.load[pid];
      const n = Object.values(van.load).reduce((s, v) => s + v, 0); van.load = {};
      refreshStorageVisuals(); if (!van.driver) toast(`${icon('van', 16)} ${vd.name} ${n} adet ürünü depoya taşıdı`, 'good'); else gainStaffXP(van.driver, 1);
      van.state = 'parked'; van.driver = null; refreshPanel(); sfx.stock();
    }
  } else { const h = vanHome(); van.x = h.x; van.z = h.z; van.mesh.rotation.y = h.ry; }
  van.mesh.position.set(van.x, 0, van.z);
}
function updateTruck(dt) {
  G.S.orders.forEach(o => o.eta -= dt);
  if (truck.state === 'idle') {
    const ready = G.S.orders.filter(o => o.eta <= 0);
    if (ready.length) { truck.cargo = ready; G.S.orders = G.S.orders.filter(o => o.eta > 0); truck.state = 'arriving'; truck.x = -150; sfx.truck(); }
  } else if (truck.state === 'arriving') {
    const v = Math.max(3, Math.min(14, (DOCK.x - truck.x) * 0.9)); truck.x += v * dt; truck.mesh.rotation.y = 0;
    if (truck.x >= DOCK.x) { truck.x = DOCK.x; truck.state = 'unloading'; truck.timer = 3; }
  } else if (truck.state === 'unloading') {
    truck.timer -= dt;
    if (truck.timer <= 0) {
      truck.cargo.forEach(o => { for (const pid in o.items) G.S.dock[pid] = (G.S.dock[pid] || 0) + o.items[pid]; });
      truck.cargo = []; renderDock(dockUnits()); truck.state = 'leaving'; refreshPanel();
      toast(`${icon('warehouse', 16)} Sipariş toptancı rampasına teslim edildi. Getirmek için tıkla.`, 'good', 4000, () => { startVanTrip(); });
    }
  } else if (truck.state === 'leaving') { truck.mesh.rotation.y = Math.PI; truck.x -= 12 * dt; if (truck.x < -160) truck.state = 'idle'; }
  truck.mesh.position.set(truck.x, 0, ROAD.stopZ);
}
export function buyVehicle(id) {
  const v = VEHICLES.find(x => x.id === id); if (!v || G.S.money < v.price) return false;
  if (van.state !== 'parked') { toast('Araç şu an yolda, dönünce değiştirebilirsin', 'bad'); return false; }
  G.S.money -= v.price; G.S.today.build += v.price; G.S.vehicle = id; setVanModel(id); sfx.level(); toast(`${icon('van', 16)} Yeni aracın: ${v.name} (${v.cap} adet/sefer)`, 'good'); return true;
}

// ================================================================ ekonomi / seviye
export function addXP(n) {
  const S = G.S; S.xp += n;
  while (S.xp >= xpForLevel(S.level)) {
    S.xp -= xpForLevel(S.level); S.level++;
    const unl = [...PRODUCTS.filter(p => p.level === S.level).map(p => p.name), ...ITEMS.filter(i => i.level === S.level).map(i => i.name), ...STAFF.filter(s => s.level === S.level).map(s => s.name)];
    onLevelUp(S.level, unl); sfx.level();
  }
}
function payWages(dt) {
  const st = staffList(); if (!st.length) return;
  if (!G.S.open && !customers().length) return;
  let w = 0; st.forEach(a => w += STAFF_BY_ID[a.role].wage * (a.paused ? 0.5 : 1));
  const c = w * dt / 60; G.S.money -= c; G.S.today.wages += c;
}
export function newDay() {
  const S = G.S;
  S.history.push({ day: S.day, ...S.today }); if (S.history.length > 14) S.history.shift();
  S.day++; S.today = freshToday();
}
export const freshToday = () => ({ revenue: 0, profit: 0, stock: 0, wages: 0, build: 0, customers: 0, stolen: 0 });
export function parkingFactor() { return 0.5 + 0.5 * Math.min(1, parking.connected / PARKING_STANDARD); }

// ================================================================ ana simülasyon adımı
export function updateSim(dt) {
  const S = G.S;
  S.time += dt / 60; if (S.time >= 24) { S.time -= 24; newDay(); }
  if (S.open) {
    spawnT -= dt;
    if (spawnT <= 0) {
      const sh = shelves(); const stocked = sh.filter(o => o.stock > 0).length;
      const pids = stockedPids(); const avgR = pids.length ? pids.reduce((s, id) => s + S.prices[id] / PRODUCT_BY_ID[id].base, 0) / pids.length : 1;
      const night = S.time < 7 || S.time > 22 ? 0.75 : 1;
      const f = (0.5 + S.rating / 5) * (1 + appeal() * 0.02 + Math.min(30, stocked) * 0.1 + S.level * 0.05) * night * clamp(1.6 - avgR * 0.6, 0.5, 1.4) * parkingFactor();
      spawnT = clamp(9 / f, 1.0, 25) * rand(0.6, 1.4);
      if (customers().length < 6 + S.level * 2 + Math.min(40, sh.length)) spawnCustomer();
    }
  }
  for (const a of [...agents]) {
    a.moving = false;
    if (a.kind === 'customer') { updateCustomer(a, dt); maybeLitter(a, dt); } else updateStaff(a, dt);
    a.mesh.position.copy(a.pos);
    a.mesh.visible = a.state !== 'driving' && (G.view >= LEVELS || a.l <= G.view);
    animatePerson(a.mesh, a.moving, dt, !!a.carton, a.speed / 1.7);
  }
  updateRegisters(dt);
  updateCars(dt); updateVan(dt); updateTruck(dt);
  payWages(dt);
}
