import * as THREE from 'three';
import { G, scene, rand, pick, clamp, lerpAngle, fmt, sfx } from './core.js';
import { icon } from './icons.js';
import { PRODUCTS, PRODUCT_BY_ID, ITEM_BY_ID, STAFF, STAFF_BY_ID, FIRST_NAMES, LAST_NAMES, W, SIDEWALK_Z0, SIDEWALK_Z1, INSTANT_MARKUP, VAN_CAPACITY, xpForLevel, ITEMS } from './data.js';
import { findPath, agentWalk, accessCells, backCells, aroundCells, idx, occ, inBounds, isOwned } from './grid.js';
import { objects, shelves, registers, ofKind, itemOf, objCenter, updateDisplay, storageFree, storageUsed, refreshStorageVisuals, appeal, isIndoor } from './store.js';
import { makePerson, animatePerson, makeBasket, makeCarton, makeLitter } from './models.js';
import { van, truck, ROAD, DOCK, renderDock } from './world.js';
import { toast, floatText, onLevelUp, refreshPanel } from './ui.js';

// ================================================================ ajanlar
export const agents = [];
export const litter = [];
const cellOf = v => [clamp(Math.floor(v.x), 0, W - 1), clamp(Math.floor(v.z), 0, 55)];
function makeAgent(kind, look, extra = {}) {
  const a = { kind, mesh: makePerson(look), pos: new THREE.Vector3(), path: null, goal: null, speed: rand(1.5, 1.9), state: 'idle', timer: 0, bubble: null, ...extra };
  scene.add(a.mesh); agents.push(a); return a;
}
export function removeAgent(a) {
  scene.remove(a.mesh); if (a.bubble) a.bubble.el.remove();
  const i = agents.indexOf(a); if (i >= 0) agents.splice(i, 1);
  if (a.register) { const q = a.register.queue; const k = q.indexOf(a); if (k >= 0) q.splice(k, 1); }
  if (a.post && a.post.cashier === a) a.post.cashier = null;
  if (a.job && a.job.shelf && a.job.shelf.reserved === a) a.job.shelf.reserved = null;
  if (a.job && a.job.units && a.job.pid) G.S.storage[a.job.pid] = (G.S.storage[a.job.pid] || 0) + a.job.units;
  if (a.litterT) a.litterT.reserved = null;
}
function goTo(a, tx, tz) { const [sx, sz] = cellOf(a.pos); const p = findPath(sx, sz, tx, tz); a.path = p; a.goal = p ? [tx, tz] : null; return !!p; }
export function repathAll() { agents.forEach(a => { if (a.goal && a.path) { if (!goTo(a, a.goal[0], a.goal[1])) a.path = null; } }); }
function step(a, dt) {
  if (!a.path) return false;
  if (!a.path.length) return true;
  const [cx, cz] = a.path[0]; const tx = cx + 0.5, tz = cz + 0.5;
  const dx = tx - a.pos.x, dz = tz - a.pos.z, d = Math.hypot(dx, dz); const s = a.speed * dt;
  if (d <= s) { a.pos.x = tx; a.pos.z = tz; a.path.shift(); } else { a.pos.x += dx / d * s; a.pos.z += dz / d * s; }
  if (d > 0.01) a.mesh.rotation.y = lerpAngle(a.mesh.rotation.y, Math.atan2(dx, dz), Math.min(1, dt * 10));
  a.moving = true; return a.path.length === 0;
}
function face(a, v) { a.mesh.rotation.y = Math.atan2(v.x - a.pos.x, v.z - a.pos.z); }
function nearestReachable(a, cells) {
  const cs = cells.filter(([x, z]) => agentWalk(x, z));
  cs.sort((p, q) => Math.hypot(p[0] + .5 - a.pos.x, p[1] + .5 - a.pos.z) - Math.hypot(q[0] + .5 - a.pos.x, q[1] + .5 - a.pos.z));
  for (const c of cs) if (goTo(a, c[0], c[1])) return c;
  return null;
}
export function bubble(a, ic, cls = '', dur = 2.4) {
  if (!a.bubble) { const el = document.createElement('div'); el.className = 'bubble'; document.getElementById('bubbles').appendChild(el); a.bubble = { el, t: 0 }; }
  a.bubble.el.className = 'bubble ' + cls; a.bubble.el.innerHTML = ic.startsWith('<') ? ic : icon(ic, 16); a.bubble.t = dur; a.bubble.el.style.display = 'flex';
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
function spawnCustomer() {
  const left = Math.random() < 0.5;
  const a = makeAgent('customer', {}, { speed: rand(1.45, 1.9) });
  a.pos.set(left ? -12 : W + 12, 0, rand(SIDEWALK_Z0 + 0.3, SIDEWALK_Z1 + 0.7)); a.exitLeft = Math.random() < 0.5;
  const stocked = stockedPids().map(id => PRODUCT_BY_ID[id]), un = unlocked();
  const n = 1 + Math.floor(Math.random() * Math.min(4, 1.5 + G.S.level / 2));
  a.wants = [];
  for (let i = 0; i < n; i++) {
    const pid = stocked.length && Math.random() < 0.9 ? weighted(stocked) : weighted(un);
    if (!a.wants.find(w => w.pid === pid)) a.wants.push({ pid, qty: 1 + (Math.random() < 0.4 ? 1 : 0) + (Math.random() < 0.12 ? 2 : 0) });
  }
  const guards = agents.some(s => s.role === 'guvenlik'), cams = ofKind('camera').length;
  a.thief = Math.random() < (guards || cams ? 0.035 : 0.05);
  a.cart = []; a.missing = 0; a.expensive = 0; a.state = 'nextItem'; a.path = [];
  a.mesh.position.copy(a.pos);
  a.basket = makeBasket(); a.basket.visible = false; a.mesh.userData.hold.add(a.basket); a.basket.position.set(0.22, -0.25, -0.2);
}
function leaveStore(a, mood) {
  if (a.register) { const q = a.register.queue; const k = q.indexOf(a); if (k >= 0) q.splice(k, 1); a.register = null; }
  a.state = 'leaving'; a.basket.visible = false;
  const ex = a.exitLeft ? 0 : W - 1;
  if (!goTo(a, ex, SIDEWALK_Z0 + (Math.random() < 0.5 ? 0 : 1))) a.path = [];
  a.path.push([a.exitLeft ? -13 : W + 13, SIDEWALK_Z0 + 1]);
  if (mood === 'thief') return;
  let score = 5;
  if (mood === 'angry') score = 1;
  else { score -= 0.9 * a.missing + 0.8 * a.expensive + Math.max(0, ((a.wait || 0) - 25) / 20); if (!a.cart.length && !a.paid) score = Math.min(score, 2); }
  const dirt = litter.length; score -= Math.min(1.5, dirt * 0.08);
  G.diag = G.diag || { missing: 0, expensive: 0, angry: 0, n: 0 }; G.diag.n++; G.diag.missing += a.missing; G.diag.expensive += a.expensive; if (mood === 'angry') G.diag.angry++;
  score = clamp(score, 1, 5);
  G.S.rating = clamp(G.S.rating * 0.94 + score * 0.06, 1, 5);
  G.S.today.customers++;
}
function updateCustomer(a, dt) {
  switch (a.state) {
    case 'nextItem': {
      if (a.path && a.path.length) { step(a, dt); return; }
      const w = a.wants.shift();
      if (!w) { a.state = a.cart.length && a.thief ? 'steal' : 'toRegister'; return; }
      const cands = shelves().filter(o => o.product === w.pid && o.stock > 0).sort((p, q) => objCenter(p).distanceTo(a.pos) - objCenter(q).distanceTo(a.pos));
      for (const o of cands) if (nearestReachable(a, accessCells(o))) { a.shelf = o; a.want = w; a.state = 'toShelf'; return; }
      a.missing++; bubble(a, `<img src="${thumbOf(w.pid)}">` + icon('question', 14), 'warn'); a.path = [];
      return;
    }
    case 'toShelf': {
      if (!objects.has(a.shelf?.id)) { a.state = 'nextItem'; a.path = []; return; }
      if (isIndoor(...cellOf(a.pos))) a.basket.visible = true;
      if (step(a, dt)) { a.state = 'browse'; a.timer = rand(0.9, 1.8); face(a, objCenter(a.shelf)); }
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
    case 'toRegister': {
      if (!a.cart.length) { bubble(a, a.missing ? 'frown' : 'smile', a.missing ? 'bad' : ''); leaveStore(a); return; }
      const regs = registers().filter(r => accessCells(r).some(c => agentWalk(c[0], c[1])));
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
      if (i !== a.slotIdx) { a.slotIdx = i; const c = slotCell(r, i); if (c) goTo(a, c[0], c[1]); }
      step(a, dt);
      if (!a.path || !a.path.length) face(a, objCenter(r));
      a.wait += dt;
      if (a.wait > 32 && a.wait < 32 + dt * 1.5) bubble(a, 'hourglass', 'warn');
      if (a.wait > 60 && a.pay === 0) { bubble(a, 'angry', 'bad'); returnCart(a); leaveStore(a, 'angry'); }
      return;
    }
    case 'steal': {
      // hırsız: kasaya uğramadan çıkışa
      a.state = 'thiefOut'; leaveStore(a, 'thief'); a.basket.visible = false;
      return;
    }
    case 'thiefOut': case 'leaving': {
      if (a.state === 'thiefOut' && !a.caughtCheck) checkThief(a);
      if (step(a, dt) || !a.path) removeAgent(a);
      return;
    }
  }
}
function returnCart(a) {
  // ürünleri raflara geri koymaz, depoya iade sayılır
  a.cart.forEach(it => G.S.storage[it.pid] = (G.S.storage[it.pid] || 0) + it.n); a.cart = [];
}
function checkThief(a) {
  const [cx, cz] = cellOf(a.pos); if (isOwned(cx, cz) && isIndoor(cx, cz)) return;
  a.caughtCheck = true;
  const value = a.cart.reduce((s, it) => s + it.n * it.price, 0);
  const guards = agents.filter(s => s.role === 'guvenlik' && !s.paused);
  const cams = ofKind('camera');
  const seenByCam = cams.some(c => objCenter(c).distanceTo(a.pos) < 9);
  const nearGuard = guards.some(g => g.pos.distanceTo(a.pos) < (seenByCam ? 22 : 9));
  if (guards.length && (nearGuard || (seenByCam && Math.random() < 0.7))) {
    const g = guards.sort((p, q) => p.pos.distanceTo(a.pos) - q.pos.distanceTo(a.pos))[0];
    bubble(a, 'thief', 'bad', 3); bubble(g, 'shield', 'good', 3);
    returnCart(a); toast(`${icon('shield', 16)} Güvenlik bir hırsızı yakaladı (${fmt(value)} değerinde ürün kurtarıldı)`, 'good');
    gainStaffXP(g, 2);
  } else if (value > 0) {
    bubble(a, 'thief', 'bad', 3);
    G.S.today.stolen += value;
    toast(`${icon('thief', 16)} Hırsızlık! ${fmt(value)} değerinde ürün çalındı.`, 'bad');
  }
}
function slotCell(r, i) {
  const fr = accessCells(r); if (!fr.length) return null;
  const [fx, fz] = [[0, 1], [1, 0], [0, -1], [-1, 0]][r.rot];
  const base = fr[0]; let cell = base;
  for (let k = 1; k <= i; k++) { const n = [base[0] + fx * k, base[1] + fz * k]; if (agentWalk(n[0], n[1])) cell = n; else break; }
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
    const who = regStaffed(r);
    const c = r.queue[0];
    const scr = r.mesh.userData.screen; if (scr) scr.material.emissiveIntensity = who || (c && c.pay > 0) ? 1.2 : 0.25;
    if (!c || c.slotIdx !== 0 || (c.path && c.path.length)) continue;
    const items = c.cart.reduce((s, it) => s + it.n, 0);
    if (who === 'staff') c.pay += dt * (1 + 0.1 * (r.cashier.level - 1));
    else if (who === 'self') c.pay += dt * 0.6;
    if (c.pay >= 1 + items * 0.45) {
      const total = c.cart.reduce((s, it) => s + it.n * it.price, 0);
      const cost = c.cart.reduce((s, it) => s + it.n * PRODUCT_BY_ID[it.pid].cost, 0);
      G.S.money += total; G.S.today.revenue += total; G.S.today.profit += total - cost; G.S.stats.sold += items; G.S.stats.revenue += total;
      addXP(total * 0.5);
      floatText('+' + fmt(total), objCenter(r).setY(2));
      sfx.cash(); bubble(c, c.missing || c.expensive ? 'smile' : 'smile', 'good');
      if (who === 'staff') gainStaffXP(r.cashier, 1);
      c.paid = true; c.cart = []; leaveStore(c);
    }
  }
}

// ---------------------------------------------------------------- çöp
export function addLitter(x, z) {
  const m = makeLitter(); m.position.set(x + rand(0.2, 0.8), 0.02, z + rand(0.2, 0.8)); scene.add(m);
  litter.push({ x, z, mesh: m, reserved: null });
}
export function cleanLitter(l) { scene.remove(l.mesh); const i = litter.indexOf(l); if (i >= 0) litter.splice(i, 1); }
function maybeLitter(a, dt) {
  if (a.kind !== 'customer' || a.state === 'leaving' || a.state === 'thiefOut') return;
  if (Math.random() > dt * 0.006) return;
  const [x, z] = cellOf(a.pos); if (!isOwned(x, z) || litter.length > 40) return;
  const bins = ofKind('bin'); if (bins.some(b => objCenter(b).distanceTo(a.pos) < 6)) return;
  addLitter(x, z);
}

// ================================================================ personel
const ROLE_LOOK = {
  kasiyer: { top: 0x2fb380, staff: 0x1f7a57 }, reyon: { top: 0xff8c42, staff: 0xd8652a }, sofor: { top: 0x2a5bb8, cap: 0x1f3f80, staff: 0x1f3f80 },
  temizlik: { top: 0x8a94a3, staff: 0x5b6573 }, mudur: { top: 0x2c3038, pants: 0x2c3038, staff: 0xffffff }, guvenlik: { top: 0x111318, pants: 0x111318, cap: 0x111318, staff: 0xf2c230 },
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
export function fireStaff(a) { removeAgent(a); }
export function gainStaffXP(a, n) {
  a.xp += n; const need = 6 + a.level * 4;
  if (a.xp >= need && a.level < 10) { a.xp -= need; a.level++; a.speed = 1.9 * (1 + 0.06 * (a.level - 1)); bubble(a, 'levelup', 'good'); toast(`${icon('levelup', 16)} ${a.name} seviye ${a.level} oldu`, 'good'); }
}
function idleWander(a, dt) {
  if (a.path && a.path.length) { step(a, dt); return; }
  a.timer -= dt; if (a.timer > 0) return; a.timer = rand(4, 9);
  const own = []; for (let k = 0; k < 20; k++) { const x = Math.floor(rand(0, W)), z = Math.floor(rand(0, 46)); if (isOwned(x, z) && agentWalk(x, z) && isIndoor(x, z)) { goTo(a, x, z); break; } }
}
function updateStaff(a, dt) {
  if (a.paused) { if (a.post && a.post.cashier === a) { a.post.cashier = null; a.post = null; a.atPost = false; a.state = 'idle'; } idleWander(a, dt * 0.5); return; }
  const role = a.role;
  if (role === 'kasiyer') {
    if (a.state === 'idle') {
      a.timer -= dt; if (a.timer > 0) { idleWander(a, dt); return; } a.timer = 1.5;
      const r = registers().find(r => itemOf(r).kind === 'register' && !r.cashier);
      if (r) { r.cashier = a; a.post = r; a.atPost = false; if (nearestReachable(a, backCells(r)) || nearestReachable(a, aroundCells(r))) a.state = 'toPost'; else { r.cashier = null; a.post = null; } }
    } else if (a.state === 'toPost') {
      if (!a.post || !objects.has(a.post.id)) { a.post = null; a.state = 'idle'; return; }
      if (step(a, dt)) { a.atPost = true; a.state = 'post'; face(a, objCenter(a.post)); } else if (!a.path) { a.post.cashier = null; a.post = null; a.state = 'idle'; }
    } else if (a.state === 'post') { if (!a.post || !objects.has(a.post.id)) { a.post = null; a.atPost = false; a.state = 'idle'; } }
    return;
  }
  if (role === 'reyon') return updateRestocker(a, dt);
  if (role === 'temizlik') return updateJanitor(a, dt);
  if (role === 'mudur') return updateManager(a, dt);
  if (role === 'guvenlik') { idleWander(a, dt); return; }
  if (role === 'sofor') return updateDriver(a, dt);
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
        const rk = racks.sort((p, q) => objCenter(p).distanceTo(a.pos) - objCenter(q).distanceTo(a.pos)).find(r => nearestReachable(a, accessCells(r).concat(aroundCells(r))));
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
    case 'pickup': a.timer -= dt; if (a.timer <= 0) { if (nearestReachable(a, accessCells(a.job.shelf))) a.state = 'toShelf'; else { abortJob(a); } } return;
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
      if ((a.bag || 0) >= 5) { const d = dumps[0]; if (nearestReachable(a, aroundCells(d))) { a.state = 'toDump'; a.dump = d; } return; }
      const ls = litter.filter(l => !l.reserved).sort((p, q) => Math.hypot(p.x - a.pos.x, p.z - a.pos.z) - Math.hypot(q.x - a.pos.x, q.z - a.pos.z));
      for (const l of ls) { const c = agentWalk(l.x, l.z) ? [[l.x, l.z]] : [[l.x + 1, l.z], [l.x - 1, l.z], [l.x, l.z + 1], [l.x, l.z - 1]]; if (nearestReachable(a, c)) { l.reserved = a; a.litterT = l; a.state = 'toLitter'; return; } }
      return;
    }
    case 'toLitter': {
      if (!litter.includes(a.litterT)) { a.litterT = null; a.state = 'idle'; return; }
      if (step(a, dt) || !a.path) { a.timer = 1.4; a.state = 'sweep'; }
      return;
    }
    case 'sweep': a.timer -= dt; a.mesh.rotation.y += dt * 3; if (a.timer <= 0) { if (litter.includes(a.litterT)) cleanLitter(a.litterT); a.litterT = null; a.bag = (a.bag || 0) + 1; gainStaffXP(a, 1); a.state = 'idle'; } return;
    case 'toDump': if (!objects.has(a.dump?.id)) { a.state = 'idle'; return; } if (step(a, dt) || !a.path) { a.bag = 0; a.state = 'idle'; a.timer = 0.8; } return;
  }
}
function updateManager(a, dt) {
  const desks = ofKind('desk');
  if (a.state === 'idle') {
    a.timer -= dt; if (a.timer > 0) { idleWander(a, dt); return; } a.timer = 2;
    const d = desks[0]; if (!d) { if (Math.random() < 0.2) bubble(a, 'alert', 'warn'); return; }
    a.desk = d; if (nearestReachable(a, accessCells(d).concat(aroundCells(d)))) a.state = 'toDesk';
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
    if (van.state === 'parked' && dockUnits() > 0 && storageFree() > 0) {
      const vx = Math.floor(van.x); if (goTo(a, vx, SIDEWALK_Z1)) a.state = 'toVan';
    } else if (Math.abs(a.pos.x - van.x) > 3) goTo(a, Math.floor(van.x) + 2, SIDEWALK_Z0);
  } else if (a.state === 'toVan') {
    if (step(a, dt) || !a.path) { if (startVanTrip(a)) { a.mesh.visible = false; a.state = 'driving'; } else a.state = 'idle'; }
  } else if (a.state === 'driving') {
    if (van.state === 'parked') { a.mesh.visible = true; a.pos.set(van.x, 0, SIDEWALK_Z1 + 0.5); a.state = 'idle'; a.timer = 2; gainStaffXP(a, 2); }
  }
}

// ================================================================ lojistik
export const dockUnits = () => Object.values(G.S.dock).reduce((s, v) => s + v, 0);
export function onOrder(pid) { return G.S.orders.reduce((s, o) => s + (o.items[pid] || 0), 0); }
export function orderCost(items, instant) { let c = 0; for (const pid in items) c += items[pid] * PRODUCT_BY_ID[pid].cost; return c * (instant ? 1 + INSTANT_MARKUP : 1); }
// items: {pid: units}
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
export function startVanTrip(driver = null) {
  if (van.state !== 'parked') return false;
  if (dockUnits() <= 0) { if (!driver) toast('Rampada bekleyen koli yok', 'bad'); return false; }
  if (storageFree() <= 0) { if (!driver) toast('Depo dolu. Depo rafı ekle.', 'bad'); return false; }
  van.state = 'toDock'; van.driver = driver; sfx.truck(); refreshPanel(); return true;
}
function updateVan(dt) {
  const speed = 9 * (van.driver ? 1 + 0.06 * (van.driver.level - 1) : 1);
  const home = G.homeX ?? 32;
  const m = van.mesh;
  if (van.state === 'toDock') {
    van.x -= speed * dt; m.rotation.y = Math.PI;
    if (van.x <= DOCK.stopX) { van.x = DOCK.stopX; van.state = 'loading'; van.timer = 3; }
  } else if (van.state === 'loading') {
    van.timer -= dt;
    if (van.timer <= 0) {
      let cap = Math.min(VAN_CAPACITY, storageFree()); van.load = {};
      for (const pid in G.S.dock) { const n = Math.min(cap, G.S.dock[pid]); if (n > 0) { van.load[pid] = n; G.S.dock[pid] -= n; cap -= n; } if (G.S.dock[pid] <= 0) delete G.S.dock[pid]; }
      renderDock(dockUnits()); van.state = 'toStore'; refreshPanel();
    }
  } else if (van.state === 'toStore') {
    van.x += speed * dt; m.rotation.y = 0;
    if (van.x >= home) { van.x = home; van.state = 'unloading'; van.timer = 2.5; }
  } else if (van.state === 'unloading') {
    van.timer -= dt;
    if (van.timer <= 0) {
      for (const pid in van.load) G.S.storage[pid] = (G.S.storage[pid] || 0) + van.load[pid];
      const n = Object.values(van.load).reduce((s, v) => s + v, 0); van.load = {};
      refreshStorageVisuals(); if (!van.driver) toast(`${icon('van', 16)} Minibüs ${n} adet ürünü depoya taşıdı`, 'good'); else gainStaffXP(van.driver, 1);
      van.state = 'parked'; van.driver = null; refreshPanel(); sfx.stock();
    }
  } else { van.x = home; m.rotation.y = 0; }
  m.position.set(van.x, 0, ROAD.stopZ);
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
      toast(`${icon('warehouse', 16)} Sipariş toptancı rampasına teslim edildi`, 'good', 3500, () => { startVanTrip(); });
    }
  } else if (truck.state === 'leaving') {
    truck.mesh.rotation.y = Math.PI; truck.x -= 12 * dt; if (truck.x < -160) truck.state = 'idle';
  }
  truck.mesh.position.set(truck.x, 0, ROAD.stopZ);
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

// ================================================================ ana simülasyon adımı
export function updateSim(dt) {
  const S = G.S;
  const prevH = S.time; S.time += dt / 60; if (S.time >= 24) { S.time -= 24; newDay(); }
  // müşteri doğumu
  if (S.open) {
    spawnT -= dt;
    if (spawnT <= 0) {
      const sh = shelves(); const stocked = sh.filter(o => o.stock > 0).length;
      const pids = stockedPids(); const avgR = pids.length ? pids.reduce((s, id) => s + S.prices[id] / PRODUCT_BY_ID[id].base, 0) / pids.length : 1;
      const night = S.time < 7 || S.time > 22 ? 0.35 : 1;
      const f = (0.5 + S.rating / 5) * (1 + appeal() * 0.025 + stocked * 0.12 + S.level * 0.05) * night * clamp(1.6 - avgR * 0.6, 0.5, 1.4);
      spawnT = clamp(10 / f, 1.2, 25) * rand(0.6, 1.4);
      if (customers().length < 6 + S.level * 2 + sh.length) spawnCustomer();
    }
  }
  for (const a of [...agents]) {
    a.moving = false;
    if (a.kind === 'customer') { updateCustomer(a, dt); maybeLitter(a, dt); } else updateStaff(a, dt);
    a.mesh.position.copy(a.pos);
    animatePerson(a.mesh, a.moving, dt, !!a.carton, a.speed / 1.7);
  }
  updateRegisters(dt);
  updateVan(dt); updateTruck(dt);
  payWages(dt);
}

// ürün resimleri ui modülünden gelir (thumb önbelleği)
import { thumbs } from './models.js';
export const thumbOf = pid => thumbs[pid] || '';
