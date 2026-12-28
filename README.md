# Kaizen Bisiklet

Hayali bir bisiklet tamir atölyesi ve satış noktası için hazırlanmış, iki sayfalık duyarlı (responsive) web sitesi.

## Kullanılanlar
- Semantik HTML5
- CSS3: değişkenler, Grid, Flexbox, media query
- Projeye özel SVG logo ve zincir çizimleri
- Unsplash fotoğrafları (`img/foto/`, WebP)
- Az miktarda JavaScript (`js/main.js`): mobil menü ve form kontrolü. Kütüphane, paket veya derleme adımı yok.

## Sayfalar
- `index.html`: hizmetler, ürünler, çalışma süreci, yorumlar
- `iletisim.html`: randevu formu, çalışma saatleri, adres

Form yalnızca arayüz örneğidir; bir sunucuya bağlı değildir. Alanlar tarayıcıda kontrol edilir, bilgiler hiçbir yere gönderilmez veya kaydedilmez.

Ürün kartlarındaki "Bilgi al" bağlantıları formu ilgili ürünle doldurur (`iletisim.html?urun=...`). Yeni ürün eklerken `js/main.js` içindeki `PRODUCTS` listesini de güncelleyin.

## Çalıştırma
`index.html` dosyasını tarayıcıda açmak yeterlidir.

## Fotoğraf kaynakları
Fotoğraflar [Unsplash lisansı](https://unsplash.com/license) ile ücretsiz kullanılmaktadır.

- `hero-*.webp`: https://unsplash.com/photos/3YLSYdBe1Go
- `sehir-bisikleti.webp`: https://unsplash.com/photos/yVpezRysy1k
- `dag-bisikleti.webp`: https://unsplash.com/photos/12LTye4WA-Q
- `yol-bisikleti.webp`: https://unsplash.com/photos/yjAFnkLtKY0
- `kask.webp`: https://unsplash.com/photos/f6My6grkxv0
- `far-seti.webp`: https://unsplash.com/photos/t5VZKeveQwI
- `kilit.webp`: https://unsplash.com/photos/sOhGD0wIEEI
