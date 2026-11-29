// Mahalle Market masaüstü kabuğu — oyunu GitHub'dan otomatik günceller
const { app, BrowserWindow, ipcMain, Menu, net } = require('electron');
const fs = require('fs');
const path = require('path');

const BASE = 'https://raw.githubusercontent.com/ertugrulertan11-cloud/mahalle-market/main/game/';
const USER = app.getPath('userData');
const CACHE = path.join(USER, 'versions');
const SAVE = path.join(USER, 'save.json');
const BUNDLED = path.join(__dirname, 'game');
let status = '';
let win = null;

const cmp = (a, b) => { const pa = String(a).split('.').map(Number), pb = String(b).split('.').map(Number); for (let i = 0; i < 3; i++) { const d = (pa[i] || 0) - (pb[i] || 0); if (d) return d; } return 0; };
const readJSON = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return null; } };
function installed() {
  const list = [];
  const b = readJSON(path.join(BUNDLED, 'version.json')); if (b) list.push({ version: b.version, dir: BUNDLED });
  try { for (const d of fs.readdirSync(CACHE)) { const v = readJSON(path.join(CACHE, d, 'version.json')); if (v && fs.existsSync(path.join(CACHE, d, 'index.html')) && fs.existsSync(path.join(CACHE, d, 'game.js'))) list.push({ version: v.version, dir: path.join(CACHE, d) }); } } catch (e) { }
  list.sort((x, y) => cmp(y.version, x.version));
  return list;
}
const best = () => installed()[0];
async function fetchBuf(url, ms = 20000) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms);
  try { const r = await net.fetch(url + '?t=' + Date.now(), { signal: ctl.signal, cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status); return Buffer.from(await r.arrayBuffer()); }
  finally { clearTimeout(t); }
}
// yeni sürüm varsa indirir; indirilen sürümü döndürür
async function checkUpdate(timeoutMs) {
  const remote = JSON.parse((await fetchBuf(BASE + 'version.json', timeoutMs)).toString('utf8'));
  const cur = best();
  if (cur && cmp(remote.version, cur.version) <= 0) return null;
  const dir = path.join(CACHE, remote.version), tmp = dir + '.part';
  fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
  for (const f of remote.files) {
    if (f.includes('..') || path.isAbsolute(f)) throw new Error('geçersiz dosya adı');
    const buf = await fetchBuf(BASE + f, 60000);
    fs.mkdirSync(path.dirname(path.join(tmp, f)), { recursive: true });
    fs.writeFileSync(path.join(tmp, f), buf);
  }
  if (fs.statSync(path.join(tmp, 'game.js')).size < 50000) throw new Error('eksik indirme');
  fs.writeFileSync(path.join(tmp, 'version.json'), JSON.stringify(remote));
  fs.rmSync(dir, { recursive: true, force: true }); fs.renameSync(tmp, dir);
  // eski sürümleri temizle (son 2 kalsın)
  installed().filter(v => v.dir !== BUNDLED).slice(2).forEach(v => fs.rmSync(v.dir, { recursive: true, force: true }));
  return remote;
}

ipcMain.on('mm:save', (e, json) => { try { fs.writeFileSync(SAVE + '.tmp', json); fs.renameSync(SAVE + '.tmp', SAVE); e.returnValue = true; } catch (err) { e.returnValue = false; } });
ipcMain.on('mm:load', e => { try { e.returnValue = fs.existsSync(SAVE) ? fs.readFileSync(SAVE, 'utf8') : null; } catch (err) { e.returnValue = null; } });
ipcMain.on('mm:info', e => { e.returnValue = { status, version: best()?.version }; });
ipcMain.on('mm:quit', () => app.quit());
ipcMain.on('mm:relaunch', () => { app.relaunch(); app.exit(0); });

async function start() {
  try {
    const got = await checkUpdate(5000);
    status = got ? `Güncellendi: ${got.version}` : 'Güncel';
  } catch (e) { status = 'Çevrimdışı'; }
  const v = best();
  win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 1100, minHeight: 680, title: 'Mahalle Market', backgroundColor: '#0f141c', show: false,
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true },
  });
  win.once('ready-to-show', () => win.show());
  win.loadFile(path.join(v.dir, 'index.html'));
  // oyun açıkken her 15 dakikada bir kontrol et
  setInterval(async () => {
    try { const got = await checkUpdate(15000); if (got && win && !win.isDestroyed()) { status = `Yeni sürüm hazır: ${got.version}`; win.webContents.send('mm:update', { version: got.version, notes: got.notes || '' }); } } catch (e) { }
  }, 15 * 60 * 1000);
}
Menu.setApplicationMenu(process.platform === 'darwin' ? Menu.buildFromTemplate([{ role: 'appMenu' }, { role: 'editMenu' }, { role: 'viewMenu' }, { role: 'windowMenu' }]) : null);
app.whenReady().then(start);
app.on('window-all-closed', () => app.quit());
