// Mahalle Market v2 — oyun verileri (tamamen özgün içerik)
export const GAME_VERSION = '2.0.0';

// ---------- dünya ölçüleri (1 hücre = 1 m)
export const W = 64, H = 56;
export const CHUNK = 8;
export const PLOT_X0 = 8, PLOT_Z0 = 4;           // arsa ızgarasının sol-arka köşesi
export const CHUNK_COLS = 6, CHUNK_ROWS = 5;      // 48 x 40 m arsa
export const SIDEWALK_Z0 = 44, SIDEWALK_Z1 = 45;  // kaldırım satırları
export const ROAD_Z0 = 46, ROAD_Z1 = 51;          // yol
export const START_CHUNKS = ['2,3', '3,3', '2,4', '3,4'];
export function chunkPrice(owned) { return Math.round(3000 * Math.pow(1.42, owned - START_CHUNKS.length) / 50) * 50; }

export const WALL_H = 2.8;
export const START_MONEY = 5000;

// ---------- ürün kategorileri
export const CATS = {
  kuru:     { name: 'Kuru gıda' },
  temizlik: { name: 'Temizlik & bakım' },
  icecek:   { name: 'İçecek' },
  sut:      { name: 'Süt ürünleri' },
  donuk:    { name: 'Dondurulmuş' },
  manav:    { name: 'Manav' },
  firin:    { name: 'Fırın' },
};

// shape: model şekli; box: koli başına adet
export const PRODUCTS = [
  { id: 'ekmek',    name: 'Ekmek',          cat: 'firin',    cost: 3,   base: 7,   level: 1, shape: 'loaf',   c1: 0xd9a35b, c2: 0xb57a35, box: 20, demand: 1.6 },
  { id: 'elma',     name: 'Elma',           cat: 'manav',    cost: 2,   base: 5,   level: 1, shape: 'fruit',  c1: 0xc8302f, c2: 0x5a8f2c, box: 30, demand: 1.2 },
  { id: 'domates',  name: 'Domates',        cat: 'manav',    cost: 2.5, base: 6,   level: 1, shape: 'fruit',  c1: 0xe0412b, c2: 0x3f7a2a, box: 30, demand: 1.1 },
  { id: 'su',       name: 'Su (1,5 L)',     cat: 'icecek',   cost: 1.5, base: 4,   level: 1, shape: 'bottle', c1: 0x9fd4f2, c2: 0x1e6fb8, box: 24, demand: 1.4 },
  { id: 'kola',     name: 'Kola',           cat: 'icecek',   cost: 4,   base: 9,   level: 1, shape: 'can',    c1: 0xb3202a, c2: 0xeeeeee, box: 24, demand: 1.0 },
  { id: 'makarna',  name: 'Makarna',        cat: 'kuru',     cost: 4,   base: 9,   level: 1, shape: 'box',    c1: 0x2a5bb8, c2: 0xf2c94c, box: 20, demand: 1.0 },
  { id: 'cips',     name: 'Cips',           cat: 'kuru',     cost: 5,   base: 12,  level: 1, shape: 'bag',    c1: 0xf2b134, c2: 0xd2432c, box: 20, demand: 1.0 },
  { id: 'sut',      name: 'Süt',            cat: 'sut',      cost: 6,   base: 13,  level: 2, shape: 'carton', c1: 0xf6f6f2, c2: 0x2f7fd8, box: 20, demand: 1.2 },
  { id: 'yogurt',   name: 'Yoğurt',         cat: 'sut',      cost: 8,   base: 17,  level: 2, shape: 'tub',    c1: 0xf4f4ef, c2: 0x3aa35a, box: 16, demand: 0.9 },
  { id: 'pirinc',   name: 'Pirinç',         cat: 'kuru',     cost: 9,   base: 19,  level: 2, shape: 'bag',    c1: 0xf1ece0, c2: 0x8a6b3b, box: 16, demand: 0.7 },
  { id: 'muz',      name: 'Muz',            cat: 'manav',    cost: 5,   base: 11,  level: 3, shape: 'banana', c1: 0xf2d24a, c2: 0x6b5a2a, box: 24, demand: 0.9 },
  { id: 'deterjan', name: 'Deterjan',       cat: 'temizlik', cost: 25,  base: 52,  level: 3, shape: 'jug',    c1: 0x2fa3c6, c2: 0xffffff, box: 8,  demand: 0.5 },
  { id: 'cikolata', name: 'Çikolata',       cat: 'kuru',     cost: 6,   base: 14,  level: 3, shape: 'bar',    c1: 0x5b3420, c2: 0xd8b24c, box: 30, demand: 1.0 },
  { id: 'peynir',   name: 'Beyaz peynir',   cat: 'sut',      cost: 30,  base: 62,  level: 4, shape: 'tub',    c1: 0xfbfaf2, c2: 0x2c5ea8, box: 10, demand: 0.6 },
  { id: 'dondurma', name: 'Dondurma',       cat: 'donuk',    cost: 12,  base: 26,  level: 4, shape: 'tub',    c1: 0xf7c3d6, c2: 0x7a3e9d, box: 12, demand: 0.8 },
  { id: 'meyvesuyu',name: 'Meyve suyu',     cat: 'icecek',   cost: 6,   base: 14,  level: 4, shape: 'carton', c1: 0xf39a2b, c2: 0x3c8d3c, box: 20, demand: 0.8 },
  { id: 'simit',    name: 'Simit',          cat: 'firin',    cost: 3,   base: 8,   level: 5, shape: 'ring',   c1: 0xb97a3c, c2: 0x6b3d1a, box: 30, demand: 1.0 },
  { id: 'sampuan',  name: 'Şampuan',        cat: 'temizlik', cost: 18,  base: 39,  level: 5, shape: 'bottle', c1: 0x8e5bd1, c2: 0xffffff, box: 12, demand: 0.5 },
  { id: 'pizza',    name: 'Donuk pizza',    cat: 'donuk',    cost: 22,  base: 48,  level: 6, shape: 'flatbox',c1: 0xc73b2b, c2: 0xf2d24a, box: 10, demand: 0.6 },
  { id: 'kahve',    name: 'Kahve',          cat: 'kuru',     cost: 40,  base: 85,  level: 6, shape: 'jar',    c1: 0x4a2c1a, c2: 0xc9a06a, box: 12, demand: 0.5 },
  { id: 'cay',      name: 'Çay',            cat: 'kuru',     cost: 35,  base: 72,  level: 7, shape: 'box',    c1: 0xc0392b, c2: 0xf0e2c0, box: 12, demand: 0.7 },
  { id: 'tereyag',  name: 'Tereyağı',       cat: 'sut',      cost: 45,  base: 92,  level: 7, shape: 'bar',    c1: 0xf6e08a, c2: 0xc69b2c, box: 12, demand: 0.4 },
  { id: 'havlu',    name: 'Kağıt havlu',    cat: 'temizlik', cost: 20,  base: 44,  level: 8, shape: 'roll',   c1: 0xffffff, c2: 0x7fb7e6, box: 12, demand: 0.6 },
  { id: 'enerji',   name: 'Enerji içeceği', cat: 'icecek',   cost: 10,  base: 24,  level: 8, shape: 'can',    c1: 0x1b1b24, c2: 0x7cf04a, box: 24, demand: 0.6 },
];
export const PRODUCT_BY_ID = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));

// ---------- yerleştirilebilir eşyalar
// kind: shelf | storage | register | selfcheck | desk | bin | dumpster | camera | decor | light
// accepts: rafın kabul ettiği kategoriler; cap: ürün kapasitesi
export const ITEM_CATS = [
  { id: 'raf',     name: 'Raflar' },
  { id: 'sogutma', name: 'Soğutucular' },
  { id: 'kasa',    name: 'Kasa' },
  { id: 'depo',    name: 'Depo' },
  { id: 'personel',name: 'Personel' },
  { id: 'dekor',   name: 'Dekor' },
  { id: 'isik',    name: 'Aydınlatma' },
  { id: 'dis',     name: 'Dış mekan' },
];
export const ITEMS = [
  { id: 'marketraf', cat: 'raf', name: 'Market rafı', price: 250, level: 1, w: 2, d: 1, kind: 'shelf', accepts: ['kuru', 'temizlik'], cap: 40, desc: 'Kuru gıda ve temizlik ürünleri' },
  { id: 'uzunraf',   cat: 'raf', name: 'Uzun market rafı', price: 420, level: 3, w: 3, d: 1, kind: 'shelf', accepts: ['kuru', 'temizlik'], cap: 64, desc: 'Daha fazla kapasite' },
  { id: 'manav',     cat: 'raf', name: 'Manav tezgâhı', price: 350, level: 1, w: 2, d: 1, kind: 'shelf', accepts: ['manav'], cap: 60, desc: 'Meyve ve sebze' },
  { id: 'firin',     cat: 'raf', name: 'Ekmek standı', price: 300, level: 1, w: 2, d: 1, kind: 'shelf', accepts: ['firin'], cap: 40, desc: 'Ekmek ve simit' },
  { id: 'icecekdolap', cat: 'sogutma', name: 'İçecek dolabı', price: 600, level: 1, w: 2, d: 1, kind: 'shelf', accepts: ['icecek'], cap: 48, desc: 'Soğuk içecekler' },
  { id: 'sutdolap',  cat: 'sogutma', name: 'Süt reyonu dolabı', price: 650, level: 2, w: 2, d: 1, kind: 'shelf', accepts: ['sut'], cap: 40, desc: 'Süt, yoğurt, peynir' },
  { id: 'dondurucu', cat: 'sogutma', name: 'Dondurucu', price: 800, level: 4, w: 2, d: 1, kind: 'shelf', accepts: ['donuk'], cap: 36, desc: 'Dondurulmuş ürünler' },
  { id: 'kasa',      cat: 'kasa', name: 'Kasa bankosu', price: 500, level: 1, w: 2, d: 1, kind: 'register', desc: 'Kasiyer veya sen ödeme alırsın' },
  { id: 'selfkasa',  cat: 'kasa', name: 'Self servis kasa', price: 1800, level: 6, w: 1, d: 1, kind: 'selfcheck', desc: 'Personelsiz, biraz yavaş' },
  { id: 'deporaf',   cat: 'depo', name: 'Depo rafı', price: 300, level: 1, w: 2, d: 1, kind: 'storage', cap: 120, desc: 'Depo kapasitesi +120' },
  { id: 'palet',     cat: 'depo', name: 'Palet istif alanı', price: 700, level: 5, w: 2, d: 2, kind: 'storage', cap: 320, desc: 'Depo kapasitesi +320' },
  { id: 'mudurmasa', cat: 'personel', name: 'Müdür masası', price: 600, level: 3, w: 2, d: 1, kind: 'desk', desc: 'Müdür için gerekli' },
  { id: 'copkutu',   cat: 'personel', name: 'Çöp kutusu', price: 40, level: 1, w: 1, d: 1, kind: 'bin', desc: 'Yakınında çöp atılmaz' },
  { id: 'konteyner', cat: 'personel', name: 'Çöp konteyneri', price: 250, level: 2, w: 2, d: 1, kind: 'dumpster', desc: 'Temizlikçi için gerekli' },
  { id: 'kamera',    cat: 'personel', name: 'Güvenlik kamerası', price: 350, level: 4, w: 1, d: 1, kind: 'camera', desc: '8 m çevrede hırsızı fark eder' },
  { id: 'bitki',     cat: 'dekor', name: 'Saksı bitkisi', price: 60, level: 1, w: 1, d: 1, kind: 'decor', appeal: 1, desc: '+1 çekicilik' },
  { id: 'buyukbitki',cat: 'dekor', name: 'Büyük bitki', price: 150, level: 2, w: 1, d: 1, kind: 'decor', appeal: 2, desc: '+2 çekicilik' },
  { id: 'kampanya',  cat: 'dekor', name: 'Kampanya standı', price: 400, level: 3, w: 1, d: 1, kind: 'decor', appeal: 4, desc: '+4 çekicilik' },
  { id: 'banko',     cat: 'dekor', name: 'Bekleme bankı', price: 120, level: 2, w: 2, d: 1, kind: 'decor', appeal: 1, desc: '+1 çekicilik' },
  { id: 'lamba',     cat: 'isik', name: 'Ayaklı lamba', price: 120, level: 1, w: 1, d: 1, kind: 'light', appeal: 1, desc: 'Gece iç aydınlatma' },
  { id: 'sokaklamba',cat: 'isik', name: 'Sokak lambası', price: 220, level: 2, w: 1, d: 1, kind: 'light', appeal: 1, outdoor: true, desc: 'Gece dış aydınlatma' },
  { id: 'agac',      cat: 'dis', name: 'Ağaç', price: 180, level: 1, w: 1, d: 1, kind: 'decor', appeal: 2, desc: '+2 çekicilik' },
  { id: 'cicek',     cat: 'dis', name: 'Çiçeklik', price: 90, level: 1, w: 2, d: 1, kind: 'decor', appeal: 2, desc: '+2 çekicilik' },
  { id: 'reklam',    cat: 'dis', name: 'Reklam panosu', price: 1500, level: 5, w: 2, d: 1, kind: 'decor', appeal: 10, desc: '+10 çekicilik' },
];
export const ITEM_BY_ID = Object.fromEntries(ITEMS.map(i => [i.id, i]));

// ---------- yapı malzemeleri
export const WALLS = [
  { id: 'siva',  name: 'Sıva duvar',  price: 20, level: 1, color: 0xefe8dc },
  { id: 'tugla', name: 'Tuğla duvar', price: 32, level: 1, color: 0xa65a3f, tex: 'brick' },
  { id: 'cam',   name: 'Cam duvar',   price: 70, level: 3, color: 0xbfe3f5, glass: true },
];
export const OPENINGS = [
  { id: 'kapi',     name: 'Kapı',             price: 180, level: 1, kind: 'door', span: 1 },
  { id: 'otokapi',  name: 'Otomatik cam kapı', price: 650, level: 1, kind: 'door', span: 2 },
  { id: 'pencere',  name: 'Pencere',          price: 90,  level: 1, kind: 'window', span: 1 },
  { id: 'vitrin',   name: 'Vitrin camı',      price: 160, level: 2, kind: 'window', span: 1, big: true },
];
export const FLOORS = [
  { id: 'beton',  name: 'Beton',        price: 3,  level: 1 },
  { id: 'fayans', name: 'Beyaz fayans', price: 6,  level: 1 },
  { id: 'parke',  name: 'Ahşap parke',  price: 9,  level: 2 },
  { id: 'damali', name: 'Damalı karo',  price: 8,  level: 2 },
  { id: 'mermer', name: 'Mermer',       price: 16, level: 5 },
];
export const PAINTS = [0xefe8dc, 0xffffff, 0xd9e6f2, 0xf4d9c6, 0xdce8d0, 0xf2e2a9, 0x2d3a4a, 0x8a3b2e, 0x3d6b57, 0xff7a45];

// ---------- personel (RT2 mantığı: işe alma ücreti + dakikalık maaş)
export const STAFF = [
  { id: 'kasiyer',  name: 'Kasiyer',          hire: 200, wage: 6,  level: 1, needs: 'register', desc: 'Boş bir kasada durup ödemeleri alır.' },
  { id: 'reyon',    name: 'Reyon görevlisi',  hire: 200, wage: 6,  level: 1, needs: null,       desc: 'Depodan ürün alıp boşalan rafları doldurur.' },
  { id: 'sofor',    name: 'Şoför',            hire: 300, wage: 8,  level: 1, needs: null,       desc: 'Minibüsle rampadaki kolileri depoya taşır.' },
  { id: 'temizlik', name: 'Temizlikçi',       hire: 200, wage: 5,  level: 2, needs: 'dumpster', desc: 'Yerdeki çöpleri toplar. Çöp konteyneri gerekir.' },
  { id: 'mudur',    name: 'Müdür',            hire: 400, wage: 12, level: 3, needs: 'desk',     desc: 'Depo hedefinin altına düşen ürünleri otomatik sipariş eder.' },
  { id: 'guvenlik', name: 'Güvenlik görevlisi', hire: 300, wage: 9, level: 4, needs: null,      desc: 'Hırsızları yakalar. Kameralarla daha etkili.' },
];
export const STAFF_BY_ID = Object.fromEntries(STAFF.map(s => [s.id, s]));

export const INSTANT_MARKUP = 0.25;
export const VAN_CAPACITY = 160;
export const DAY_REAL_SECONDS = 1440; // 24 dk = 1 oyun günü (1 dk = 1 saat)

export function xpForLevel(l) { return Math.round(220 * Math.pow(l, 1.55)); }

export const FIRST_NAMES = ['Ayşe','Mehmet','Zeynep','Ali','Elif','Can','Deniz','Emre','Selin','Burak','Ece','Kerem','Derya','Mert','Ceren','Onur','Nazlı','Tolga','İrem','Yusuf','Sena','Hakan','Duru','Arda','Melis','Barış','Gizem','Oğuz','Pelin','Kaan'];
export const LAST_NAMES = ['Yılmaz','Kaya','Demir','Şahin','Çelik','Yıldız','Aydın','Öztürk','Arslan','Doğan','Kılıç','Aslan','Koç','Kurt','Polat'];
