import * as THREE from 'three';
import { G, $, fmt, esc, clamp, sfx, camera, renderer, native } from './core.js';
import { icon } from './icons.js';
import { PRODUCTS, PRODUCT_BY_ID, CATS, ITEMS, ITEM_BY_ID, ITEM_CATS, WALLS, OPENINGS, FLOORS, PAINTS, STAFF, STAFF_BY_ID, INSTANT_MARKUP, xpForLevel, GAME_VERSION, VEHICLES, RATING_CATS, PARKING_STANDARD, LEVELS, UPPER_FLOOR_EXTRA } from './data.js';
import { thumbs, buildItemMesh } from './models.js';
import { objects, shelves, registers, ofKind, itemOf, storageCap, storageUsed, storageFree, updateDisplay, refreshStorageVisuals, appeal, parking, applyView, salesBonus } from './store.js';
import { agents, staffList, hireStaff, fireStaff, placeOrder, orderCost, onOrder, dockUnits, startVanTrip, acceptChance, customers, vehicleDef, buyVehicle, parkingFactor, varietyScore } from './sim.js';
import { van, truck } from './world.js';
import { B, setTool, cancelTool, rotateTool, enterBuild, exitBuild, enterLand, exitLand, toggleDecorOverlay, showGrid, renderDecorOverlay } from './build.js';

// ================================================================ küçük yardımcılar
const thumb = (pid, cls = 'thumb') => `<img class="${cls}" src="${thumbs[pid]}" alt="">`;
export const itemThumbs = {};
export function makeItemThumbs() {
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x99a2ad, 1.8));
  const dl = new THREE.DirectionalLight(0xffffff, 2.2); dl.position.set(3, 5, 4); scene.add(dl);
  const cam = new THREE.PerspectiveCamera(28, 1, 0.05, 50);
  const S = 160; const rt = new THREE.WebGLRenderTarget(S, S, { samples: 4 }); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const buf = new Uint8Array(S * S * 4); const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
  const prev = renderer.getRenderTarget(), prevTM = renderer.toneMapping, prevEnv = null; renderer.toneMapping = THREE.NoToneMapping;
  const shot = (obj) => {
    scene.add(obj); obj.rotation.y = -0.6;
    const bb = new THREE.Box3().setFromObject(obj); const ctr = bb.getCenter(new THREE.Vector3()); const r = bb.getSize(new THREE.Vector3()).length() * 0.5;
    const dist = r / Math.sin(14 * Math.PI / 180);
    cam.position.set(ctr.x + dist * 0.5, ctr.y + dist * 0.45, ctr.z + dist * 0.74); cam.lookAt(ctr);
    renderer.setRenderTarget(rt); renderer.setClearColor(0, 0); renderer.clear(); renderer.render(scene, cam);
    renderer.readRenderTargetPixels(rt, 0, 0, S, S, buf);
    const img = g.createImageData(S, S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const s = ((S - 1 - y) * S + x) * 4, d = (y * S + x) * 4; for (let k = 0; k < 4; k++) img.data[d + k] = buf[s + k]; }
    g.clearRect(0, 0, S, S); g.putImageData(img, 0, 0); scene.remove(obj); return c.toDataURL();
  };
  ITEMS.forEach(it => { const m = buildItemMesh(it); m.traverse(o => { if (o.isLight) o.intensity = 0; }); itemThumbs[it.id] = shot(m); });
  renderer.setRenderTarget(prev); renderer.toneMapping = prevTM; renderer.setClearColor(0, 1); rt.dispose();
}

// ================================================================ bildirimler
export function toast(msg, cls = '', ms = 3200, onClick = null) {
  const box = $('#toasts'); const el = document.createElement('div'); el.className = 'toast ' + cls; el.innerHTML = msg;
  if (onClick) { el.classList.add('clickable'); el.onclick = () => { onClick(); el.remove(); }; }
  box.appendChild(el); while (box.children.length > 5) box.firstChild.remove();
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, ms);
}
export function project(v) { const p = v.clone().project(camera); return { x: (p.x + 1) / 2 * innerWidth, y: (1 - p.y) / 2 * innerHeight, vis: p.z < 1 && p.z > -1 }; }
export function floatText(txt, v, neg = false) {
  const p = project(v); if (!p.vis) return;
  const el = document.createElement('div'); el.className = 'float' + (neg ? ' neg' : ''); el.textContent = txt;
  el.style.left = p.x + 'px'; el.style.top = p.y + 'px'; $('#bubbles').appendChild(el); setTimeout(() => el.remove(), 1400);
}
export function onLevelUp(level, unl) {
  const el = $('#levelBanner');
  el.innerHTML = `<div class="lvIcon">${icon('levelup', 26)}</div><div><b>Seviye ${level}</b><span>${unl.length ? 'Yeni: ' + unl.map(esc).join(', ') : 'Mağazan büyüyor'}</span></div>`;
  el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 5500);
  refreshPanel(true);
}
export function confirmBox(title, html, okText, onOk, cancelText = 'Vazgeç') {
  const m = $('#modal');
  m.innerHTML = `<div class="card small"><h2>${esc(title)}</h2><p>${html}</p><div class="row end"><button class="btn ghost" id="mCancel">${cancelText}</button><button class="btn primary" id="mOk">${okText}</button></div></div>`;
  m.classList.add('show');
  $('#mCancel').onclick = () => { m.classList.remove('show'); sfx.click(); };
  $('#mOk').onclick = () => { m.classList.remove('show'); sfx.click(); onOk(); };
}

// ================================================================ HUD
let lastMoney = null;
export function updateHUD() {
  const S = G.S; if (!S) return;
  $('#hMoney').textContent = fmt(S.money);
  $('#hMoney').classList.toggle('neg', S.money < 0);
  if (lastMoney !== null && Math.abs(S.money - lastMoney) > 0.5) { $('#hMoneyPill').classList.remove('pulse'); void $('#hMoneyPill').offsetWidth; $('#hMoneyPill').classList.add('pulse'); }
  lastMoney = S.money;
  const need = xpForLevel(S.level);
  $('#hLevel').textContent = S.level;
  $('#hXp').style.setProperty('--p', clamp(S.xp / need, 0, 1));
  $('#hLevelPill').title = `Seviye ${S.level} · ${Math.floor(S.xp)} / ${need} XP`;
  const r = S.rating; let st = '';
  for (let i = 1; i <= 5; i++) st += `<i class="${r >= i - 0.25 ? 'on' : r >= i - 0.75 ? 'half' : ''}">${icon('star', 14)}</i>`;
  $('#hStars').innerHTML = st; $('#hRating').textContent = r.toFixed(1);
  $('#hCust').textContent = customers().length;
  const hh = Math.floor(S.time), mm = Math.floor((S.time - hh) * 60);
  const night = S.time < 6.5 || S.time > 19.5;
  $('#hClock').innerHTML = `${icon(night ? 'moon' : 'sun', 16)}<span>${S.day}. gün · ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}</span>`;
  const ob = $('#hOpen'); ob.classList.toggle('open', S.open);
  ob.innerHTML = `${icon('door', 16)}<span>${S.open ? 'AÇIK' : 'KAPALI'}</span>`;
  const sb = $('#hStorage'); if (sb) { const cap = storageCap(), used = storageUsed(); sb.style.setProperty('--p', cap ? clamp(used / cap, 0, 1) : 0); sb.title = `Depo ${used} / ${cap}`; }
}

// ================================================================ paneller
let panel = null, panelArg = null;
const PANELS = {
  stock: { title: 'Depo & Sipariş', icon: 'box', render: renderStock },
  restock: { title: 'Raflar', icon: 'shelf', render: renderRestock },
  prices: { title: 'Fiyatlar', icon: 'tag', render: renderPrices },
  staff: { title: 'Personel', icon: 'users', render: renderStaff },
  stats: { title: 'İstatistik', icon: 'chart', render: renderStats },
  shelf: { title: 'Raf', icon: 'shelf', render: renderShelf },
};
export function openPanel(name, arg = null) {
  if (G.mode === 'build') exitBuild(); if (G.mode === 'land') exitLand();
  if (panel === name && arg === panelArg) { closePanel(); return; }
  panel = name; panelArg = arg; $('#panel').classList.add('show'); sfx.click(); refreshPanel(true); markToolbar();
}
export function closePanel() { panel = null; panelArg = null; $('#panel').classList.remove('show'); markToolbar(); }
export const currentPanel = () => panel;
let lastRefresh = 0;
export function refreshPanel(force = false) {
  if (!panel) return;
  const now = performance.now();
  if (!force && now - lastRefresh < 250) return;
  if (!force && document.activeElement && document.activeElement.closest && document.activeElement.closest('#panel') && document.activeElement.tagName === 'INPUT') return;
  if (!force && $('#panel').matches(':hover') && panel === 'prices') return;
  lastRefresh = now;
  const P = PANELS[panel]; if (panel === 'shelf' && !objects.has(panelArg?.id)) { closePanel(); return; }
  $('#pTitle').innerHTML = icon(P.icon, 20) + `<span>${panel === 'shelf' ? esc(itemOf(panelArg).name) : P.title}</span>`;
  const body = $('#pBody'), foot = $('#pFoot'); const st = body.scrollTop;
  foot.innerHTML = ''; foot.style.display = 'none';
  P.render(body, foot, panelArg);
  body.scrollTop = st;
}
$('#pClose').onclick = () => closePanel();

// ---------------------------------------------------------------- depo & sipariş
const cart = {}; let instant = false; let stockTab = 'order';
function renderStock(body, foot) {
  const S = G.S; const cap = storageCap(), used = storageUsed(); const du = dockUnits();
  const vanTxt = { parked: 'Mağazada', toDock: 'Rampaya gidiyor', loading: 'Yükleniyor', toStore: 'Mağazaya dönüyor', unloading: 'Boşaltılıyor' }[van.state];
  const truckTxt = truck.state !== 'idle' ? 'Tır yolda' : S.orders.length ? `Sipariş hazırlanıyor (${Math.max(0, Math.ceil(Math.min(...S.orders.map(o => o.eta))))} sn)` : 'Bekleyen sipariş yok';
  const hasDriver = staffList().some(a => a.role === 'sofor');
  let h = `<div class="flow">
    <div class="fstep"><div class="fic">${icon('truck', 18)}</div><b>Toptancı</b><span>${truckTxt}</span></div>
    <div class="farrow">${icon('chevron', 14)}</div>
    <div class="fstep"><div class="fic">${icon('warehouse', 18)}</div><b>Rampa</b><span>${du} adet bekliyor</span></div>
    <div class="farrow">${icon('chevron', 14)}</div>
    <div class="fstep"><div class="fic">${icon('van', 18)}</div><b>Minibüs</b><span>${vanTxt}</span></div>
    <div class="farrow">${icon('chevron', 14)}</div>
    <div class="fstep"><div class="fic">${icon('box', 18)}</div><b>Depo</b><span>${used} / ${cap}</span></div>
  </div>
  <div class="meter"><i style="width:${cap ? Math.min(100, used / cap * 100) : 0}%"></i></div>
  <div class="row gap" style="margin:10px 0 4px">
    <button class="btn ${du && van.state === 'parked' ? 'primary' : 'ghost'}" id="vanGo" ${du && van.state === 'parked' ? '' : 'disabled'}>${icon('van', 16)} Rampadan getir</button>
    <span class="muted small">${vehicleDef().name}: ${vehicleDef().cap} adet/sefer · ${hasDriver ? 'Şoför bunu otomatik yapıyor.' : 'Şoför işe alırsan otomatik.'}${parking.garages.length ? '' : ' <b class="bad">Garaj kapısı yok.</b>'}</span>
  </div>
  <div class="vrow">${VEHICLES.map(v => { const own = (G.S.vehicle || 'minibus') === v.id; const lock = v.level > G.S.level; return `<button class="vcard ${own ? 'on' : ''}" data-veh="${v.id}" ${own || lock || G.S.money < v.price ? 'disabled' : ''}>${icon(v.id === 'kamyon' ? 'truck' : 'van', 18)}<b>${v.name}</b><span>${v.cap} adet</span><em>${own ? 'Sende' : lock ? 'Seviye ' + v.level : fmt(v.price)}</em></button>`; }).join('')}</div>
  <div class="tabs"><button class="${stockTab === 'order' ? 'on' : ''}" data-tab="order">Sipariş ver</button><button class="${stockTab === 'inv' ? 'on' : ''}" data-tab="inv">Stok durumu</button>${staffList().some(a => a.role === 'mudur') ? `<button class="${stockTab === 'mgr' ? 'on' : ''}" data-tab="mgr">Müdür ayarları</button>` : ''}</div>`;
  const un = PRODUCTS.filter(p => p.level <= S.level);
  if (stockTab === 'order') {
    un.forEach(p => {
      const n = cart[p.id] || 0;
      h += `<div class="prow"><img class="thumb" src="${thumbs[p.id]}"><div class="pmain"><b>${esc(p.name)}</b><span>${CATS[p.cat].name} · koli ${p.box} adet · ${fmt(p.cost * p.box * (instant ? 1 + INSTANT_MARKUP : 1))}</span></div>
        <div class="step"><button data-dec="${p.id}">${icon('minus', 14)}</button><span>${n}</span><button data-inc="${p.id}">${icon('plus', 14)}</button></div></div>`;
    });
    const locked = PRODUCTS.filter(p => p.level > S.level).slice(0, 3);
    locked.forEach(p => h += `<div class="prow locked"><img class="thumb" src="${thumbs[p.id]}"><div class="pmain"><b>${esc(p.name)}</b><span>Seviye ${p.level}'de açılır</span></div></div>`);
    const items = {}; for (const id in cart) if (cart[id]) items[id] = cart[id] * PRODUCT_BY_ID[id].box;
    const total = orderCost(items, instant); const units = Object.values(items).reduce((s, v) => s + v, 0);
    foot.style.display = 'flex';
    foot.innerHTML = `<label class="switch"><input type="checkbox" id="instant" ${instant ? 'checked' : ''}><i></i><span>Hızlı teslimat <em>+%25 · direkt depoya</em></span></label>
      <div class="row gap"><b>${fmt(total)}</b><button class="btn primary" id="doOrder" ${units ? '' : 'disabled'}>${icon('truck', 16)} Sipariş ver</button></div>`;
  } else if (stockTab === 'inv') {
    h += `<div class="thead"><span></span><span>Ürün</span><span>Depo</span><span>Rafta</span><span>Rampa</span><span>Yolda</span></div>`;
    un.forEach(p => {
      let onShelf = 0; shelves().forEach(o => { if (o.product === p.id) onShelf += o.stock; });
      h += `<div class="trow"><img class="thumb s" src="${thumbs[p.id]}"><span>${esc(p.name)}</span><span>${S.storage[p.id] || 0}</span><span>${onShelf}</span><span>${S.dock[p.id] || 0}</span><span>${onOrder(p.id)}</span></div>`;
    });
  } else {
    h += `<p class="muted small" style="margin:6px 4px 10px">Müdür, ürünün depo+rampa+yoldaki miktarı hedefin %60'ının altına düşünce hedefe tamamlayacak kadar sipariş verir. Hedef 0 ise o ürünü sipariş etmez.</p>
      <label class="switch" style="margin:0 4px 10px"><input type="checkbox" id="mgrInstant" ${S.mgr.instant ? 'checked' : ''}><i></i><span>Hızlı teslimat kullan <em>+%25</em></span></label>`;
    un.forEach(p => {
      const t = S.mgr.targets[p.id] || 0;
      h += `<div class="prow"><img class="thumb" src="${thumbs[p.id]}"><div class="pmain"><b>${esc(p.name)}</b><span>Hedef: ${t} adet (${t / p.box} koli)</span></div>
        <div class="step"><button data-tdec="${p.id}">${icon('minus', 14)}</button><span>${t / p.box}</span><button data-tinc="${p.id}">${icon('plus', 14)}</button></div></div>`;
    });
  }
  body.innerHTML = h;
  body.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { stockTab = b.dataset.tab; sfx.click(); refreshPanel(true); });
  body.querySelectorAll('[data-inc]').forEach(b => b.onclick = () => { cart[b.dataset.inc] = Math.min(50, (cart[b.dataset.inc] || 0) + 1); sfx.click(); refreshPanel(true); });
  body.querySelectorAll('[data-dec]').forEach(b => b.onclick = () => { cart[b.dataset.dec] = Math.max(0, (cart[b.dataset.dec] || 0) - 1); sfx.click(); refreshPanel(true); });
  body.querySelectorAll('[data-tinc]').forEach(b => b.onclick = () => { const p = PRODUCT_BY_ID[b.dataset.tinc]; S.mgr.targets[p.id] = Math.min(p.box * 40, (S.mgr.targets[p.id] || 0) + p.box); refreshPanel(true); });
  body.querySelectorAll('[data-tdec]').forEach(b => b.onclick = () => { const p = PRODUCT_BY_ID[b.dataset.tdec]; S.mgr.targets[p.id] = Math.max(0, (S.mgr.targets[p.id] || 0) - p.box); refreshPanel(true); });
  const vg = $('#vanGo'); if (vg) vg.onclick = () => startVanTrip();
  body.querySelectorAll('[data-veh]').forEach(b => b.onclick = () => { const v = VEHICLES.find(x => x.id === b.dataset.veh); confirmBox('Araç satın al', `${esc(v.name)} (${v.cap} adet/sefer) <b>${fmt(v.price)}</b>. Eski aracın yerine geçer.`, 'Satın al', () => { buyVehicle(v.id); refreshPanel(true); }); });
  const mi = $('#mgrInstant'); if (mi) mi.onchange = () => { S.mgr.instant = mi.checked; };
  const ins = $('#instant'); if (ins) ins.onchange = () => { instant = ins.checked; refreshPanel(true); };
  const doO = $('#doOrder'); if (doO) doO.onclick = () => {
    const items = {}; for (const id in cart) if (cart[id]) items[id] = cart[id] * PRODUCT_BY_ID[id].box;
    if (placeOrder(items, instant)) { for (const id in cart) delete cart[id]; refreshPanel(true); }
  };
}

// ---------------------------------------------------------------- raflar (yeniden stoklama menüsü)
function productOptions(o) {
  const it = itemOf(o);
  return PRODUCTS.filter(p => it.accepts.includes(p.cat) && p.level <= G.S.level);
}
export function fillShelf(o) {
  const it = itemOf(o); if (!o.product) { toast('Önce rafa bir ürün seç', 'bad'); return 0; }
  const have = G.S.storage[o.product] || 0; const n = Math.min(have, it.cap - o.stock);
  if (n <= 0) { if (!have) toast(`Depoda ${PRODUCT_BY_ID[o.product].name} yok`, 'bad'); return 0; }
  G.S.storage[o.product] -= n; o.stock += n; updateDisplay(o); refreshStorageVisuals(); return n;
}
function setShelfProduct(o, pid) {
  if (o.product === pid) return;
  if (o.product && o.stock) G.S.storage[o.product] = (G.S.storage[o.product] || 0) + o.stock;
  o.product = pid; o.stock = 0; updateDisplay(o); refreshStorageVisuals();
}
function renderRestock(body, foot) {
  const list = shelves();
  let h = `<p class="muted small" style="margin:2px 4px 10px">Her rafa bir ürün ata. "Doldur" depodaki ürünle rafı tamamlar. Reyon görevlisi bunu otomatik yapar.</p>`;
  if (!list.length) h += `<div class="empty">${icon('shelf', 28)}<span>Henüz rafın yok. İnşa menüsünden raf yerleştir.</span></div>`;
  list.forEach(o => {
    const it = itemOf(o); const pct = o.stock / it.cap;
    const opts = productOptions(o);
    h += `<div class="srow"><div class="sthumb">${o.product ? `<img src="${thumbs[o.product]}">` : `<img src="${itemThumbs[o.type]}">`}</div>
      <div class="pmain"><b>${esc(it.name)}</b>
        <select data-sel="${o.id}"><option value="">Ürün seç…</option>${opts.map(p => `<option value="${p.id}" ${o.product === p.id ? 'selected' : ''}>${esc(p.name)} (depo ${G.S.storage[p.id] || 0})</option>`).join('')}</select>
        <div class="meter s ${pct < 0.25 ? 'low' : ''}"><i style="width:${pct * 100}%"></i></div><span class="small muted">${o.stock} / ${it.cap}</span></div>
      <button class="btn small ${o.product && o.stock < it.cap && (G.S.storage[o.product] || 0) ? 'primary' : 'ghost'}" data-fill="${o.id}">Doldur</button></div>`;
  });
  body.innerHTML = h;
  if (list.length) { foot.style.display = 'flex'; foot.innerHTML = `<span class="muted small">${list.filter(o => o.product && o.stock < itemOf(o).cap * 0.25).length} raf azalmış</span><button class="btn primary" id="fillAll">${icon('refresh', 16)} Tümünü doldur</button>`; }
  body.querySelectorAll('[data-sel]').forEach(s => s.onchange = () => { const o = objects.get(+s.dataset.sel); setShelfProduct(o, s.value || null); sfx.click(); refreshPanel(true); });
  body.querySelectorAll('[data-fill]').forEach(b => b.onclick = () => { const n = fillShelf(objects.get(+b.dataset.fill)); if (n) sfx.stock(); refreshPanel(true); });
  const fa = $('#fillAll'); if (fa) fa.onclick = () => { let t = 0; shelves().forEach(o => { if (o.product) t += fillShelf(o); }); if (t) { sfx.stock(); toast(`${t} ürün raflara dizildi`, 'good'); } refreshPanel(true); };
}
function renderShelf(body, foot, o) {
  const it = itemOf(o); const pct = o.stock / it.cap;
  let h = `<div class="shelfHead"><img src="${itemThumbs[o.type]}"><div><b>${esc(it.name)}</b><span class="muted small">${it.accepts.map(c => CATS[c].name).join(', ')}</span>
    <div class="meter ${pct < 0.25 ? 'low' : ''}"><i style="width:${pct * 100}%"></i></div><span class="small">${o.product ? esc(PRODUCT_BY_ID[o.product].name) + ' · ' : ''}${o.stock} / ${it.cap}</span></div></div>
    <div class="sec">Ürün</div><div class="pgrid">`;
  productOptions(o).forEach(p => h += `<button class="pcard ${o.product === p.id ? 'on' : ''}" data-pick="${p.id}"><img src="${thumbs[p.id]}"><b>${esc(p.name)}</b><span>Depo ${G.S.storage[p.id] || 0}</span></button>`);
  h += `</div>`;
  body.innerHTML = h;
  foot.style.display = 'flex';
  foot.innerHTML = `<span class="muted small">Depoda: ${o.product ? (G.S.storage[o.product] || 0) : '-'}</span><button class="btn primary" id="fillOne" ${o.product ? '' : 'disabled'}>${icon('refresh', 16)} Doldur</button>`;
  body.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { setShelfProduct(o, b.dataset.pick); sfx.click(); refreshPanel(true); });
  $('#fillOne').onclick = () => { const n = fillShelf(o); if (n) sfx.stock(); refreshPanel(true); };
}

// ---------------------------------------------------------------- fiyatlar
function renderPrices(body) {
  let h = `<p class="muted small" style="margin:2px 4px 10px">Piyasa fiyatının çok üstüne çıkarsan müşteri ürünü almaz. Ucuz fiyat daha çok müşteri çeker.</p>`;
  PRODUCTS.filter(p => p.level <= G.S.level).forEach(p => {
    const pr = G.S.prices[p.id], ch = acceptChance(p.id);
    const cls = ch > 0.9 ? 'good' : ch > 0.5 ? 'warn' : 'bad';
    h += `<div class="prow wrap"><img class="thumb" src="${thumbs[p.id]}"><div class="pmain"><b>${esc(p.name)} <em class="${cls}" data-lbl="${p.id}">${fmt(pr, 2)}</em></b>
      <span data-info="${p.id}">Alış ${fmt(p.cost, 2)} · Piyasa ${fmt(p.base, 2)} · Kâr ${fmt(pr - p.cost, 2)} · Alım %${Math.round(ch * 100)}</span>
      <input type="range" min="0.5" max="2" step="0.05" value="${(pr / p.base).toFixed(2)}" data-price="${p.id}"></div></div>`;
  });
  body.innerHTML = h;
  body.querySelectorAll('[data-price]').forEach(inp => {
    inp.oninput = () => {
      const p = PRODUCT_BY_ID[inp.dataset.price]; G.S.prices[p.id] = Math.round(p.base * +inp.value * 4) / 4;
      const pr = G.S.prices[p.id], ch = acceptChance(p.id);
      const l = body.querySelector(`[data-lbl="${p.id}"]`); l.textContent = fmt(pr, 2); l.className = ch > 0.9 ? 'good' : ch > 0.5 ? 'warn' : 'bad';
      body.querySelector(`[data-info="${p.id}"]`).textContent = `Alış ${fmt(p.cost, 2)} · Piyasa ${fmt(p.base, 2)} · Kâr ${fmt(pr - p.cost, 2)} · Alım %${Math.round(ch * 100)}`;
    };
  });
}

// ---------------------------------------------------------------- personel
function renderStaff(body, foot) {
  const S = G.S; const list = staffList();
  let wage = 0; list.forEach(a => wage += STAFF_BY_ID[a.role].wage * (a.paused ? 0.5 : 1));
  let h = `<div class="sec">İşe al</div><div class="hgrid">`;
  STAFF.forEach(s => {
    const lock = s.level > S.level;
    const needOk = !s.needs || (s.needs === 'register' ? registers().some(r => itemOf(r).kind === 'register') : ofKind(s.needs).length > 0);
    const needTxt = { register: 'Kasa bankosu gerekir', dumpster: 'Çöp konteyneri gerekir', desk: 'Müdür masası gerekir', findesk: 'Finans masası gerekir' }[s.needs];
    const ic = { kasiyer: 'register', reyon: 'shelf', sofor: 'van', temizlik: 'broom', mudur: 'briefcase', guvenlik: 'shield', finans: 'coin' }[s.id];
    h += `<div class="hcard ${lock ? 'locked' : ''}"><div class="hic">${icon(ic, 22)}</div><b>${s.name}</b><span class="small muted">${s.desc}</span>
      ${needTxt ? `<span class="small ${needOk ? 'good' : 'bad'}">${needOk ? icon('check', 12) : icon('alert', 12)} ${needTxt}</span>` : ''}
      <span class="small">${fmt(s.hire)} işe alım · ${fmt(s.wage)}/dk</span>
      <button class="btn small ${lock ? 'ghost' : 'primary'}" data-hire="${s.id}" ${lock || S.money < s.hire ? 'disabled' : ''}>${lock ? 'Seviye ' + s.level : 'İşe al'}</button></div>`;
  });
  h += `</div><div class="sec">Çalışanlar (${list.length})</div>`;
  if (!list.length) h += `<div class="empty">${icon('users', 26)}<span>Henüz çalışanın yok.</span></div>`;
  list.forEach(a => {
    const need = 6 + a.level * 4;
    h += `<div class="prow"><div class="avatar">${esc(a.name.split(' ').map(s => s[0]).join(''))}</div><div class="pmain"><b>${esc(a.name)} <em class="muted">Sv. ${a.level}</em></b>
      <span>${STAFF_BY_ID[a.role].name} · ${a.paused ? 'Molada (yarım maaş)' : 'Çalışıyor'} · ${fmt(STAFF_BY_ID[a.role].wage * (a.paused ? 0.5 : 1))}/dk</span>
      <div class="meter s"><i style="width:${a.xp / need * 100}%"></i></div></div>
      <button class="iconbtn" title="${a.paused ? 'Devam ettir' : 'Molaya çıkar'}" data-pause="${a.sid}">${icon(a.paused ? 'play' : 'pause', 16)}</button>
      <button class="iconbtn danger" title="İşten çıkar" data-fire="${a.sid}">${icon('x', 16)}</button></div>`;
  });
  body.innerHTML = h;
  foot.style.display = 'flex'; foot.innerHTML = `<span>Toplam maaş <b>${fmt(wage)}/dk</b></span><span class="muted small">Mağaza kapalı ve boşken maaş ödenmez</span>`;
  body.querySelectorAll('[data-hire]').forEach(b => b.onclick = () => {
    const s = STAFF_BY_ID[b.dataset.hire]; if (G.S.money < s.hire) return;
    const a = hireStaff(s.id); sfx.place(); toast(`${icon('user', 16)} ${esc(a.name)} ${s.name.toLowerCase()} olarak işe başladı`, 'good');
    if (s.id === 'mudur') { shelves().forEach(o => { if (o.product && !G.S.mgr.targets[o.product]) G.S.mgr.targets[o.product] = PRODUCT_BY_ID[o.product].box * 3; }); }
    refreshPanel(true);
  });
  body.querySelectorAll('[data-pause]').forEach(b => b.onclick = () => { const a = list.find(x => x.sid === +b.dataset.pause); a.paused = !a.paused; sfx.click(); refreshPanel(true); });
  body.querySelectorAll('[data-fire]').forEach(b => b.onclick = () => { const a = list.find(x => x.sid === +b.dataset.fire); confirmBox('İşten çıkar', `${esc(a.name)} işten çıkarılsın mı?`, 'Çıkar', () => { fireStaff(a); refreshPanel(true); }); });
}

// ---------------------------------------------------------------- istatistik
function renderStats(body) {
  const S = G.S, t = S.today;
  const days = [...S.history.slice(-6), { day: S.day, ...t }];
  const max = Math.max(1, ...days.map(d => d.revenue));
  let h = `<div class="kpis">
    <div><span>Bugünkü ciro</span><b>${fmt(t.revenue)}</b></div><div><span>Brüt kâr</span><b>${fmt(t.profit)}</b></div>
    <div><span>Müşteri</span><b>${t.customers}</b></div><div><span>Puan</span><b>${S.rating.toFixed(1)}</b></div>
    <div><span>Stok alımı</span><b class="bad">${fmt(t.stock)}</b></div><div><span>Maaş</span><b class="bad">${fmt(t.wages)}</b></div>
    <div><span>İnşaat</span><b class="bad">${fmt(t.build)}</b></div><div><span>Çalınan</span><b class="bad">${fmt(t.stolen)}</b></div></div>
    <div class="sec">Son günlerin cirosu</div><div class="bars">`;
  days.forEach(d => h += `<div class="bar"><i style="height:${d.revenue / max * 100}%"></i><span>${d.day}</span></div>`);
  h += `</div><div class="sec">Mağaza</div><div class="kpis">
    <div><span>Çekicilik</span><b>${appeal()}</b></div><div><span>Raf sayısı</span><b>${shelves().length}</b></div>
    <div><span>Toplam satış</span><b>${S.stats.sold} adet</b></div><div><span>Yerdeki çöp</span><b>${(window.__litterCount && window.__litterCount()) || 0}</b></div>
    <div><span>Bağlı park yeri</span><b>${parking.connected} / ${PARKING_STANDARD}</b></div><div><span>Satış bonusu</span><b>%${Math.round(salesBonus() * 100)}</b></div></div>`;
  body.innerHTML = h;
}

// ================================================================ alt araç çubuğu
const TOOLBAR = [
  { id: 'build', icon: 'hammer', label: 'İnşa', key: 'B' }, { id: 'land', icon: 'map', label: 'Arazi', key: 'L' },
  { id: 'stock', icon: 'box', label: 'Depo', key: 'T' }, { id: 'restock', icon: 'shelf', label: 'Raflar', key: 'Y' },
  { id: 'prices', icon: 'tag', label: 'Fiyatlar', key: 'P' }, { id: 'staff', icon: 'users', label: 'Personel', key: 'H' },
  { id: 'stats', icon: 'chart', label: 'İstatistik', key: 'I' }, { id: 'decor', icon: 'palette', label: 'Dekor', key: 'K' },
];
export function toolbarAction(id) {
  if (id === 'decor') { toggleDecorOverlay(); sfx.click(); markToolbar(); renderBuildDock(); return; }
  if (id === 'build') { if (G.mode === 'build') exitBuild(); else { closePanel(); if (G.mode === 'land') exitLand(); enterBuild(); renderBuildDock(); } }
  else if (id === 'land') { if (G.mode === 'land') exitLand(); else { closePanel(); if (G.mode === 'build') exitBuild(); enterLand(); } }
  else openPanel(id);
  sfx.click(); markToolbar(); renderBuildDock();
}
export function markToolbar() {
  document.querySelectorAll('#toolbar .tb').forEach(b => b.classList.toggle('on', b.dataset.id === panel || b.dataset.id === G.mode || (b.dataset.id === 'decor' && G.decorOverlay)));
  $('#buildDock').classList.toggle('show', G.mode === 'build');
  $('#landHint').classList.toggle('show', G.mode === 'land');
}
function initToolbar() {
  $('#toolbar').innerHTML = TOOLBAR.map(t => `<button class="tb" data-id="${t.id}">${icon(t.icon, 22)}<span>${t.label}</span><kbd>${t.key}</kbd></button>`).join('')
    + `<div class="tsep"></div><button class="tb" data-id="walls" title="Duvarları alçalt (V)">${icon('layers', 22)}<span>Duvarlar</span><kbd>V</kbd></button>`
    + `<button class="tb" data-id="menu">${icon('settings', 22)}<span>Menü</span><kbd>Esc</kbd></button>`;
  document.querySelectorAll('#toolbar .tb').forEach(b => b.onclick = () => {
    if (b.dataset.id === 'menu') return showPause(); if (b.dataset.id === 'walls') return window.__toggleWalls();
    toolbarAction(b.dataset.id);
  });
}

// ================================================================ inşa paneli
let buildCat = 'yapi';
const BUILD_CATS = [{ id: 'yapi', name: 'Duvar & kapı', icon: 'wall' }, { id: 'zemin', name: 'Zemin & asfalt', icon: 'floor' }, { id: 'boya', name: 'Boya', icon: 'paint' }, ...ITEM_CATS];
export function renderBuildDock() {
  if (G.mode !== 'build') return;
  const S = G.S; const t = B.tool;
  let h = `<div class="bdTools">
    <button class="bt ${!t ? 'on' : ''}" data-tool="none" title="Seç">${icon('cursor', 18)}</button>
    <button class="bt ${t?.kind === 'move' ? 'on' : ''}" data-tool="move" title="Taşı (M)">${icon('move', 18)}</button>
    <button class="bt ${t?.kind === 'sell' ? 'on' : ''}" data-tool="sell" title="Sat / Kaldır (X)">${icon('trash', 18)}</button>
    <button class="bt" data-tool="rot" title="Döndür (R)">${icon('rotate', 18)}</button>
    <button class="bt ${G.decorOverlay ? 'on' : ''}" data-tool="decor" title="Dekorasyon haritası (K)">${icon('palette', 18)}</button></div>
    <div class="bdCats">${BUILD_CATS.map(c => `<button class="${buildCat === c.id ? 'on' : ''}" data-cat="${c.id}">${icon(c.icon, 16)}<span>${c.name}</span></button>`).join('')}</div><div class="bdItems">`;
  const card = (sel, img, name, price, lvl, extra = '') => {
    const lock = lvl > S.level;
    return `<button class="bcard ${sel ? 'on' : ''} ${lock ? 'locked' : ''}" ${lock ? 'disabled' : ''} ${extra}>${img}<b>${esc(name)}</b><span>${lock ? 'Seviye ' + lvl : price}</span></button>`;
  };
  if (buildCat === 'yapi') {
    WALLS.forEach(w => h += card(t?.kind === 'wall' && t.id === w.id, `<div class="swatch wall ${w.id}" style="--c:#${w.color.toString(16).padStart(6, '0')}">${icon('wall', 26)}</div>`, w.name, fmt(w.price) + '/m', w.level, `data-wall="${w.id}"`));
    OPENINGS.forEach(o => h += card(t?.kind === 'opening' && t.id === o.id, `<div class="swatch">${icon(o.kind === 'door' ? 'door' : 'window', 26)}</div>`, o.name, fmt(o.price), o.level, `data-open="${o.id}"`));
  } else if (buildCat === 'zemin') {
    FLOORS.forEach(f => h += card(t?.kind === 'floor' && t.id === f.id, `<div class="swatch floor f-${f.id}"></div>`, f.name, fmt(f.price) + '/m²', f.level, `data-floor="${f.id}" title="Dekor +${f.decor}${f.road ? ' · araçlar bu yolu kullanır' : ''}"`));
    h += card(t?.kind === 'floor' && t.id === 'none', `<div class="swatch">${icon('x', 26)}</div>`, 'Zemini kaldır', 'Ücretsiz', 1, `data-floor="none"`);
  } else if (buildCat === 'boya') {
    PAINTS.forEach(c => h += card(t?.kind === 'paint' && t.color === c, `<div class="swatch paint" style="background:#${c.toString(16).padStart(6, '0')}"></div>`, '#' + c.toString(16).padStart(6, '0').toUpperCase(), fmt(2) + '/m', 1, `data-paint="${c}"`));
  } else {
    ITEMS.filter(i => i.cat === buildCat).forEach(i => h += card(t?.kind === 'item' && t.id === i.id, `<img src="${itemThumbs[i.id]}">`, i.name, fmt(i.price), i.level, `data-item="${i.id}" title="${esc(i.desc)}"`));
  }
  h += `</div>`;
  const dock = $('#buildDock'); const sc = dock.querySelector('.bdItems')?.scrollLeft || 0;
  dock.innerHTML = h; dock.querySelector('.bdItems').scrollLeft = sc;
  dock.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { buildCat = b.dataset.cat; sfx.click(); renderBuildDock(); });
  dock.querySelectorAll('[data-tool]').forEach(b => b.onclick = () => {
    const v = b.dataset.tool; sfx.click();
    if (v === 'none') cancelTool(); else if (v === 'rot') rotateTool(); else if (v === 'decor') toggleDecorOverlay(); else setTool({ kind: v });
    renderBuildDock();
  });
  dock.querySelectorAll('[data-wall]').forEach(b => b.onclick = () => { setTool({ kind: 'wall', id: b.dataset.wall }); sfx.click(); renderBuildDock(); });
  dock.querySelectorAll('[data-open]').forEach(b => b.onclick = () => { setTool({ kind: 'opening', id: b.dataset.open }); sfx.click(); renderBuildDock(); });
  dock.querySelectorAll('[data-floor]').forEach(b => b.onclick = () => { setTool({ kind: 'floor', id: b.dataset.floor }); sfx.click(); renderBuildDock(); });
  dock.querySelectorAll('[data-paint]').forEach(b => b.onclick = () => { setTool({ kind: 'paint', color: +b.dataset.paint }); sfx.click(); renderBuildDock(); });
  dock.querySelectorAll('[data-item]').forEach(b => b.onclick = () => { setTool({ kind: 'item', id: b.dataset.item }); sfx.click(); renderBuildDock(); });
}
export function updateBuildBar() {
  const el = $('#buildBar'); if (!el) return;
  if (G.mode !== 'build') { el.classList.remove('show'); return; }
  const t = B.tool; let txt;
  if (!t) txt = 'Bir araç ya da eşya seç · Sağ tık sürükle: kamerayı döndür';
  else if (t.kind === 'item') txt = `<b>${esc(ITEM_BY_ID[t.id].name)}</b> · Sol tık: yerleştir · R: döndür · Sağ tık / Esc: bırak`;
  else if (t.kind === 'wall') txt = B.dragInfo ? `<b>${B.dragInfo}</b> · bırakınca inşa edilir` : 'Duvar çizmek için bir köşeye tıkla ve sürükle';
  else if (t.kind === 'floor') txt = B.dragInfo ? `<b>${B.dragInfo}</b>` : 'Zemin döşemek için tıkla ve alan seçmek için sürükle';
  else if (t.kind === 'opening') txt = 'Mevcut bir duvarın üzerine tıkla';
  else if (t.kind === 'paint') txt = 'Duvarlara tıkla ya da sürükle';
  else if (t.kind === 'move') txt = B.moving ? 'Yeni yere tıkla · R: döndür · Esc: iptal' : 'Taşımak istediğin eşyaya tıkla';
  else if (t.kind === 'sell') txt = 'Satmak istediğin eşya, duvar, kapı ya da pencereye tıkla (%50 iade)';
  el.innerHTML = txt; el.classList.add('show');
}

// ================================================================ menüler
export function showMainMenu(show = true) { $('#menu').classList.toggle('show', show); if (show) renderMainMenu(); }
function renderMainMenu() {
  const has = window.__hasSave && window.__hasSave();
  const upd = native?.info?.() || {};
  $('#menuBtns').innerHTML = `
    ${has ? `<button class="mbtn primary" id="mContinue">${icon('play', 20)}<span>Devam et</span></button>` : ''}
    <button class="mbtn ${has ? '' : 'primary'}" id="mNew">${icon('plus', 20)}<span>Yeni oyun</span></button>
    <button class="mbtn" id="mSettings">${icon('settings', 20)}<span>Ayarlar</span></button>
    <button class="mbtn" id="mHelp">${icon('info', 20)}<span>Nasıl oynanır</span></button>
    ${native ? `<button class="mbtn" id="mQuit">${icon('exit', 20)}<span>Çıkış</span></button>` : ''}`;
  $('#menuVer').innerHTML = `${icon('refresh', 13)} Sürüm ${GAME_VERSION}${upd.status ? ' · ' + esc(upd.status) : ''}`;
  const c = $('#mContinue'); if (c) c.onclick = () => { sfx.click(); window.__continueGame(); };
  $('#mNew').onclick = () => { sfx.click(); if (has) confirmBox('Yeni oyun', 'Kayıtlı oyunun silinecek. Emin misin?', 'Yeni oyun başlat', () => window.__newGame()); else window.__newGame(); };
  $('#mSettings').onclick = () => { sfx.click(); showSettings(); };
  $('#mHelp').onclick = () => { sfx.click(); showHelp(); };
  const q = $('#mQuit'); if (q) q.onclick = () => native.quit();
}
export function showPause() {
  if (!G.running) return;
  G.paused = true; sfx.click();
  const m = $('#modal');
  m.innerHTML = `<div class="card pause"><h2>Duraklatıldı</h2>
    <button class="mbtn primary" id="pResume">${icon('play', 20)}<span>Devam et</span></button>
    <button class="mbtn" id="pSave">${icon('save', 20)}<span>Kaydet</span></button>
    <button class="mbtn" id="pSettings">${icon('settings', 20)}<span>Ayarlar</span></button>
    <button class="mbtn" id="pHelp">${icon('info', 20)}<span>Nasıl oynanır</span></button>
    <button class="mbtn" id="pMenu">${icon('home', 20)}<span>Ana menüye dön</span></button>
    ${native ? `<button class="mbtn" id="pQuit">${icon('exit', 20)}<span>Kaydet ve çık</span></button>` : ''}</div>`;
  m.classList.add('show');
  $('#pResume').onclick = () => hidePause();
  $('#pSave').onclick = () => { window.__saveGame(); toast(`${icon('save', 16)} Oyun kaydedildi`, 'good'); hidePause(); };
  $('#pSettings').onclick = () => showSettings(true);
  $('#pHelp').onclick = () => showHelp(true);
  $('#pMenu').onclick = () => { window.__saveGame(); hidePause(); window.__toMenu(); };
  const q = $('#pQuit'); if (q) q.onclick = () => { window.__saveGame(); native.quit(); };
}
export function hidePause() { G.paused = false; $('#modal').classList.remove('show'); }
function showSettings(fromPause = false) {
  const s = G.settings; const m = $('#modal');
  m.innerHTML = `<div class="card"><h2>Ayarlar</h2>
    <div class="set"><span>Gölgeler</span><div class="seg" id="sShadow">${['Kapalı', 'Orta', 'Yüksek'].map((t, i) => `<button data-v="${i}" class="${s.shadows === i ? 'on' : ''}">${t}</button>`).join('')}</div></div>
    <div class="set"><span>Çözünürlük</span><div class="seg" id="sScale">${[[0.6, '%60'], [0.8, '%80'], [1, '%100']].map(([v, t]) => `<button data-v="${v}" class="${s.scale === v ? 'on' : ''}">${t}</button>`).join('')}</div></div>
    <div class="set"><span>Ses</span><input type="range" min="0" max="1" step="0.05" value="${s.volume}" id="sVol"></div>
    <div class="set"><span>Kamera hızı</span><input type="range" min="0.4" max="2" step="0.1" value="${s.camSpeed}" id="sCam"></div>
    <div class="set"><span>Kenardan kaydırma</span><label class="switch"><input type="checkbox" id="sEdge" ${s.edgeScroll ? 'checked' : ''}><i></i></label></div>
    <div class="row end"><button class="btn primary" id="sDone">Tamam</button></div></div>`;
  m.classList.add('show');
  m.querySelectorAll('#sShadow button').forEach(b => b.onclick = () => { s.shadows = +b.dataset.v; window.__applySettings(); showSettings(fromPause); });
  m.querySelectorAll('#sScale button').forEach(b => b.onclick = () => { s.scale = +b.dataset.v; window.__applySettings(); showSettings(fromPause); });
  $('#sVol').oninput = e => { s.volume = +e.target.value; }; $('#sVol').onchange = () => { window.__applySettings(); sfx.click(); };
  $('#sCam').oninput = e => { s.camSpeed = +e.target.value; window.__applySettings(); };
  $('#sEdge').onchange = e => { s.edgeScroll = e.target.checked; window.__applySettings(); };
  $('#sDone').onclick = () => { if (fromPause) showPause(); else m.classList.remove('show'); };
}
function showHelp(fromPause = false) {
  const m = $('#modal');
  const step = (ic, t, d) => `<div class="hstep"><div class="hic">${icon(ic, 20)}</div><div><b>${t}</b><span>${d}</span></div></div>`;
  m.innerHTML = `<div class="card wide"><h2>Nasıl oynanır</h2><div class="hsteps">
    ${step('door', 'Mağazayı aç', 'Üstteki AÇIK/KAPALI düğmesiyle müşteri kabul etmeye başla.')}
    ${step('box', 'Sipariş ver', 'Depo menüsünden koli sipariş et. Tır kolileri toptancı rampasına bırakır. Hızlı teslimat %25 pahalıdır ama direkt depoya gelir.')}
    ${step('van', 'Depoya taşı', '"Rampadan getir" ile minibüs kolileri depoya taşır. Şoför bunu otomatik yapar.')}
    ${step('shelf', 'Rafları doldur', 'Bir rafa tıkla, ürün seç ve doldur. Reyon görevlisi depodan otomatik doldurur.')}
    ${step('register', 'Ödeme al', 'Kasiyer yoksa kasaya tıklayarak ödemeyi sen alırsın.')}
    ${step('hammer', 'İnşa et', 'Duvar çiz, kapı ve pencere tak, zemin döşe, raf ve dekor yerleştir.')}
    ${step('map', 'Büyü', 'Arazi menüsünden arsana bitişik toprakları satın al.')}
    </div><div class="keys">
      <kbd>W A S D</kbd><span>Kamerayı kaydır</span><kbd>Q / E</kbd><span>Kamerayı döndür</span>
      <kbd>Sağ tık</kbd><span>Sürükleyerek döndür</span><kbd>Orta tık</kbd><span>Sürükleyerek kaydır</span><kbd>Tekerlek</kbd><span>Yakınlaş</span>
      <kbd>R</kbd><span>İnşada döndür</span><kbd>V</kbd><span>Duvarları alçalt</span></div>
    <div class="row end"><button class="btn primary" id="hDone">Tamam</button></div></div>`;
  m.classList.add('show');
  $('#hDone').onclick = () => { if (fromPause) showPause(); else m.classList.remove('show'); };
}

// ================================================================ başlat
export function setView(v) {
  G.view = clamp(v, 0, LEVELS); applyView(); sfx.click(); updateFloorCtl();
  if (G.mode === 'build') { showGrid(true); }
  if (G.decorOverlay) renderDecorOverlay();
  window.__onViewChange && window.__onViewChange();
}
export function updateFloorCtl() {
  const v = G.view; const lbl = v >= LEVELS ? 'Çatı' : v === 0 ? 'Zemin kat' : v + '. kat';
  $('#fLabel').innerHTML = `${icon(v >= LEVELS ? 'roof' : 'layers', 16)}<span>${lbl}</span>`;
  $('#fUp').disabled = v >= (G.mode === 'build' ? LEVELS - 1 : LEVELS); $('#fDown').disabled = v <= 0;
}
function ratingPopover() {
  const rc = G.S.rc; let h = `<b class="rpTitle">Mağaza puanı ${G.S.rating.toFixed(1)}</b>`;
  RATING_CATS.forEach(c => { const v = rc[c.id] ?? 3.5; const cls = v >= 4 ? 'good' : v >= 2.8 ? 'warn' : 'bad'; h += `<div class="rpRow"><span>${c.name}</span><div class="rpBar ${cls}"><i style="width:${(v / 5) * 100}%"></i></div><em>${v.toFixed(1)}</em></div><div class="rpTip">${c.tip}</div>`; });
  h += `<div class="rpFoot">Bağlı park yeri: <b>${parking.connected}</b> / ${PARKING_STANDARD} · Müşteri etkisi %${Math.round(parkingFactor() * 100)}</div>`;
  return h;
}
export function initUI() {
  initToolbar();
  $('#fUp').innerHTML = icon('up', 18); $('#fDown').innerHTML = icon('down', 18);
  $('#fUp').onclick = () => setView(G.view + 1); $('#fDown').onclick = () => setView(G.view - 1);
  const rp = $('#ratingPop'), rb = $('#hRatingPill');
  rb.onmouseenter = () => { rp.innerHTML = ratingPopover(); rp.classList.add('show'); };
  rb.onmouseleave = () => rp.classList.remove('show');
  updateFloorCtl();
  $('#hOpen').onclick = () => { G.S.open = !G.S.open; sfx.open(); toast(G.S.open ? `${icon('door', 16)} Mağaza açıldı` : `${icon('door', 16)} Mağaza kapandı. İçerideki müşteriler alışverişini bitirecek.`, G.S.open ? 'good' : ''); updateHUD(); };
  $('#hMoneyPill').onclick = () => openPanel('stats');
  $('#hStorage').onclick = () => openPanel('stock');
}
