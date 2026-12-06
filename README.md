# İzmir Uzman Elektrik

Buca, Karabağlar, Konak, Balçova ve Gaziemir için mobil uyumlu, statik elektrikçi sitesi.

- Asıl alan adı: https://izmiruzmanelektrik.com
- İş telefonu: 0 (542) 835 35 60
- Çalışma saatleri: 7/24
- İletişim: yalnızca telefonla arama; WhatsApp bağlantısı ve iletişim formu yoktur.
- İşletme müşterinin adresine gider; özel merkez/ev adresi sitede ve yapılandırılmış veride yayımlanmaz.

## Oluşturma ve kontrol

Node.js 22+ yeterlidir; üçüncü taraf paket bağımlılığı bulunmaz.

```powershell
npm run build
npm test
npm run dev
```

Yerel önizleme: http://127.0.0.1:4173

Varsayılan yapılandırma gerçek alan adı için aramalara açık yayın üretir. `dist` klasörünün içeriği Cloudflare Pages Direct Upload ile yüklenir. ZIP içinde `index.html` kök seviyede olmalıdır.

## Cloudflare ve DNS

Ücretsiz Cloudflare Pages projesi `izmiruzmanelektrik` adıyla Direct Upload yöntemiyle yayımlandı. Güncellemek için `dist` içeriğini bu projenin yeni dağıtımına yükleyin. `izmiruzmanelektrik.com` ile `www.izmiruzmanelektrik.com` özel alan adları aktif ve SSL etkindir. Hostinger'daki ad sunucuları `nile.ns.cloudflare.com` ve `romina.ns.cloudflare.com` olarak değiştirildi; mevcut MX, SPF ve DMARC kayıtları korundu.

Site; `robots.txt`, `sitemap.xml`, `llms.txt`, canonical adresleri ve Organization JSON-LD verisini otomatik üretir. Cloudflare Pages `_redirects` dosyası alan adları arası yönlendirmeleri desteklemez. Hesaptaki `izmir_uzman_elektrik_canonical` Bulk Redirect listesi ve etkin `İzmir Uzman Elektrik ana alan adı` kuralı; `www.izmiruzmanelektrik.com` ve `izmiruzmanelektrik.pages.dev` adreslerini `https://izmiruzmanelektrik.com/` adresine 301 ile yönlendirir. Alt yollar ve sorgu parametreleri korunur.

Cloudflare'da Search, Training ve Agent erişim politikaları Allow durumundadır. Tarama erişimi Google veya yapay zekâ sonuçlarında görünme/sıralama garantisi değildir. Yayında 13 sayfa, HTTPS, canonical adresler, telefon bağlantıları, robots/sitemap ve arama botu kullanıcı aracılarıyla erişim kontrol edildi.

## Önizleme ve GitHub Pages

- `SITE_PREVIEW=true`: `noindex, nofollow` ve tarama engeli; arama düğmeleri önizleme penceresi açar.
- `SITE_ORIGIN`: canonical adreslerin HTTPS kökü; varsayılan `https://izmiruzmanelektrik.com`.
- `SITE_BASE_PATH`: GitHub proje alt yolu; Cloudflare özel alan adında boş.
- `BUILD_DIR`: alternatif çıktı klasörü; varsayılan `dist`.

`.github/workflows/pages.yml`, GitHub Pages kopyasını önizleme modunda tutar. Asıl arama motoru yayını özel alan adı üzerindedir.

## Kaynaklar

- `src/site-config.mjs`: telefon, saatler, bölgeler ve yayın modu.
- `src/content.mjs`: hizmetler, ilçe sayfaları ve sorular.
- `src/templates.mjs`: sayfalar ve paylaşılan HTML.
- `assets/`: özgün logo, stiller ve mobil menü etkileşimi.
- `tests/`: yayın, özel alan adı, tarama, telefon ve özel adres kontrolleri.

Gerçek dışı yorum, belge, puan, iş fotoğrafı veya deneyim iddiası eklenmemiştir. Google İşletme Profili ve Search Console kaydı ayrıca tamamlanır.
