import { G, clamp } from './core.js';
import { W, H, CHUNK, PLOT_X0, PLOT_Z0, CHUNK_COLS, CHUNK_ROWS, SIDEWALK_Z0, SIDEWALK_Z1, ROAD_Z0, OPENINGS } from './data.js';
const DOOR_IDS = new Set(OPENINGS.filter(o => o.kind === 'door').map(o => o.id));

export const idx = (x, z) => z * W + x;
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

// ---------------------------------------------------------------- doluluk (eşyalar)
export const occ = new Int32Array(W * H);

// ---------------------------------------------------------------- duvarlar (kenar tabanlı)
// 'h,x,z': (x,z)->(x+1,z) çizgisi; (x,z-1) ile (x,z) hücrelerini ayırır
// 'v,x,z': (x,z)->(x,z+1) çizgisi; (x-1,z) ile (x,z) hücrelerini ayırır
export const walls = new Map(); // key -> {type, color, open: null|{id, part}}
export function edgeBetween(x1, z1, x2, z2) {
  if (x2 === x1 + 1) return `v,${x2},${z1}`;
  if (x2 === x1 - 1) return `v,${x1},${z1}`;
  if (z2 === z1 + 1) return `h,${x1},${z2}`;
  if (z2 === z1 - 1) return `h,${x1},${z1}`;
  return null;
}
export function edgeBlocked(x1, z1, x2, z2) {
  const w = walls.get(edgeBetween(x1, z1, x2, z2));
  return !!w && !(w.open && DOOR_IDS.has(w.open.id));
}
export function edgeCells(key) {
  const [t, xs, zs] = key.split(','); const x = +xs, z = +zs;
  return t === 'h' ? [[x, z - 1], [x, z]] : [[x - 1, z], [x, z]];
}
export function edgeOwned(key) { return edgeCells(key).some(([x, z]) => inBounds(x, z) && isOwned(x, z)); }

// ---------------------------------------------------------------- zemin
export const floors = new Map(); // 'x,z' -> type

// ---------------------------------------------------------------- yürünebilirlik
export function agentWalk(x, z) {
  if (!inBounds(x, z) || z >= ROAD_Z0) return false;
  if (occ[idx(x, z)]) return false;
  return isSidewalk(x, z) || isOwned(x, z);
}
function canStep(x, z, nx, nz, walk) {
  if (!walk(nx, nz)) return false;
  const dx = nx - x, dz = nz - z;
  if (dx && dz) {
    if (!walk(x + dx, z) || !walk(x, z + dz)) return false;
    if (edgeBlocked(x, z, x + dx, z) || edgeBlocked(x + dx, z, nx, nz) || edgeBlocked(x, z, x, z + dz) || edgeBlocked(x, z + dz, nx, nz)) return false;
    return true;
  }
  return !edgeBlocked(x, z, nx, nz);
}

// ---------------------------------------------------------------- A*
const DIRS8 = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]];
const gS = new Float32Array(W * H), came = new Int32Array(W * H), closed = new Uint8Array(W * H);
export function findPath(sx, sz, tx, tz, walk = agentWalk) {
  sx = clamp(sx, 0, W - 1); sz = clamp(sz, 0, H - 1);
  if (sx === tx && sz === tz) return [];
  if (!inBounds(tx, tz) || !walk(tx, tz)) return null;
  gS.fill(Infinity); came.fill(-1); closed.fill(0);
  const heap = [];
  const push = (f, i) => { heap.push([f, i]); let k = heap.length - 1; while (k > 0) { const p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; [heap[p], heap[k]] = [heap[k], heap[p]]; k = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let k = 0; for (;;) { const l = 2 * k + 1, r = l + 1; let m = k; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === k) break; [heap[m], heap[k]] = [heap[k], heap[m]]; k = m; } } return top; };
  const hh = (x, z) => { const dx = Math.abs(x - tx), dz = Math.abs(z - tz); return dx + dz - 0.586 * Math.min(dx, dz); };
  const s = idx(sx, sz), t = idx(tx, tz);
  gS[s] = 0; push(hh(sx, sz), s);
  let found = false, iter = 0;
  while (heap.length && iter++ < 6000) {
    const [, cur] = pop();
    if (closed[cur]) continue; closed[cur] = 1;
    if (cur === t) { found = true; break; }
    const cx = cur % W, cz = (cur / W) | 0;
    for (const [dx, dz, c] of DIRS8) {
      const nx = cx + dx, nz = cz + dz;
      if (!inBounds(nx, nz)) continue;
      const ni = idx(nx, nz); if (closed[ni]) continue;
      if (!canStep(cx, cz, nx, nz, walk)) continue;
      const ng = gS[cur] + c;
      if (ng < gS[ni]) { gS[ni] = ng; came[ni] = cur; push(ng + hh(nx, nz), ni); }
    }
  }
  if (!found) return null;
  const path = []; let k = t;
  while (k !== s) { path.push([k % W, (k / W) | 0]); k = came[k]; }
  return path.reverse();
}

// ---------------------------------------------------------------- eşya ayak izi
export const FRONT = [[0, 1], [1, 0], [0, -1], [-1, 0]];
export function footprint(item, x, z, rot) {
  const fw = rot % 2 ? item.d : item.w, fd = rot % 2 ? item.w : item.d;
  const cells = [];
  for (let i = 0; i < fw; i++) for (let j = 0; j < fd; j++) cells.push([x + i, z + j]);
  return { cells, fw, fd };
}
export function canPlace(item, x, z, rot) {
  const { cells } = footprint(item, x, z, rot);
  const set = new Set(cells.map(c => c.join(',')));
  for (const [cx, cz] of cells) {
    if (!inBounds(cx, cz) || !isOwned(cx, cz) || occ[idx(cx, cz)]) return false;
    // ayak izinin içinden duvar geçmesin
    if (set.has((cx + 1) + ',' + cz) && walls.has(edgeBetween(cx, cz, cx + 1, cz))) return false;
    if (set.has(cx + ',' + (cz + 1)) && walls.has(edgeBetween(cx, cz, cx, cz + 1))) return false;
  }
  return true;
}
export function accessCells(o) {
  const [fx, fz] = FRONT[o.rot]; const set = new Set(o.cells.map(c => c.join(',')));
  return o.cells.map(([x, z]) => [x + fx, z + fz, x, z]).filter(c => !set.has(c[0] + ',' + c[1]) && !edgeBlocked(c[2], c[3], c[0], c[1])).map(c => [c[0], c[1]]);
}
export function backCells(o) {
  const [fx, fz] = FRONT[o.rot]; const set = new Set(o.cells.map(c => c.join(',')));
  return o.cells.map(([x, z]) => [x - fx, z - fz, x, z]).filter(c => !set.has(c[0] + ',' + c[1]) && !edgeBlocked(c[2], c[3], c[0], c[1])).map(c => [c[0], c[1]]);
}
export function aroundCells(o) {
  const set = new Set(o.cells.map(c => c.join(','))); const out = [];
  for (const [x, z] of o.cells) for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = (x + dx) + ',' + (z + dz); if (!set.has(k) && !edgeBlocked(x, z, x + dx, z + dz)) out.push([x + dx, z + dz]); }
  return out;
}
