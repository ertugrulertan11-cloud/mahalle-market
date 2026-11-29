# Mahalle Market

Köşedeki bakkaldan semtin en büyük marketine: 3D market kurma oyunu (Windows / Mac).

## Güncelleme sistemi
Masaüstü uygulaması (`shell/`) her açılışta ve açıkken 15 dakikada bir
`game/version.json` dosyasını kontrol eder. Daha yeni bir sürüm varsa `game/`
klasöründeki dosyaları indirip bir sonraki açılışta (veya oyundaki bildirime
tıklayınca) yükler. Kayıtlar kullanıcının bilgisayarında `save.json` olarak tutulur.

## Yeni sürüm yayınlama
1. `src/data.js` içindeki `GAME_VERSION` değerini artır.
2. `./publish.sh "değişiklik notu"` çalıştır.
3. `game/` klasörünü commit edip push et.

## Klasörler
- `src/` oyun kaynak kodu (Three.js)
- `game/` yayınlanan derlenmiş oyun (güncelleyicinin indirdiği dosyalar)
- `shell/` Electron masaüstü kabuğu (güncelleyici)
