# TLOU TTRPG Masası

Masaüstü rol yapma oyunu için Türkçe masa: karakter, zar, dövüş, ganimet, sahne ve GM araçları. Derleme adımı yoktur.

Yayınlamak için [KURULUM.md](KURULUM.md) dosyasına bak. Denemek için `index.html` dosyasını tarayıcıda aç; site `github.io` dışında deneme modunda çalışır ve kayıtları o tarayıcıda tutar.

| Dosya | İçerik |
|---|---|
| `js/veri.js` | Skill, geçmiş, upgrade, silah, ekipman ve yara verileri |
| `js/dusman.js` | Düşmanlar ve ganimet tabloları |
| `js/kurallar.js` | Kural motoru |
| `js/rehber.js` | Kurallar sayfası |
| `js/depo.js` | Yerel kayıt ve Firebase |
| `js/kagit.js` | Karakter kâğıdı |
| `js/arayuz.js` | Ekranlar |
| `firestore.rules` | Veritabanı güvenlik kuralları |

Kural testleri: `node test/kurallar.test.js`

Hayran yapımı, resmî olmayan bir projedir.
