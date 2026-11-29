// Mahalle Market — oyun verileri (tamamen özgün içerik)
export const GAME_VERSION = '2.1.0';

// ---------- dünya ölçüleri (1 hücre = 1 m)
export const W = 64, H = 56;
export const CHUNK = 8;
export const PLOT_X0 = 8, PLOT_Z0 = 4;
export const CHUNK_COLS = 6, CHUNK_ROWS = 5;
export const PLOT_FRONT_Z = PLOT_Z0 + CHUNK * CHUNK_ROWS - 1; // 43: arsanın yola bakan son satırı
export const SIDEWALK_Z0 = 44, SIDEWALK_Z1 = 45;
export const ROAD_Z0 = 46;
export const START_CHUNKS = ['2,3', '3,3', '4,3', '2,4', '3,4', '4,4'];
export function chunkPrice(owned) { return Math.round(3500 * Math.pow(1.38, owned - START_CHUNKS.length) / 50) * 50; }

export const LEVELS = 3;          // zemin + 2 kat
export const WALL_H = 2.8;
export const FLOOR_H = 3.0;       // kat yüksekliği
export const START_MONEY = 6000;

// ---------- ürün kategorileri
export const CATS = {
  kuru: { name: 'Kuru gıda' }, temizlik: { name: 'Temizlik & bakım' }, icecek: { name: 'İçecek' }, sut: { name: 'Süt ürünleri' },
  donuk: { name: 'Dondurulmuş' }, manav: { name: 'Manav' }, firin: { name: 'Fırın' }, sarkuteri: { name: 'Şarküteri' },
  kitap: { name: 'Kitap & kırtasiye' }, oyuncak: { name: 'Oyuncak' }, giyim: { name: 'Giyim' }, ayakkabi: { name: 'Ayakkabı' },
  spor: { name: 'Spor' }, bahce: { name: 'Bahçe' }, elektronik: { name: 'Elektronik' }, tv: { name: 'Televizyon' },
  beyaz: { name: 'Beyaz eşya' }, mobilya: { name: 'Mobilya' }, arac: { name: 'Bisiklet & scooter' }, otomobil: { name: 'Otomobil' },
};

// shape: model şekli; box: koli başına adet
export const PRODUCTS = [
  { id: 'ekmek', name: 'Ekmek', cat: 'firin', cost: 3, base: 7, level: 1, shape: 'loaf', c1: 0xd9a35b, c2: 0xb57a35, box: 20, demand: 1.6 },
  { id: 'elma', name: 'Elma', cat: 'manav', cost: 2, base: 5, level: 1, shape: 'fruit', c1: 0xc8302f, c2: 0x5a8f2c, box: 30, demand: 1.2 },
  { id: 'domates', name: 'Domates', cat: 'manav', cost: 2.5, base: 6, level: 1, shape: 'fruit', c1: 0xe0412b, c2: 0x3f7a2a, box: 30, demand: 1.1 },
  { id: 'su', name: 'Su (1,5 L)', cat: 'icecek', cost: 1.5, base: 4, level: 1, shape: 'bottle', c1: 0x9fd4f2, c2: 0x1e6fb8, box: 24, demand: 1.4 },
  { id: 'kola', name: 'Kola', cat: 'icecek', cost: 4, base: 9, level: 1, shape: 'can', c1: 0xb3202a, c2: 0xeeeeee, box: 24, demand: 1.0 },
  { id: 'makarna', name: 'Makarna', cat: 'kuru', cost: 4, base: 9, level: 1, shape: 'box', c1: 0x2a5bb8, c2: 0xf2c94c, box: 20, demand: 1.0 },
  { id: 'cips', name: 'Cips', cat: 'kuru', cost: 5, base: 12, level: 1, shape: 'bag', c1: 0xf2b134, c2: 0xd2432c, box: 20, demand: 1.0 },
  { id: 'sut', name: 'Süt', cat: 'sut', cost: 6, base: 13, level: 2, shape: 'carton', c1: 0xf6f6f2, c2: 0x2f7fd8, box: 20, demand: 1.2 },
  { id: 'yogurt', name: 'Yoğurt', cat: 'sut', cost: 8, base: 17, level: 2, shape: 'tub', c1: 0xf4f4ef, c2: 0x3aa35a, box: 16, demand: 0.9 },
  { id: 'pirinc', name: 'Pirinç', cat: 'kuru', cost: 9, base: 19, level: 2, shape: 'bag', c1: 0xf1ece0, c2: 0x8a6b3b, box: 16, demand: 0.7 },
  { id: 'muz', name: 'Muz', cat: 'manav', cost: 5, base: 11, level: 3, shape: 'banana', c1: 0xf2d24a, c2: 0x6b5a2a, box: 24, demand: 0.9 },
  { id: 'deterjan', name: 'Deterjan', cat: 'temizlik', cost: 25, base: 52, level: 3, shape: 'jug', c1: 0x2fa3c6, c2: 0xffffff, box: 8, demand: 0.5 },
  { id: 'cikolata', name: 'Çikolata', cat: 'kuru', cost: 6, base: 14, level: 3, shape: 'bar', c1: 0x5b3420, c2: 0xd8b24c, box: 30, demand: 1.0 },
  { id: 'peynir', name: 'Beyaz peynir', cat: 'sut', cost: 30, base: 62, level: 4, shape: 'tub', c1: 0xfbfaf2, c2: 0x2c5ea8, box: 10, demand: 0.6 },
  { id: 'dondurma', name: 'Dondurma', cat: 'donuk', cost: 12, base: 26, level: 4, shape: 'tub', c1: 0xf7c3d6, c2: 0x7a3e9d, box: 12, demand: 0.8 },
  { id: 'meyvesuyu', name: 'Meyve suyu', cat: 'icecek', cost: 6, base: 14, level: 4, shape: 'carton', c1: 0xf39a2b, c2: 0x3c8d3c, box: 20, demand: 0.8 },
  { id: 'simit', name: 'Simit', cat: 'firin', cost: 3, base: 8, level: 5, shape: 'ring', c1: 0xb97a3c, c2: 0x6b3d1a, box: 30, demand: 1.0 },
  { id: 'sampuan', name: 'Şampuan', cat: 'temizlik', cost: 18, base: 39, level: 5, shape: 'bottle', c1: 0x8e5bd1, c2: 0xffffff, box: 12, demand: 0.5 },
  { id: 'sucuk', name: 'Sucuk', cat: 'sarkuteri', cost: 45, base: 95, level: 5, shape: 'sausage', c1: 0x8a2a1e, c2: 0xd8c39a, box: 10, demand: 0.6 },
  { id: 'kitap', name: 'Roman', cat: 'kitap', cost: 40, base: 90, level: 5, shape: 'book', c1: 0x2a5bb8, c2: 0xf2efe6, box: 12, demand: 0.5 },
  { id: 'defter', name: 'Defter', cat: 'kitap', cost: 12, base: 28, level: 5, shape: 'notebook', c1: 0xff7a45, c2: 0xf2efe6, box: 20, demand: 0.6 },
  { id: 'pizza', name: 'Donuk pizza', cat: 'donuk', cost: 22, base: 48, level: 6, shape: 'flatbox', c1: 0xc73b2b, c2: 0xf2d24a, box: 10, demand: 0.6 },
  { id: 'kahve', name: 'Kahve', cat: 'kuru', cost: 40, base: 85, level: 6, shape: 'jar', c1: 0x4a2c1a, c2: 0xc9a06a, box: 12, demand: 0.5 },
  { id: 'tisort', name: 'Tişört', cat: 'giyim', cost: 60, base: 140, level: 6, shape: 'shirt', c1: 0x3fb8af, c2: 0xffffff, box: 12, demand: 0.6 },
  { id: 'pelus', name: 'Peluş ayı', cat: 'oyuncak', cost: 50, base: 120, level: 6, shape: 'plush', c1: 0xb07a4f, c2: 0xf2d2b0, box: 8, demand: 0.5 },
  { id: 'oyuncakaraba', name: 'Oyuncak araba', cat: 'oyuncak', cost: 35, base: 85, level: 6, shape: 'toycar', c1: 0xd23c3c, c2: 0x2c3038, box: 12, demand: 0.6 },
  { id: 'zeytin', name: 'Zeytin', cat: 'sarkuteri', cost: 35, base: 75, level: 7, shape: 'jar', c1: 0x2f3a22, c2: 0xd8b24c, box: 12, demand: 0.6 },
  { id: 'cay', name: 'Çay', cat: 'kuru', cost: 35, base: 72, level: 7, shape: 'box', c1: 0xc0392b, c2: 0xf0e2c0, box: 12, demand: 0.7 },
  { id: 'tereyag', name: 'Tereyağı', cat: 'sut', cost: 45, base: 92, level: 7, shape: 'bar', c1: 0xf6e08a, c2: 0xc69b2c, box: 12, demand: 0.4 },
  { id: 'kot', name: 'Kot pantolon', cat: 'giyim', cost: 140, base: 320, level: 7, shape: 'jeans', c1: 0x2f4f86, c2: 0x9cb3d6, box: 8, demand: 0.4 },
  { id: 'yapiseti', name: 'Yapı seti', cat: 'oyuncak', cost: 90, base: 210, level: 7, shape: 'box', c1: 0xf2b134, c2: 0xd23c3c, box: 8, demand: 0.4 },
  { id: 'saksicicek', name: 'Saksı çiçeği', cat: 'bahce', cost: 30, base: 70, level: 7, shape: 'potplant', c1: 0xc4673f, c2: 0xe85d75, box: 10, demand: 0.5 },
  { id: 'tohum', name: 'Tohum paketi', cat: 'bahce', cost: 8, base: 20, level: 7, shape: 'seeds', c1: 0x6aa84f, c2: 0xf2efe6, box: 30, demand: 0.5 },
  { id: 'havlu', name: 'Kağıt havlu', cat: 'temizlik', cost: 20, base: 44, level: 8, shape: 'roll', c1: 0xffffff, c2: 0x7fb7e6, box: 12, demand: 0.6 },
  { id: 'enerji', name: 'Enerji içeceği', cat: 'icecek', cost: 10, base: 24, level: 8, shape: 'can', c1: 0x1b1b24, c2: 0x7cf04a, box: 24, demand: 0.6 },
  { id: 'ayakkabi', name: 'Spor ayakkabı', cat: 'ayakkabi', cost: 300, base: 690, level: 8, shape: 'shoe', c1: 0xf2f2f2, c2: 0xff6b35, box: 6, demand: 0.35 },
  { id: 'top', name: 'Futbol topu', cat: 'spor', cost: 70, base: 160, level: 8, shape: 'ball', c1: 0xf6f6f6, c2: 0x222222, box: 10, demand: 0.4 },
  { id: 'mont', name: 'Mont', cat: 'giyim', cost: 450, base: 990, level: 9, shape: 'jacket', c1: 0x2c3038, c2: 0xff8c42, box: 6, demand: 0.3 },
  { id: 'kulaklik', name: 'Kulaklık', cat: 'elektronik', cost: 250, base: 560, level: 9, shape: 'headphones', c1: 0x1d2027, c2: 0xc0c4ca, box: 8, demand: 0.35 },
  { id: 'raket', name: 'Tenis raketi', cat: 'spor', cost: 220, base: 490, level: 9, shape: 'racket', c1: 0x2a5bb8, c2: 0xf2d24a, box: 6, demand: 0.25 },
  { id: 'dambil', name: 'Dambıl seti', cat: 'spor', cost: 180, base: 420, level: 9, shape: 'dumbbell', c1: 0x2c3038, c2: 0x9aa1ab, box: 6, demand: 0.25 },
  { id: 'sandalye', name: 'Sandalye', cat: 'mobilya', cost: 600, base: 1400, level: 10, shape: 'chair', c1: 0xa8774a, c2: 0x2c3038, box: 4, demand: 0.2 },
  { id: 'mikrodalga', name: 'Mikrodalga', cat: 'beyaz', cost: 1400, base: 3100, level: 10, shape: 'microwave', c1: 0xe9ecef, c2: 0x1d2027, box: 2, demand: 0.15 },
  { id: 'telefon', name: 'Akıllı telefon', cat: 'elektronik', cost: 5200, base: 11000, level: 11, shape: 'phone', c1: 0x1d2027, c2: 0x4f8ef7, box: 4, demand: 0.12 },
  { id: 'masa', name: 'Yemek masası', cat: 'mobilya', cost: 2200, base: 4900, level: 11, shape: 'table', c1: 0xb5885a, c2: 0x6f4a2c, box: 2, demand: 0.1 },
  { id: 'tv', name: 'Televizyon', cat: 'tv', cost: 6500, base: 13900, level: 12, shape: 'tv', c1: 0x15171b, c2: 0x4f8ef7, box: 2, demand: 0.1 },
  { id: 'tablet', name: 'Tablet', cat: 'elektronik', cost: 4200, base: 9200, level: 12, shape: 'tablet', c1: 0xc0c4ca, c2: 0x1d2027, box: 4, demand: 0.1 },
  { id: 'camasir', name: 'Çamaşır makinesi', cat: 'beyaz', cost: 6800, base: 14500, level: 12, shape: 'washer', c1: 0xf4f6f8, c2: 0x2c3038, box: 1, demand: 0.08 },
  { id: 'bisiklet', name: 'Bisiklet', cat: 'arac', cost: 3500, base: 7900, level: 12, shape: 'bicycle', c1: 0xd23c3c, c2: 0x2c3038, box: 2, demand: 0.1 },
  { id: 'laptop', name: 'Dizüstü bilgisayar', cat: 'elektronik', cost: 11000, base: 23500, level: 13, shape: 'laptop', c1: 0x9aa1ab, c2: 0x1d2027, box: 2, demand: 0.07 },
  { id: 'kanepe', name: 'Kanepe', cat: 'mobilya', cost: 9000, base: 19500, level: 13, shape: 'sofa', c1: 0x5c6bc0, c2: 0x2c3038, box: 1, demand: 0.06 },
  { id: 'scooter', name: 'Elektrikli scooter', cat: 'arac', cost: 7000, base: 15500, level: 14, shape: 'scooter', c1: 0x2c3038, c2: 0x3fb8af, box: 2, demand: 0.07 },
  { id: 'otomobil', name: 'Otomobil', cat: 'otomobil', cost: 420000, base: 690000, level: 16, shape: 'auto', c1: 0xc0392b, c2: 0x1d2633, box: 1, demand: 0.02 },
];
export const PRODUCT_BY_ID = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
export const BIG_TICKET = 1000; // bundan pahalı alışverişlerde finansman devreye girer

// ---------- yerleştirilebilir eşyalar
// kind: shelf | storage | register | selfcheck | desk | findesk | bin | dumpster | camera | gate | decor | light | parking | stairs | escalator | elevator
// decor: dekorasyon değeri (çevresine yayılır)  walk: üstünden yürünebilir  wall: arkası duvara dayanmalı  ceil: tavana asılı
export const ITEM_CATS = [
  { id: 'raf', name: 'Raflar', icon: 'shelf' }, { id: 'sogutma', name: 'Soğutucular', icon: 'snow' }, { id: 'ozel', name: 'Özel reyonlar', icon: 'tag' },
  { id: 'kasa', name: 'Kasa', icon: 'register' }, { id: 'depo', name: 'Depo', icon: 'box' }, { id: 'personel', name: 'Personel', icon: 'briefcase' },
  { id: 'dekor', name: 'Dekorasyon', icon: 'star' }, { id: 'duvardekor', name: 'Duvar süsleri', icon: 'image' }, { id: 'isik', name: 'Aydınlatma', icon: 'lamp' },
  { id: 'dis', name: 'Dış mekan', icon: 'tree' }, { id: 'kat', name: 'Kat geçişleri', icon: 'stairs' },
];
const S = (o) => ({ kind: 'shelf', ...o });
export const ITEMS = [
  // raflar
  S({ id: 'marketraf', cat: 'raf', name: 'Market rafı', price: 250, level: 1, w: 2, d: 1, accepts: ['kuru', 'temizlik'], cap: 40, model: 'gondola' }),
  S({ id: 'uzunraf', cat: 'raf', name: 'Uzun market rafı', price: 420, level: 3, w: 3, d: 1, accepts: ['kuru', 'temizlik'], cap: 64, model: 'gondola' }),
  S({ id: 'duvarraf', cat: 'raf', name: 'Duvar rafı', price: 300, level: 2, w: 2, d: 1, accepts: ['kuru', 'temizlik', 'kitap', 'oyuncak'], cap: 50, model: 'wallshelf', wall: true }),
  S({ id: 'sepetstand', cat: 'raf', name: 'Sepet stand', price: 120, level: 2, w: 1, d: 1, accepts: ['kuru', 'oyuncak', 'spor'], cap: 24, model: 'bin', decor: 0.5 }),
  S({ id: 'manav', cat: 'raf', name: 'Manav tezgâhı', price: 350, level: 1, w: 2, d: 1, accepts: ['manav'], cap: 60, model: 'produce' }),
  S({ id: 'firin', cat: 'raf', name: 'Ekmek standı', price: 300, level: 1, w: 2, d: 1, accepts: ['firin'], cap: 40, model: 'bakery' }),
  S({ id: 'bahcestand', cat: 'raf', name: 'Bahçe standı', price: 380, level: 7, w: 2, d: 1, accepts: ['bahce', 'manav'], cap: 36, model: 'tiered', decor: 1 }),
  // soğutucular
  S({ id: 'icecekdolap', cat: 'sogutma', name: 'İçecek dolabı', price: 600, level: 1, w: 2, d: 1, accepts: ['icecek'], cap: 48, model: 'fridge' }),
  S({ id: 'sutdolap', cat: 'sogutma', name: 'Süt reyonu dolabı', price: 650, level: 2, w: 2, d: 1, accepts: ['sut', 'icecek'], cap: 40, model: 'chiller' }),
  S({ id: 'dondurucu', cat: 'sogutma', name: 'Sandık dondurucu', price: 800, level: 4, w: 2, d: 1, accepts: ['donuk'], cap: 36, model: 'chest' }),
  S({ id: 'dikdondurucu', cat: 'sogutma', name: 'Dik dondurucu', price: 950, level: 6, w: 2, d: 1, accepts: ['donuk'], cap: 44, model: 'fridge', frost: true }),
  S({ id: 'sarkuteri', cat: 'sogutma', name: 'Şarküteri vitrini', price: 1100, level: 5, w: 2, d: 1, accepts: ['sarkuteri', 'sut'], cap: 30, model: 'deli', decor: 1 }),
  // özel reyonlar
  S({ id: 'kitaplik', cat: 'ozel', name: 'Kitaplık', price: 450, level: 5, w: 2, d: 1, accepts: ['kitap'], cap: 48, model: 'bookcase', decor: 1 }),
  S({ id: 'oyuncakraf', cat: 'ozel', name: 'Oyuncak rafı', price: 480, level: 6, w: 2, d: 1, accepts: ['oyuncak'], cap: 30, model: 'gondola', tint: 0xf2b134 }),
  S({ id: 'askilik', cat: 'ozel', name: 'Yuvarlak askılık', price: 400, level: 6, w: 2, d: 2, accepts: ['giyim'], cap: 24, model: 'roundrack' }),
  S({ id: 'duvaraskilik', cat: 'ozel', name: 'Duvar askılığı', price: 350, level: 6, w: 2, d: 1, accepts: ['giyim'], cap: 16, model: 'wallrack', wall: true }),
  S({ id: 'manken', cat: 'ozel', name: 'Manken', price: 300, level: 7, w: 1, d: 1, accepts: ['giyim'], cap: 4, model: 'mannequin', decor: 1.5 }),
  S({ id: 'ayakkabiraf', cat: 'ozel', name: 'Ayakkabı rafı', price: 520, level: 8, w: 2, d: 1, accepts: ['ayakkabi'], cap: 24, model: 'shoerack' }),
  S({ id: 'sporraf', cat: 'ozel', name: 'Spor reyonu', price: 560, level: 8, w: 2, d: 1, accepts: ['spor'], cap: 24, model: 'gondola', tint: 0x2a5bb8 }),
  S({ id: 'elektronikmasa', cat: 'ozel', name: 'Elektronik masası', price: 900, level: 9, w: 2, d: 1, accepts: ['elektronik'], cap: 12, model: 'techtable', decor: 1 }),
  S({ id: 'camvitrin', cat: 'ozel', name: 'Cam vitrin', price: 1400, level: 11, w: 2, d: 1, accepts: ['elektronik'], cap: 16, model: 'glasscase', decor: 1.5 }),
  S({ id: 'tvduvar', cat: 'ozel', name: 'TV duvarı', price: 2200, level: 12, w: 3, d: 1, accepts: ['tv'], cap: 6, model: 'tvwall', wall: true, decor: 1 }),
  S({ id: 'beyazplatform', cat: 'ozel', name: 'Beyaz eşya platformu', price: 1500, level: 10, w: 2, d: 2, accepts: ['beyaz'], cap: 4, model: 'platform' }),
  S({ id: 'mobilyaplatform', cat: 'ozel', name: 'Mobilya platformu', price: 2400, level: 10, w: 3, d: 3, accepts: ['mobilya'], cap: 4, model: 'platform', rug: true, decor: 1 }),
  S({ id: 'bisikletraf', cat: 'ozel', name: 'Bisiklet standı', price: 1600, level: 12, w: 3, d: 1, accepts: ['arac'], cap: 4, model: 'bikerack' }),
  S({ id: 'arabaplatform', cat: 'ozel', name: 'Otomobil platformu', price: 25000, level: 16, w: 3, d: 5, accepts: ['otomobil'], cap: 1, model: 'carpad', decor: 2 }),
  // kasa
  { id: 'kasa', cat: 'kasa', name: 'Kasa bankosu', price: 500, level: 1, w: 2, d: 1, kind: 'register', model: 'register' },
  { id: 'selfkasa', cat: 'kasa', name: 'Self servis kasa', price: 1800, level: 6, w: 1, d: 1, kind: 'selfcheck', model: 'selfcheck' },
  // depo
  { id: 'deporaf', cat: 'depo', name: 'Depo rafı', price: 300, level: 1, w: 2, d: 1, kind: 'storage', cap: 120, model: 'rack' },
  { id: 'yuksekdepo', cat: 'depo', name: 'Yüksek depo rafı', price: 650, level: 4, w: 3, d: 1, kind: 'storage', cap: 240, model: 'rack', tall: true },
  { id: 'palet', cat: 'depo', name: 'Palet istif alanı', price: 700, level: 5, w: 2, d: 2, kind: 'storage', cap: 320, model: 'pallet' },
  // personel
  { id: 'mudurmasa', cat: 'personel', name: 'Müdür masası', price: 600, level: 3, w: 2, d: 1, kind: 'desk', model: 'desk' },
  { id: 'finansmasa', cat: 'personel', name: 'Finans masası', price: 900, level: 9, w: 2, d: 1, kind: 'findesk', model: 'desk', tint: 0x2fb380 },
  { id: 'copkutu', cat: 'personel', name: 'Çöp kutusu', price: 40, level: 1, w: 1, d: 1, kind: 'bin', model: 'trashbin' },
  { id: 'konteyner', cat: 'personel', name: 'Çöp konteyneri', price: 250, level: 2, w: 2, d: 1, kind: 'dumpster', model: 'dumpster' },
  { id: 'kamera', cat: 'personel', name: 'Güvenlik kamerası', price: 350, level: 4, w: 1, d: 1, kind: 'camera', model: 'camera', walk: true, ceil: true },
  { id: 'guvenlikkapi', cat: 'personel', name: 'Güvenlik kapısı', price: 900, level: 5, w: 2, d: 1, kind: 'gate', model: 'gate', walk: true },
  // dekorasyon
  { id: 'bitki', cat: 'dekor', name: 'Saksı bitkisi', price: 60, level: 1, w: 1, d: 1, kind: 'decor', decor: 2, model: 'plant' },
  { id: 'buyukbitki', cat: 'dekor', name: 'Büyük bitki', price: 150, level: 2, w: 1, d: 1, kind: 'decor', decor: 3, model: 'plant', big: true },
  { id: 'palmiye', cat: 'dekor', name: 'Palmiye', price: 320, level: 4, w: 1, d: 1, kind: 'decor', decor: 4, model: 'palm' },
  { id: 'paraagaci', cat: 'dekor', name: 'Para ağacı', price: 5000, level: 8, w: 1, d: 1, kind: 'decor', decor: 3, model: 'moneytree', bonus: 0.02 },
  { id: 'kampanya', cat: 'dekor', name: 'Kampanya standı', price: 400, level: 3, w: 1, d: 1, kind: 'decor', decor: 3, model: 'promo' },
  { id: 'banko', cat: 'dekor', name: 'Bekleme bankı', price: 120, level: 2, w: 2, d: 1, kind: 'decor', decor: 1, model: 'bench' },
  { id: 'kafemasa', cat: 'dekor', name: 'Kafe masası', price: 380, level: 4, w: 2, d: 2, kind: 'decor', decor: 3, model: 'cafe' },
  { id: 'hali', cat: 'dekor', name: 'Halı', price: 220, level: 3, w: 2, d: 3, kind: 'decor', decor: 2.5, model: 'rug', walk: true },
  { id: 'sutun', cat: 'dekor', name: 'Mermer sütun', price: 600, level: 6, w: 1, d: 1, kind: 'decor', decor: 3, model: 'column' },
  { id: 'heykel', cat: 'dekor', name: 'Heykel', price: 1800, level: 8, w: 1, d: 1, kind: 'decor', decor: 6, model: 'statue' },
  { id: 'akvaryum', cat: 'dekor', name: 'Akvaryum', price: 2500, level: 9, w: 2, d: 1, kind: 'decor', decor: 7, model: 'aquarium' },
  { id: 'havuz', cat: 'dekor', name: 'Süs havuzu', price: 3200, level: 10, w: 2, d: 2, kind: 'decor', decor: 9, model: 'fountain' },
  { id: 'yilbasi', cat: 'dekor', name: 'Yılbaşı ağacı', price: 900, level: 5, w: 1, d: 1, kind: 'decor', decor: 5, model: 'xmas' },
  { id: 'balon', cat: 'dekor', name: 'Balon süsü', price: 90, level: 2, w: 1, d: 1, kind: 'decor', decor: 1.5, model: 'balloons' },
  // duvar süsleri (arkası duvara dayanır, yürünebilir)
  { id: 'poster', cat: 'duvardekor', name: 'Poster', price: 80, level: 1, w: 1, d: 1, kind: 'decor', decor: 1.5, model: 'poster', wall: true, walk: true },
  { id: 'tablo', cat: 'duvardekor', name: 'Tablo', price: 260, level: 3, w: 2, d: 1, kind: 'decor', decor: 3, model: 'painting', wall: true, walk: true },
  { id: 'saat', cat: 'duvardekor', name: 'Duvar saati', price: 150, level: 2, w: 1, d: 1, kind: 'decor', decor: 1.5, model: 'clock', wall: true, walk: true },
  { id: 'neon', cat: 'duvardekor', name: 'Neon tabela', price: 700, level: 5, w: 2, d: 1, kind: 'decor', decor: 4, model: 'neon', wall: true, walk: true },
  { id: 'ekran', cat: 'duvardekor', name: 'Reklam ekranı', price: 1600, level: 8, w: 2, d: 1, kind: 'decor', decor: 5, model: 'screen', wall: true, walk: true },
  // aydınlatma
  { id: 'lamba', cat: 'isik', name: 'Ayaklı lamba', price: 120, level: 1, w: 1, d: 1, kind: 'light', decor: 1, model: 'floorlamp' },
  { id: 'tavanlamba', cat: 'isik', name: 'Tavan lambası', price: 180, level: 2, w: 1, d: 1, kind: 'light', decor: 1.5, model: 'pendant', walk: true, ceil: true },
  { id: 'avize', cat: 'isik', name: 'Avize', price: 1200, level: 7, w: 1, d: 1, kind: 'light', decor: 5, model: 'chandelier', walk: true, ceil: true },
  { id: 'sokaklamba', cat: 'isik', name: 'Sokak lambası', price: 220, level: 2, w: 1, d: 1, kind: 'light', decor: 1, model: 'streetlamp', outdoor: true },
  // dış mekan
  { id: 'parkyeri', cat: 'dis', name: 'Park yeri', price: 150, level: 1, w: 2, d: 4, kind: 'parking', model: 'parking', walk: true, asphalt: true },
  { id: 'agac', cat: 'dis', name: 'Ağaç', price: 180, level: 1, w: 1, d: 1, kind: 'decor', decor: 2, model: 'tree' },
  { id: 'cali', cat: 'dis', name: 'Çalı', price: 60, level: 1, w: 1, d: 1, kind: 'decor', decor: 1, model: 'bush' },
  { id: 'cit', cat: 'dis', name: 'Çit', price: 30, level: 1, w: 1, d: 1, kind: 'decor', decor: 0.3, model: 'fence' },
  { id: 'cicek', cat: 'dis', name: 'Çiçeklik', price: 90, level: 1, w: 2, d: 1, kind: 'decor', decor: 2, model: 'planter' },
  { id: 'bayrak', cat: 'dis', name: 'Bayrak direği', price: 350, level: 3, w: 1, d: 1, kind: 'decor', decor: 2, model: 'flag' },
  { id: 'reklam', cat: 'dis', name: 'Reklam panosu', price: 1500, level: 5, w: 2, d: 1, kind: 'decor', decor: 4, appeal: 10, model: 'billboard' },
  { id: 'totem', cat: 'dis', name: 'Market totemi', price: 2500, level: 7, w: 1, d: 1, kind: 'decor', decor: 3, appeal: 15, model: 'totem' },
  // kat geçişleri
  { id: 'merdiven', cat: 'kat', name: 'Merdiven', price: 1200, level: 4, w: 2, d: 5, kind: 'stairs', model: 'stairs' },
  { id: 'yuruyen', cat: 'kat', name: 'Yürüyen merdiven', price: 4500, level: 8, w: 2, d: 5, kind: 'stairs', model: 'escalator', fast: true },
  { id: 'asansor', cat: 'kat', name: 'Asansör', price: 6000, level: 10, w: 2, d: 2, kind: 'elevator', model: 'elevator' },
];
export const ITEM_BY_ID = Object.fromEntries(ITEMS.map(i => [i.id, i]));

// ---------- yapı malzemeleri
export const WALLS = [
  { id: 'siva', name: 'Sıva duvar', price: 20, level: 1, color: 0xefe8dc },
  { id: 'tugla', name: 'Tuğla duvar', price: 32, level: 1, color: 0xa65a3f, tex: 'brick' },
  { id: 'beton', name: 'Brüt beton', price: 28, level: 2, color: 0xa7a9ac, tex: 'concrete' },
  { id: 'ahsap', name: 'Ahşap kaplama', price: 45, level: 4, color: 0xa8774a, tex: 'wood' },
  { id: 'cam', name: 'Cam duvar', price: 70, level: 3, color: 0xbfe3f5, glass: true },
];
// who: hangi ajanlar geçebilir (c = müşteri, s = personel)
export const OPENINGS = [
  { id: 'kapi', name: 'Kapı', price: 180, level: 1, kind: 'door', span: 1, who: 'cs' },
  { id: 'otokapi', name: 'Otomatik cam kapı', price: 650, level: 1, kind: 'door', span: 2, who: 'cs' },
  { id: 'personelkapi', name: 'Personel kapısı', price: 220, level: 1, kind: 'door', span: 1, who: 's', staff: true },
  { id: 'garajkapi', name: 'Garaj kapısı (yükleme)', price: 1400, level: 1, kind: 'door', span: 3, who: 's', garage: true },
  { id: 'pencere', name: 'Pencere', price: 90, level: 1, kind: 'window', span: 1 },
  { id: 'vitrin', name: 'Vitrin camı', price: 160, level: 2, kind: 'window', span: 1, big: true },
];
export const OPENING_BY_ID = Object.fromEntries(OPENINGS.map(o => [o.id, o]));
export const FLOORS = [
  { id: 'beton', name: 'Beton', price: 3, level: 1, decor: 0 },
  { id: 'fayans', name: 'Beyaz fayans', price: 6, level: 1, decor: 0.8 },
  { id: 'parke', name: 'Ahşap parke', price: 9, level: 2, decor: 1.5 },
  { id: 'damali', name: 'Damalı karo', price: 8, level: 2, decor: 1.2 },
  { id: 'hali', name: 'Halı kaplama', price: 11, level: 3, decor: 1.8 },
  { id: 'mermer', name: 'Mermer', price: 16, level: 5, decor: 2.5 },
  { id: 'kaldirim', name: 'Kilit taşı', price: 5, level: 1, decor: 0.5, outdoor: true },
  { id: 'cim', name: 'Çim', price: 2, level: 1, decor: 0.8, outdoor: true },
  { id: 'asfalt', name: 'Asfalt (araç yolu)', price: 4, level: 1, decor: -0.3, outdoor: true, road: true },
];
export const FLOOR_BY_ID = Object.fromEntries(FLOORS.map(f => [f.id, f]));
export const UPPER_FLOOR_EXTRA = 12; // üst katlarda döşeme başına yapı maliyeti
export const PAINTS = [0xefe8dc, 0xffffff, 0xd9e6f2, 0xf4d9c6, 0xdce8d0, 0xf2e2a9, 0x2d3a4a, 0x8a3b2e, 0x3d6b57, 0xff7a45];

// ---------- personel (işe alma ücreti + dakikalık maaş)
export const STAFF = [
  { id: 'kasiyer', name: 'Kasiyer', hire: 200, wage: 6, level: 1, needs: 'register', desc: 'Boş bir kasada durup ödemeleri alır.' },
  { id: 'reyon', name: 'Reyon görevlisi', hire: 200, wage: 6, level: 1, needs: null, desc: 'Depodan ürün alıp boşalan rafları doldurur.' },
  { id: 'sofor', name: 'Şoför', hire: 300, wage: 8, level: 1, needs: null, desc: 'Minibüsle rampadaki kolileri garaja getirir.' },
  { id: 'temizlik', name: 'Temizlikçi', hire: 200, wage: 5, level: 2, needs: 'dumpster', desc: 'Yerdeki çöpleri toplar. Çöp konteyneri gerekir.' },
  { id: 'mudur', name: 'Müdür', hire: 400, wage: 12, level: 3, needs: 'desk', desc: 'Depo hedefinin altına düşen ürünleri otomatik sipariş eder.' },
  { id: 'guvenlik', name: 'Güvenlik görevlisi', hire: 300, wage: 9, level: 4, needs: null, desc: 'Hırsızları yakalar. Kamera ve güvenlik kapısıyla daha etkili.' },
  { id: 'finans', name: 'Finans temsilcisi', hire: 400, wage: 12, level: 9, needs: 'findesk', desc: 'Pahalı ürün alan müşterilere kredi verir; satışa %8 faiz eklenir.' },
];
export const STAFF_BY_ID = Object.fromEntries(STAFF.map(s => [s.id, s]));

// ---------- araçlar (rampadan garaja taşıma)
export const VEHICLES = [
  { id: 'minibus', name: 'Minibüs', cap: 160, price: 0, level: 1, speed: 9 },
  { id: 'kamyonet', name: 'Kamyonet', cap: 360, price: 6000, level: 5, speed: 10 },
  { id: 'kamyon', name: 'Kamyon', cap: 800, price: 18000, level: 10, speed: 11 },
];

// ---------- puan kategorileri (yıldız detayları)
export const RATING_CATS = [
  { id: 'price', name: 'Fiyatlar', w: 0.18, tip: 'Fiyatlar piyasa fiyatına yakınsa yükselir' },
  { id: 'stock', name: 'Ürün bulma', w: 0.22, tip: 'Müşteri aradığı ürünü rafta bulabildi mi' },
  { id: 'variety', name: 'Çeşitlilik', w: 0.1, tip: 'Raflardaki farklı ürün sayısı' },
  { id: 'clean', name: 'Temizlik', w: 0.14, tip: 'Yerdeki çöp miktarı' },
  { id: 'decor', name: 'Dekorasyon', w: 0.14, tip: 'Müşterilerin gezdiği karelerin dekor değeri' },
  { id: 'wait', name: 'Kasa bekleme', w: 0.14, tip: 'Kasada bekleme süresi' },
  { id: 'parking', name: 'Otopark', w: 0.08, tip: 'Arabalı müşteriler park yeri bulabildi mi' },
];
export const PARKING_STANDARD = 10; // bu sayıdan sonra park yeri eklemek müşteri getirmez

export const INSTANT_MARKUP = 0.25;
export function xpForLevel(l) { return Math.round(220 * Math.pow(l, 1.55)); }
export const FIRST_NAMES = ['Ayşe','Mehmet','Zeynep','Ali','Elif','Can','Deniz','Emre','Selin','Burak','Ece','Kerem','Derya','Mert','Ceren','Onur','Nazlı','Tolga','İrem','Yusuf','Sena','Hakan','Duru','Arda','Melis','Barış','Gizem','Oğuz','Pelin','Kaan'];
export const LAST_NAMES = ['Yılmaz','Kaya','Demir','Şahin','Çelik','Yıldız','Aydın','Öztürk','Arslan','Doğan','Kılıç','Aslan','Koç','Kurt','Polat'];
