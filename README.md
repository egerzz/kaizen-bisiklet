<div align="center">

# Kaizen Bisiklet

**Bisiklet tamir atölyesi ve satış noktası için duyarlı (responsive) web sitesi**

Bakım paketleri, ürün vitrini ve randevu formu olan; **HTML5, CSS3** ve az miktarda
**sade JavaScript** ile, kütüphane kullanmadan hazırlanmış ön yüz projesi.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![SVG](https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&logo=svg&logoColor=black)
![Google Fonts](https://img.shields.io/badge/Google_Fonts-4285F4?style=for-the-badge&logo=googlefonts&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=github&logoColor=white)

🌐 **[Canlı Demo](https://egerzz.github.io/kaizen-bisiklet/)**

</div>

> Kaizen Bisiklet hayali bir işletmedir; bu site portföy projesi olarak hazırlanmıştır. Adını, her gün biraz daha iyiye gitmek anlamına gelen Japonca *kaizen* kavramından alır.

---

## İçindekiler

- [Özellikler](#özellikler)
- [Sayfa bölümleri](#sayfa-bölümleri)
- [Kullanılan teknolojiler](#kullanılan-teknolojiler)
- [Proje yapısı](#proje-yapısı)
- [Kurulum ve çalıştırma](#kurulum-ve-çalıştırma)
- [Özelleştirme](#özelleştirme)
- [Bilinen sınırlamalar](#bilinen-sınırlamalar)
- [Fotoğraf kaynakları](#fotoğraf-kaynakları)
- [Geliştirici](#geliştirici)

## Özellikler

- **Duyarlı tasarım:** Masaüstü, tablet ve telefona uyum sağlayan yerleşim.
- **Koyu tema:** Derin çam yeşili zemin ve mat ten rengi vurgu.
- **Bakım paketleri:** Üç fiyat kartı; önerilen paket parlama efektiyle öne çıkar.
- **Açılır menü:** Dar ekranlarda klavyeyle de kullanılabilen menü; JavaScript kapalıyken bağlantılar görünür kalır.
- **Form kontrolü:** Hatalar ilgili alanın altında gösterilir; "Bilgi al" bağlantıları formu seçilen ürünle doldurur.
- **Açılır kapanır SSS:** `details` ve `summary` etiketleriyle, JavaScript olmadan.
- **CSS animasyonları:** Kaydırdıkça beliren kartlar, üzerine gelme efektleri ve ürün görsellerinde yakınlaşma.
- **Erişilebilirlik:** Anlamsal HTML, görsellerde alternatif metin, klavye odak çerçevesi ve hareket azaltma (`prefers-reduced-motion`) desteği.
- **Görseller:** Projeye özel SVG logo ve zincir çizimi, WebP biçiminde fotoğraflar.

## Sayfa bölümleri

| Sayfa / bölüm | Bağlantı | İçerik |
|---|---|---|
| Ana sayfa | `index.html` | Karşılama alanı, randevu ve ürün düğmeleri |
| Atölye hizmetleri | `#hizmetler` | Periyodik bakım, arıza onarımı, özel toplama |
| Bakım paketleri | `#paketler` | Hızlı Kontrol, Sezon Bakımı, Tam Revizyon |
| Vitrindekiler | `#urunler` | 3 bisiklet ve 3 aksesuar |
| Nasıl çalışırız? | `#surec` | Randevu, kontrol, onarım, teslim |
| Yorumlar | `#yorumlar` | Müşteri yorumları |
| Sıkça sorulan sorular | `#sss` | Beş soru ve cevabı |
| Randevu | `iletisim.html` | Randevu formu, çalışma saatleri, adres |

## Kullanılan teknolojiler

| Teknoloji | Kullanım |
|---|---|
| HTML5 | Anlamsal sayfa yapısı, form, tablo, `details` / `summary` |
| CSS3 | CSS değişkenleri, Grid, Flexbox, medya sorguları, kaydırmaya bağlı animasyonlar |
| JavaScript | Açılır menü, form kontrolü ve ürün bilgisinin forma aktarılması |
| SVG | Logo ve zincir çizimleri |
| [Google Fonts](https://fonts.google.com/) | Barlow Condensed (başlıklar) ve Inter (metin) |

Derleme aracı, paket yöneticisi veya kütüphane yoktur; dosyalar doğrudan tarayıcıda çalışır.

## Proje yapısı

```text
kaizen-bisiklet/
├── index.html          # Ana sayfa
├── iletisim.html       # Randevu formu ve iletişim bilgileri
├── css/
│   └── style.css       # Tüm stiller, animasyonlar ve duyarlı düzen
├── js/
│   └── main.js         # Açılır menü ve form
├── img/                # SVG logo ve zincir çizimleri
│   └── foto/           # Kapak ve ürün fotoğrafları
└── README.md
```

## Kurulum ve çalıştırma

```bash
git clone https://github.com/egerzz/kaizen-bisiklet.git
cd kaizen-bisiklet
```

Ardından `index.html` dosyasını tarayıcıda açın. Ek bir kurulum gerekmez.

> Yazı tipleri Google Fonts üzerinden yüklendiği için tam görünüm için internet bağlantısı gerekir.

## Özelleştirme

- **Renkler:** `css/style.css` dosyasının başındaki `:root` bölümünden değiştirilebilir.
- **Ürünler ve paketler:** `index.html` içindeki ilgili kartı kopyalayıp düzenleyin. Yeni ürünü `js/main.js` içindeki `PRODUCTS` listesine de ekleyin.
- **İletişim bilgileri:** `iletisim.html` ve alt bilgi alanları.

## Bilinen sınırlamalar

- Randevu formu bir sunucuya bağlı değildir; yalnızca arayüz örneğidir. Bilgiler hiçbir yere gönderilmez veya kaydedilmez.
- Fiyatlar, yorumlar ve iletişim bilgileri örnek verilerdir.
- Kaydırmaya bağlı animasyonu desteklemeyen tarayıcılarda kartlar sabit görünür.

## Fotoğraf kaynakları
Fotoğraflar [Unsplash lisansı](https://unsplash.com/license) ile ücretsiz kullanılmaktadır.

- `hero-*.webp`: https://unsplash.com/photos/3YLSYdBe1Go
- `sehir-bisikleti.webp`: https://unsplash.com/photos/yVpezRysy1k
- `dag-bisikleti.webp`: https://unsplash.com/photos/12LTye4WA-Q
- `yol-bisikleti.webp`: https://unsplash.com/photos/yjAFnkLtKY0
- `kask.webp`: https://unsplash.com/photos/f6My6grkxv0
- `far-seti.webp`: https://unsplash.com/photos/t5VZKeveQwI
- `kilit.webp`: https://unsplash.com/photos/sOhGD0wIEEI

## Geliştirici

**Ege Erez** ([@egerzz](https://github.com/egerzz))
