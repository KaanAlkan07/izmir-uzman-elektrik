# İzmir Uzman Elektrik

Buca, Karabağlar, Konak, Balçova ve Gaziemir odaklı, özgün logolu ve mobil uyumlu elektrikçi sitesi. Bağımlılıksız statik HTML, CSS ve JavaScript; Node.js 22+ yeterli.

Yerel kullanım: npm run build, npm test, npm run dev.
Yerel önizleme: http://127.0.0.1:4173

## GitHub Pages

main dalına gönderilen değişiklikler .github/workflows/pages.yml ile oluşturulur, test edilir ve GitHub Pages'e yayınlanır. Depo ayarlarında Pages → Source → GitHub Actions seçilmelidir. Alan adı ve depo alt yolu GitHub Pages yapılandırmasından otomatik alınır.

- SITE_ORIGIN: yayın adresinin kökü, örneğin https://kaanalKan07.github.io.
- SITE_BASE_PATH: proje sitesi için /izmir-uzman-elektrik, özel alan adı için boş.
- BUILD_DIR: isteğe bağlı alternatif çıktı klasörü; varsayılan dist.

Alt dizin bağlantıları, form hedefleri, canonical adresleri ve site haritası aynı yayın yolunu kullanır. Sunucuya özel _headers dosyası GitHub Pages'te uygulanmaz; taslağın arama motoru engeli her sayfanın noindex, nofollow meta etiketiyle korunur.

## İçerik ve iletişim

- src/site-config.mjs: telefon, WhatsApp, adres, saatler, bölgeler ve taslak modu.
- src/content.mjs: hizmetler, bölge içerikleri ve sorular.
- src/templates.mjs: paylaşılan HTML ve sayfalar.
- assets/: özgün logo, stiller ve tarayıcı etkileşimleri.
- dist/: oluşturulan site; kaynak deposunda tutulmaz.

Telefon 0 (5XX) XXX XX XX ve adres örnektir. preview: true iken düğmeler örnek numarayı aramaz; açıklama açar. WhatsApp mesajı hazırlanıp kopyalanabilir. Gerçek yorum, tamamlanmış iş veya mesleki belge uydurulmamıştır.

Gerçek işletme açılışında telefon, WhatsApp, adres ve saatler doğrulanmalı; addressConfirmed: true ve preview: false yapılmalıdır. Yayın doğrulaması eksik iletişim bilgilerini reddeder. Mevcut taslak testleri de gerçek yayın durumuna göre güncellenmelidir. Google İşletme Profili ve Search Console kurulumu ayrıca yapılır.
