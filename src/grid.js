import { G, clamp } from './core.js';
import { W, H, CHUNK, PLOT_X0, PLOT_Z0, CHUNK_COLS, CHUNK_ROWS, SIDEWALK_Z0, SIDEWALK_Z1, ROAD_Z0, OPENING_BY_ID, LEVELS, PLOT_FRONT_Z } from './data.js';

export const WH = W * H;
export const idx = (x, z) => z * W + x;
export const nid = (x, z, l) => l * WH + z * W + x;
export const inBounds = (x, z) => x >= 0 && z >= 0 && x < W && z < H;

// ---------------------------------------------------------------- arazi
export function chunkOf(x, z) {
  const cx = Math.floor((x - PLOT_X0) / CHUNK), cz = Math.floor((z - PLOT_Z0) / CHUNK);
  if (cx < 0 || cz < 0 || cx >= CHUNK_COLS || cz >= CHUNK_ROWS) return null;
  return cx + ',' + cz;
}
export function isOwned(x, z) { const c = chunkOf(x, z); return !!c && G.S.chunks.includes(c); }
export function chunkBuyable(key) {
  if (G.S.chunks.includes(key)) return false;
  const [cx, cz] = key.split(',').map(Number);
  return [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dz]) => G.S.chunks.includes((cx + dx) + ',' + (cz + dz)));
}
export const isSidewalk = (x, z) => z >= SIDEWALK_Z0 && z <= SIDEWALK_Z1;

// ---------------------------------------------------------------- doluluk (kat başına)
export const occ = Array.from({ length: LEVELS }, () => new Int32Array(WH));   // engel olan eşyalar
export const pocc = Array.from({ length: LEVELS }, () => new Int32Array(WH));  // yürünebilir eşyalar
export const holes = Array.from({ length: LEVELS }, () => new Set());         // merdiven/asansör boşlukları

// ---------------------------------------------------------------- duvarlar (kenar tabanlı, kat başına)
// 'h,x,z,l': (x,z)->(x+1,z) çizgisi; (x,z-1) ile (x,z) hücrelerini ayırır
// 'v,x,z,l': (x,z)->(x,z+1) çizgisi; (x-1,z) ile (x,z) hücrelerini ayırır
export const walls = new Map();
export function edgeBetween(x1, z1, x2, z2, l = 0) {
  if (x2 === x1 + 1) return `v,${x2},${z1},${l}`;
  if (x2 === x1 - 1) return `v,${x1},${z1},${l}`;
  if (z2 === z1 + 1) return `h,${x1},${z2},${l}`;
  if (z2 === z1 - 1) return `h,${x1},${z1},${l}`;
  return null;
}
export function parseEdge(key) { const [t, x, z, l] = key.split(','); return { t, x: +x, z: +z, l: +(l || 0) }; }
// who: 'c' müşteri, 's' personel, 'v' araç
export function edgeBlocked(x1, z1, x2, z2, l = 0, who = 'c') {
  const w = walls.get(edgeBetween(x1, z1, x2, z2, l));
  if (!w) return false;
  if (!w.open) return true;
  const op = OPENING_BY_ID[w.open.id];
  return !(op && op.kind === 'door' && op.who.includes(who));
}
export function edgeCells(key) {
  const { t, x, z } = parseEdge(key);
  return t === 'h' ? [[x, z - 1], [x, z]] : [[x - 1, z], [x, z]];
}
export function edgeOwned(key) {
  const { l } = parseEdge(key);
  return edgeCells(key).some(([x, z]) => inBounds(x, z) && isOwned(x, z) && (l === 0 || floors.has(`${x},${z},${l}`)));
}

// ---------------------------------------------------------------- zemin (kat başına)
export const floors = new Map(); // 'x,z,l' -> type
export const floorAt = (x, z, l = 0) => floors.get(`${x},${z},${l}`);

// ---------------------------------------------------------------- yürünebilirlik
export function walkable(x, z, l = 0) {
  if (!inBounds(x, z)) return false;
  const i = idx(x, z);
  if (occ[l][i]) return false;
  if (l === 0) { if (z >= ROAD_Z0) return false; return isSidewalk(x, z) || isOwned(x, z); }
  return isOwned(x, z) && floors.has(`${x},${z},${l}`) && !holes[l].has(i);
}
export const agentWalk = (x, z) => walkable(x, z, 0);
function canStep(x, z, nx, nz, l, who) {
  if (!walkable(nx, nz, l)) return false;
  const dx = nx - x, dz = nz - z;
  if (dx && dz) {
    if (!walkable(x + dx, z, l) || !walkable(x, z + dz, l)) return false;
    if (edgeBlocked(x, z, x + dx, z, l, who) || edgeBlocked(x + dx, z, nx, nz, l, who) || edgeBlocked(x, z, x, z + dz, l, who) || edgeBlocked(x, z + dz, nx, nz, l, who)) return false;
    return true;
  }
  return !edgeBlocked(x, z, nx, nz, l, who);
}

// ---------------------------------------------------------------- kat bağlantıları
export const links = new Map(); // node -> [{to, cost}]
export function setLinks(list) {
  links.clear();
  for (const k of list) {
    if (!links.has(k.a)) links.set(k.a, []); if (!links.has(k.b)) links.set(k.b, []);
    links.get(k.a).push({ to: k.b, cost: k.cost }); links.get(k.b).push({ to: k.a, cost: k.cost });
  }
}

// ---------------------------------------------------------------- A* (3 boyutlu)
const N = WH * LEVELS;
const DIRS8 = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]];
const gS = new Float32Array(N), came = new Int32Array(N), closed = new Uint8Array(N);
export function findPath(sx, sz, sl, tx, tz, tl, who = 'c') {
  sx = clamp(sx, 0, W - 1); sz = clamp(sz, 0, H - 1);
  if (sx === tx && sz === tz && sl === tl) return [];
  if (!inBounds(tx, tz) || !walkable(tx, tz, tl)) return null;
  gS.fill(Infinity); came.fill(-1); closed.fill(0);
  const heap = [];
  const push = (f, i) => { heap.push([f, i]); let k = heap.length - 1; while (k > 0) { const p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; [heap[p], heap[k]] = [heap[k], heap[p]]; k = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let k = 0; for (;;) { const a = 2 * k + 1, b = a + 1; let m = k; if (a < heap.length && heap[a][0] < heap[m][0]) m = a; if (b < heap.length && heap[b][0] < heap[m][0]) m = b; if (m === k) break; [heap[m], heap[k]] = [heap[k], heap[m]]; k = m; } } return top; };
  const hh = (x, z, l) => { const dx = Math.abs(x - tx), dz = Math.abs(z - tz); return dx + dz - 0.586 * Math.min(dx, dz) + Math.abs(l - tl) * 3; };
  const s = nid(sx, sz, sl), t = nid(tx, tz, tl);
  gS[s] = 0; push(hh(sx, sz, sl), s);
  let found = false, iter = 0;
  while (heap.length && iter++ < 16000) {
    const [, cur] = pop();
    if (closed[cur]) continue; closed[cur] = 1;
    if (cur === t) { found = true; break; }
    const cl = (cur / WH) | 0, rem = cur - cl * WH, cx = rem % W, cz = (rem / W) | 0;
    for (const [dx, dz, c] of DIRS8) {
      const nx = cx + dx, nz = cz + dz;
      if (!inBounds(nx, nz)) continue;
      const ni = nid(nx, nz, cl); if (closed[ni]) continue;
      if (!canStep(cx, cz, nx, nz, cl, who)) continue;
      const ng = gS[cur] + c;
      if (ng < gS[ni]) { gS[ni] = ng; came[ni] = cur; push(ng + hh(nx, nz, cl), ni); }
    }
    const lk = links.get(cur);
    if (lk) for (const { to, cost } of lk) {
      if (closed[to]) continue;
      const tl2 = (to / WH) | 0, r2 = to - tl2 * WH; const x2 = r2 % W, z2 = (r2 / W) | 0;
      if (!walkable(x2, z2, tl2)) continue;
      const ng = gS[cur] + cost;
      if (ng < gS[to]) { gS[to] = ng; came[to] = cur; push(ng + hh(x2, z2, tl2), to); }
    }
  }
  if (!found) return null;
  const path = []; let k = t;
  while (k !== s) { const l = (k / WH) | 0, r = k - l * WH; path.push([r % W, (r / W) | 0, l]); k = came[k]; }
  return path.reverse();
}

// ---------------------------------------------------------------- araç yolu (asfalt)
export const isAsphalt = (x, z) => inBounds(x, z) && floors.get(`${x},${z},0`) === 'asfalt' && !occ[0][idx(x, z)];
export function driveEntrances() {
  const out = [];
  for (let x = 0; x < W; x++) if (isAsphalt(x, PLOT_FRONT_Z) && isOwned(x, PLOT_FRONT_Z)) out.push([x, PLOT_FRONT_Z]);
  return out;
}
export function carPath(from, to) {
  const key = (x, z) => z * W + x; const prev = new Map(); const q = [from]; prev.set(key(...from), null);
  while (q.length) {
    const [x, z] = q.shift();
    if (x === to[0] && z === to[1]) { const p = []; let k = key(x, z); while (k !== null) { p.push([k % W, (k / W) | 0]); k = prev.get(k); } return p.reverse(); }
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, nz = z + dz; const k = key(nx, nz);
      if (prev.has(k) || !isAsphalt(nx, nz) || edgeBlocked(x, z, nx, nz, 0, 'v')) continue;
      prev.set(k, key(x, z)); q.push([nx, nz]);
    }
  }
  return null;
}
export function asphaltReach() {
  const seen = new Set(); const q = driveEntrances();
  q.forEach(([x, z]) => seen.add(z * W + x));
  while (q.length) {
    const [x, z] = q.shift();
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, nz = z + dz; const k = nz * W + nx;
      if (seen.has(k) || !isAsphalt(nx, nz) || edgeBlocked(x, z, nx, nz, 0, 'v')) continue;
      seen.add(k); q.push([nx, nz]);
    }
  }
  return seen;
}

// ---------------------------------------------------------------- eşya ayak izi
export const FRONT = [[0, 1], [1, 0], [0, -1], [-1, 0]];
export function footprint(item, x, z, rot) {
  const fw = rot % 2 ? item.d : item.w, fd = rot % 2 ? item.w : item.d;
  const cells = [];
  for (let i = 0; i < fw; i++) for (let j = 0; j < fd; j++) cells.push([x + i, z + j]);
  return { cells, fw, fd };
}
// yerleştirme sorununu döndürür (null = uygun)
export function placeProblem(item, x, z, rot, l = 0) {
  const { cells } = footprint(item, x, z, rot);
  const set = new Set(cells.map(c => c.join(',')));
  const layer = item.walk ? pocc : occ;
  if (item.kind === 'parking' && l > 0) return 'Park yeri zemin katta olur';
  if (item.outdoor && l > 0) return 'Bu eşya dışarıda kullanılır';
  for (const [cx, cz] of cells) {
    if (!inBounds(cx, cz) || !isOwned(cx, cz)) return 'Arsanın dışında';
    const i = idx(cx, cz);
    if (l > 0 && (!floors.has(`${cx},${cz},${l}`) || holes[l].has(i))) return 'Bu katta zemin yok';
    if (layer[l][i]) return 'Burası dolu';
    if (item.asphalt && floors.get(`${cx},${cz},0`) !== 'asfalt') return 'Park yeri asfalt üzerine yapılır';
    if (set.has((cx + 1) + ',' + cz) && walls.has(edgeBetween(cx, cz, cx + 1, cz, l))) return 'Duvar engelliyor';
    if (set.has(cx + ',' + (cz + 1)) && walls.has(edgeBetween(cx, cz, cx, cz + 1, l))) return 'Duvar engelliyor';
  }
  if (item.wall) {
    const [fx, fz] = FRONT[rot];
    const ok = cells.every(([cx, cz]) => set.has((cx - fx) + ',' + (cz - fz)) || walls.has(edgeBetween(cx, cz, cx - fx, cz - fz, l)));
    if (!ok) return 'Arkası bir duvara dayanmalı';
  }
  if (item.kind === 'stairs') {
    if (l + 1 >= LEVELS) return 'En üst kattasın';
    for (const [cx, cz] of cells) if (occ[l + 1][idx(cx, cz)]) return 'Üst katta eşya var';
  }
  if (item.kind === 'elevator') for (let k = l + 1; k < LEVELS; k++) for (const [cx, cz] of cells) if (occ[k][idx(cx, cz)]) return 'Üst katta eşya var';
  return null;
}
export const canPlace = (item, x, z, rot, l = 0) => !placeProblem(item, x, z, rot, l);
export function accessCells(o) {
  const [fx, fz] = FRONT[o.rot]; const set = new Set(o.cells.map(c => c.join(',')));
  return o.cells.map(([x, z]) => [x + fx, z + fz, x, z]).filter(c => !set.has(c[0] + ',' + c[1]) && !edgeBlocked(c[2], c[3], c[0], c[1], o.level || 0, 's')).map(c => [c[0], c[1]]);
}
export function backCells(o) {
  const [fx, fz] = FRONT[o.rot]; const set = new Set(o.cells.map(c => c.join(',')));
  return o.cells.map(([x, z]) => [x - fx, z - fz, x, z]).filter(c => !set.has(c[0] + ',' + c[1]) && !edgeBlocked(c[2], c[3], c[0], c[1], o.level || 0, 's')).map(c => [c[0], c[1]]);
}
export function aroundCells(o) {
  const set = new Set(o.cells.map(c => c.join(','))); const out = [];
  for (const [x, z] of o.cells) for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = (x + dx) + ',' + (z + dz); if (!set.has(k) && !edgeBlocked(x, z, x + dx, z + dz, o.level || 0, 's')) out.push([x + dx, z + dz]); }
  return out;
}
