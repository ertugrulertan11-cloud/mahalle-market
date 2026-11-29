import * as THREE from 'three';

// ---------------------------------------------------------------- yardımcılar
export const $ = s => document.querySelector(s);
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const rand = (a, b) => a + Math.random() * (b - a);
export const randi = (a, b) => Math.floor(rand(a, b + 1));
export const pick = arr => arr[Math.floor(Math.random() * arr.length)];
export const lerp = (a, b, t) => a + (b - a) * t;
export function lerpAngle(a, b, t) { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * t; }
export function fmt(n, dec) {
  const neg = n < 0; n = Math.abs(n);
  const d = dec ?? (n < 100 && n % 1 ? 2 : 0);
  return (neg ? '-' : '') + '₺' + n.toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
}
export function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

// ---------------------------------------------------------------- paylaşılan durum
// G.S = kaydedilen oyun durumu, diğerleri çalışma zamanı
export const G = {
  S: null,
  running: false,      // oyun dünyası aktif mi (menüde false)
  paused: false,       // duraklatma menüsü
  settings: { shadows: 2, scale: 1, volume: 0.6, edgeScroll: false, camSpeed: 1 },
  mode: 'play',        // play | build | land
};

// ---------------------------------------------------------------- renderer
export const canvas = document.getElementById('game');
export const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.9;
renderer.outputColorSpace = THREE.SRGBColorSpace;

export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(42, 1, 0.3, 900);

export function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2) * G.settings.scale);
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);

// ---------------------------------------------------------------- materyaller
const matCache = new Map();
export function mat(color, o = {}) {
  const key = color + '|' + JSON.stringify(o);
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0, ...o }));
  return matCache.get(key);
}
export function mesh(geo, m, x = 0, y = 0, z = 0, cast = true, recv = true) {
  const me = new THREE.Mesh(geo, m); me.position.set(x, y, z); me.castShadow = cast; me.receiveShadow = recv; return me;
}
const geoCache = new Map();
export function boxGeo(w, h, d) { const k = `b${w},${h},${d}`; if (!geoCache.has(k)) geoCache.set(k, new THREE.BoxGeometry(w, h, d)); return geoCache.get(k); }
export function cylGeo(rt, rb, h, s = 16) { const k = `c${rt},${rb},${h},${s}`; if (!geoCache.has(k)) geoCache.set(k, new THREE.CylinderGeometry(rt, rb, h, s)); return geoCache.get(k); }
export function box(w, h, d, m, x = 0, y = 0, z = 0, cast = true) { return mesh(boxGeo(w, h, d), m, x, y, z, cast); }
export function cyl(rt, rb, h, s, m, x = 0, y = 0, z = 0) { return mesh(cylGeo(rt, rb, h, s), m, x, y, z); }

// ---------------------------------------------------------------- prosedürel dokular
export function canvasTex(w, h, draw, repeat = null) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}
function noise(g, w, h, amt, alpha = 0.08) {
  for (let i = 0; i < amt; i++) {
    const v = Math.random() < 0.5 ? 0 : 255;
    g.fillStyle = `rgba(${v},${v},${v},${Math.random() * alpha})`;
    g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
}
export const TEX = {};
export function makeTextures() {
  TEX.grass = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#5f8f3e'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) {
      const s = 60 + Math.random() * 60;
      g.strokeStyle = `rgba(${s},${110 + Math.random() * 60},${30 + Math.random() * 30},.55)`;
      const x = Math.random() * w, y = Math.random() * h;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.random() * 3 - 1.5, y - 3 - Math.random() * 5); g.stroke();
    }
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(90,70,40,${Math.random() * 0.12})`; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 10 + Math.random() * 30, 0, 7); g.fill(); }
  }, [1, 1]);
  TEX.asphalt = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#3b3e44'; g.fillRect(0, 0, w, h); noise(g, w, h, 30000, 0.18);
    for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(20,20,22,.35)'; g.lineWidth = 1.5; g.beginPath(); let x = Math.random() * w, y = Math.random() * h; g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += rand(-30, 30); y += rand(-30, 30); g.lineTo(x, y); } g.stroke(); }
  }, [1, 1]);
  TEX.sidewalk = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#cfc8ba'; g.fillRect(0, 0, w, h); noise(g, w, h, 8000, 0.12);
    g.strokeStyle = 'rgba(90,80,70,.35)'; g.lineWidth = 3;
    for (let i = 0; i <= 2; i++) { g.beginPath(); g.moveTo(0, i * 128); g.lineTo(w, i * 128); g.stroke(); g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, h); g.stroke(); }
  }, [1, 1]);
  TEX.dock = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#8d8f93'; g.fillRect(0, 0, w, h); noise(g, w, h, 12000, 0.16); }, [1, 1]);
  TEX.brick = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#d8cfc3'; g.fillRect(0, 0, w, h);
    const bh = 256 / 9;
    for (let r = 0; r < 9; r++) for (let c = -1; c < 5; c++) {
      const x = c * 64 + (r % 2) * 32, y = r * bh;
      const s = 0.85 + Math.random() * 0.25;
      g.fillStyle = `rgb(${Math.round(166 * s)},${Math.round(90 * s)},${Math.round(63 * s)})`;
      g.fillRect(x + 2, y + 2, 60, bh - 4);
    }
    noise(g, w, h, 5000, 0.1);
  }, [1, 1]);
  TEX.plaster = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); noise(g, w, h, 9000, 0.05); }, [1, 1]);
  TEX.floors = {
    beton: canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#a9a8a3'; g.fillRect(0, 0, w, h); noise(g, w, h, 15000, 0.12); g.strokeStyle = 'rgba(0,0,0,.18)'; g.strokeRect(0, 0, w, h); }),
    fayans: canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#eeeae3'; g.fillRect(0, 0, w, h); noise(g, w, h, 3000, 0.04); g.strokeStyle = 'rgba(120,110,100,.35)'; g.lineWidth = 3; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.lineWidth = 2; g.stroke(); }),
    parke: canvasTex(256, 256, (g, w, h) => {
      for (let i = 0; i < 8; i++) { const s = 0.85 + Math.random() * 0.25; g.fillStyle = `rgb(${Math.round(176 * s)},${Math.round(124 * s)},${Math.round(78 * s)})`; g.fillRect(0, i * 32, w, 32); g.fillStyle = 'rgba(60,35,15,.4)'; g.fillRect(0, i * 32, w, 2); g.fillRect(((i * 97) % 200) + 20, i * 32, 2, 32); }
      for (let i = 0; i < 300; i++) { g.strokeStyle = 'rgba(90,55,25,.12)'; g.beginPath(); const y = Math.random() * h; g.moveTo(0, y); g.lineTo(w, y + rand(-2, 2)); g.stroke(); }
    }),
    damali: canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#f2efe8'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f3540'; g.fillRect(0, 0, 128, 128); g.fillRect(128, 128, 128, 128); noise(g, w, h, 3000, 0.05); }),
    mermer: canvasTex(256, 256, (g, w, h) => {
      g.fillStyle = '#f3f1ee'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 14; i++) { g.strokeStyle = `rgba(120,120,130,${0.08 + Math.random() * 0.15})`; g.lineWidth = 0.5 + Math.random() * 1.5; g.beginPath(); let x = Math.random() * w, y = 0; g.moveTo(x, y); while (y < h) { x += rand(-14, 14); y += rand(8, 20); g.lineTo(x, y); } g.stroke(); }
      g.strokeStyle = 'rgba(140,140,150,.3)'; g.strokeRect(0, 0, w, h);
    }),
  };
  TEX.asphaltTile = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#44474d'; g.fillRect(0, 0, w, h); noise(g, w, h, 6000, 0.2); });
  TEX.grassTile = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#5f9a40'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { g.strokeStyle = `rgba(${60 + Math.random() * 50},${120 + Math.random() * 60},40,.6)`; const x = Math.random() * w, y = Math.random() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + rand(-1, 1), y - 3 - Math.random() * 4); g.stroke(); } });
  TEX.paver = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#b9a58c'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(70,55,40,.45)'; g.lineWidth = 3; for (let r = 0; r < 4; r++) { g.beginPath(); g.moveTo(0, r * 32); g.lineTo(w, r * 32); g.stroke(); for (let c = 0; c < 3; c++) { const x = c * 64 + (r % 2) * 32; g.beginPath(); g.moveTo(x, r * 32); g.lineTo(x, r * 32 + 32); g.stroke(); } } noise(g, w, h, 2500, 0.1); });
  TEX.staffSign = canvasTex(256, 96, (g) => { g.fillStyle = '#2c3038'; g.fillRect(0, 0, 256, 96); g.fillStyle = '#f2c230'; g.font = '800 34px sans-serif'; g.textAlign = 'center'; g.fillText('PERSONEL', 128, 60); });
  TEX.cardboard = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#c59a66'; g.fillRect(0, 0, w, h); noise(g, w, h, 2500, 0.1); g.fillStyle = '#b5884f'; g.fillRect(0, 56, w, 16); });
}

// ---------------------------------------------------------------- ses
let actx = null, master = null;
export function tone(freq, dur = 0.12, type = 'sine', vol = 0.08, delay = 0, slide = 0) {
  try {
    if (!actx) { actx = new (window.AudioContext || window.webkitAudioContext)(); master = actx.createGain(); master.connect(actx.destination); }
    master.gain.value = G.settings.volume;
    const t = actx.currentTime + delay;
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(master); o.start(t); o.stop(t + dur + 0.05);
  } catch (e) { /* ses yoksa geç */ }
}
export const sfx = {
  click() { tone(900, 0.04, 'triangle', 0.05); },
  cash() { tone(1568, 0.07, 'sine', 0.06); tone(2093, 0.16, 'sine', 0.05, 0.06); },
  place() { tone(180, 0.09, 'triangle', 0.09); tone(260, 0.08, 'sine', 0.06, 0.04); },
  bad() { tone(200, 0.18, 'triangle', 0.07, 0, 0.6); },
  level() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, 'triangle', 0.07, i * 0.09)); },
  truck() { tone(70, 0.6, 'sawtooth', 0.025, 0, 1.4); },
  stock() { tone(520, 0.05, 'triangle', 0.05); tone(700, 0.07, 'triangle', 0.04, 0.05); },
  open() { tone(660, 0.12, 'sine', 0.06); tone(880, 0.16, 'sine', 0.06, 0.1); },
};

// ---------------------------------------------------------------- yerel/kabuk kayıt köprüsü
export const native = window.mmNative || null;
