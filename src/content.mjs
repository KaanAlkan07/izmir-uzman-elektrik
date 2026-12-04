import { areaLabel } from './site-config.mjs';

export const services = [
  {
    slug: 'elektrik-ariza', name: 'Elektrik arıza', title: 'Elektrik arıza tespiti ve onarımı', short: 'Kesintinin kaynağını bulalım.',
    description: `${areaLabel}’de elektrik arıza tespiti, priz ve anahtar sorunları. İzmir Uzman Elektrik servis bilgilerini inceleyin.`,
    intro: 'Çalışmayan bir priz, tekrarlayan sigorta atması veya bir odadaki elektrik kesintisi için önce sorunun kaynağı değerlendirilir.',
    items: ['Priz ve anahtar arızaları', 'Tekrarlayan sigorta atması', 'Oda veya hat bazlı elektrik kesintileri', 'Bağlantı ve aydınlatma sorunları'],
    detail: 'Arıza değerlendirmesinde hangi alanların etkilendiği, sorunun ne zaman başladığı ve daha önce yapılan işlemler dikkate alınır. Yerinde kontrolün ardından yapılacak işlem ve gerekli malzeme açıklanır.',
    question: 'Arızayı telefonda tarif edebilir miyim?', answer: 'Evet. Hangi odaların etkilendiğini ve sorunun ne zaman başladığını paylaşabilirsiniz. Kesin tespit ve fiyat, yerinde kontrol gerektirebilir.'
  },
  {
    slug: 'elektrik-tesisati', name: 'Elektrik tesisatı', title: 'Elektrik tesisatı ve yenileme', short: 'Mekânınıza uygun bir tesisat.',
    description: `${areaLabel}’de ev ve iş yerleri için elektrik tesisatı, hat yenileme ve priz noktası düzenleme hizmetleri.`,
    intro: 'Ev veya iş yerinde yenileme yaparken elektrik hattının, kullanım ihtiyaçlarının ve mevcut tesisatın birlikte değerlendirilmesi gerekir.',
    items: ['Mevcut elektrik hatlarının değerlendirilmesi', 'Tadilat sırasında tesisat yenileme', 'Priz ve anahtar noktalarının düzenlenmesi', 'Yeni kullanım alanları için hat planlaması'],
    detail: 'İşin kapsamı; mevcut tesisat, kullanılacak cihazlar ve mekânın ihtiyacına göre belirlenir. Malzeme, uygulama ve tadilatla ilgili ayrıntılar işe başlamadan önce görüşülür.',
    question: 'Küçük bir tesisat işi için gelebilir misiniz?', answer: 'Bir priz noktasının düzenlenmesi gibi küçük işler için de bölgenizi ve ihtiyacınızı paylaşabilirsiniz. Uygun servis zamanı ve iş kapsamı birlikte netleştirilir.'
  },
  {
    slug: 'pano-sigorta', name: 'Pano ve sigorta', title: 'Elektrik panosu ve sigorta işleri', short: 'Pano ve koruma elemanları.',
    description: `${areaLabel}’de elektrik panosu, sigorta ve kaçak akım koruma elemanlarına yönelik kontrol ve yenileme hizmetleri.`,
    intro: 'Pano, sigorta ve koruma elemanlarıyla ilgili işlemler, mevcut elektrik hattı ve kullanım koşulları değerlendirilerek planlanır.',
    items: ['Elektrik panosunun değerlendirilmesi', 'Sigorta arızası ve yenileme işleri', 'Kaçak akım koruma elemanlarının kontrolü', 'Pano içi bağlantı ve düzenleme ihtiyaçları'],
    detail: 'Sürekli atan bir sigortanın nedeni yalnızca sigortanın kendisi olmayabilir. Kontrolün ardından arızanın kaynağı ve uygun işlem belirlenir; değişim gerekirse kapsamı açıklanır.',
    question: 'Sürekli atan sigorta değişmeli mi?', answer: 'Önce atmaya neden olan durumun tespit edilmesi gerekir. Hangi işlemin uygun olduğu yerinde kontrolün ardından belirlenir.'
  },
  {
    slug: 'aydinlatma-montaj', name: 'Aydınlatma montajı', title: 'Aydınlatma ve avize montajı', short: 'Doğru yerde, doğru ışık.',
    description: `${areaLabel}’de avize, armatür ve LED aydınlatma montajı. Servis bilgileri için iletişime geçin.`,
    intro: 'Avize, armatür veya LED aydınlatmanın montajında ürünün yapısı, bağlantı noktası ve mekânın koşulları birlikte değerlendirilir.',
    items: ['Avize ve armatür montajı', 'LED aydınlatma uygulamaları', 'Mevcut aydınlatmanın değiştirilmesi', 'Aydınlatma bağlantılarındaki arızalar'],
    detail: 'Montaj öncesinde ürünün modeli, kurulacağı yer ve mevcut bağlantı hakkında bilgi paylaşabilirsiniz. Ek malzeme veya farklı bir uygulama gerekiyorsa işlem öncesinde görüşülür.',
    question: 'Avizeyi ben alırsam montaj yapıyor musunuz?', answer: 'Montaj ihtiyacınız için ürünün modelini veya fotoğrafını paylaşabilirsiniz. Montaj yeri ve mevcut bağlantıya göre yapılacak işlem değerlendirilir.'
  }
];

export const regions = [
  {slug: 'buca-elektrikci', name: 'Buca', locative: 'Buca’da', within: 'Buca’daki', intro: 'Buca’daki ev ve iş yerleri için elektrik arıza, tesisat, pano ve aydınlatma işleri.', detail: 'Apartman dairesi, müstakil ev veya iş yerindeki ihtiyacınızı paylaşırken mahalle bilgisini ve sorunun hangi alanı etkilediğini belirtmeniz servis planlamasını kolaylaştırır.', question: 'Buca’da servis talebi nasıl oluşturulur?', answer: 'Mahallenizi, ihtiyaç duyduğunuz işi ve size uygun zamanı telefon veya WhatsApp üzerinden paylaşabilirsiniz. Servis uygunluğu ve varsa tespit ücreti görüşme sırasında netleştirilir.'},
  {slug: 'karabaglar-elektrikci', name: 'Karabağlar', locative: 'Karabağlar’da', within: 'Karabağlar’daki', intro: 'Karabağlar’da konutlar ve iş yerleri için elektrik kontrolü, onarım ve montaj hizmetleri.', detail: 'Bir iş yerindeki arızanın hangi bölümde olduğunu veya konutunuzdaki yenilemenin kapsamını paylaşabilirsiniz. Çalışmanın kullanım saatlerinize göre planlanması gerekiyorsa bunu ilk görüşmede belirtmeniz faydalı olur.', question: 'Karabağlar’daki iş yerim için planlı servis alabilir miyim?', answer: 'İşin kapsamını, mahallenizi ve uygun zaman aralığınızı paylaşabilirsiniz. Ziyaret zamanı mevcut servis programına göre birlikte belirlenir.'},
  {slug: 'konak-elektrikci', name: 'Konak', locative: 'Konak’ta', within: 'Konak’taki', intro: 'Konak’taki ev, ofis ve dükkânlar için elektrik arıza, tesisat ve aydınlatma hizmetleri.', detail: 'Servis talebinizin kendi daireniz, ofisiniz veya binanın ortak kullanım alanıyla ilgili olduğunu belirtin. Birden fazla bağımsız bölümü etkileyen sorunlarda ilgili bina yetkilisiyle koordinasyon ihtiyacını ilk görüşmede paylaşabilirsiniz.', question: 'Konak’taki binamızın ortak alanı için servis isteyebilir miyiz?', answer: 'Ortak alan aydınlatması veya elektrik hattıyla ilgili ihtiyacınızı paylaşabilirsiniz. Yapılacak kontrol, erişim düzeni ve varsa yöneticiyle görüşülmesi gereken ayrıntılar servis öncesinde netleştirilir.'},
  {slug: 'balcova-elektrikci', name: 'Balçova', locative: 'Balçova’da', within: 'Balçova’daki', intro: 'Balçova’daki ev ve iş yerleri için elektrik arıza tespiti, tesisat bakımı ve aydınlatma montajı.', detail: 'Priz, sigorta veya aydınlatmayla ilgili sorunun hangi noktada görüldüğünü ve ne zamandır sürdüğünü paylaşabilirsiniz. Montaj talebinde ürünün modelini ve mevcut bağlantı durumunu belirtmeniz, ziyaret öncesinde gerekli malzemenin değerlendirilmesine yardımcı olur.', question: 'Balçova’da evime veya iş yerime servis alabilir miyim?', answer: 'Evet. Balçova’daki adresinize gelerek çalışıyoruz. Mahallenizi, yapılacak işi ve uygun zaman aralığınızı telefon veya WhatsApp üzerinden paylaşabilirsiniz. Servis zamanı ve varsa tespit ücreti görüşme sırasında netleştirilir.'},
  {slug: 'gaziemir-elektrikci', name: 'Gaziemir', locative: 'Gaziemir’de', within: 'Gaziemir’deki', intro: 'Gaziemir’de konutlar ve iş yerleri için elektrik onarımı, tesisat yenileme ve montaj işleri.', detail: 'Taşınma, tadilat veya yeni bir ürünün montajı sırasında ihtiyaç duyduğunuz elektrik işlerini birlikte paylaşabilirsiniz. İşlenecek alanları, ürün modellerini ve mevcut bağlantı durumunu belirtmeniz servis kapsamının planlanmasını kolaylaştırır.', question: 'Gaziemir’de aynı ziyarette birkaç elektrik işi yapılabilir mi?', answer: 'Priz düzenlemesi ve avize montajı gibi birden fazla ihtiyacınızı ilk görüşmede listeleyebilirsiniz. Gerekli malzeme ve işin kapsamına göre aynı ziyarette yapılabilecek işlemler birlikte değerlendirilir.'}
];

export const faqs = [
  ['Hangi bölgelere geliyorsunuz?', `Hizmet bölgelerimiz ${areaLabel}. Çevre bölgeler için konumunuzu paylaşarak servis uygunluğunu öğrenebilirsiniz.`],
  ['Ücret nasıl belirleniyor?', 'İşçilik, kullanılacak malzeme ve işin kapsamına göre belirlenir. Varsa servis veya arıza tespit ücreti ile onarım bedelini işe başlamadan önce görüşebilirsiniz.'],
  ['Malzemeyi kim getiriyor?', 'İhtiyaç duyulan malzeme, mevcut durum ve tercihlerinize göre görüşülür. Elinizde bir ürün varsa modelini veya fotoğrafını paylaşabilirsiniz.'],
  ['Ne zaman gelebilirsiniz?', 'Bölgenizi ve ihtiyacınızı ilettiğinizde uygun servis zamanı birlikte netleştirilir. Kesin varış zamanı için doğrudan iletişime geçebilirsiniz.']
];
