import { ARTICLES } from "@/lib/blog-articles";
import type { ArticlePost, BlogPost } from "@/lib/blog-types";
import { SITE_URL } from "@/lib/site";

export type {
  ArticlePost,
  BlogBlock,
  BlogFaq,
  BlogKind,
  BlogPost,
} from "@/lib/blog-types";

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "a-sinifi-acenta-devri",
    slug: "a-sinifi-seyahat-acentasi-belgesi-devredilir-mi",
    title:
      "A Sınıfı Seyahat Acentası Belgesi Devredilir mi? Devir Sürecinde Nelere Dikkat Edilmeli?",
    excerpt:
      "İzmir'de A sınıfı seyahat acentası belgesi devredilir mi? TÜRSAB ve Kültür ve Turizm Bakanlığı süreçleri, borç-risk kontrolü ve güvenli devir adımları.",
    category: "Seyahat Acentası",
    href: "/blog/a-sinifi-seyahat-acentasi-belgesi-devredilir-mi",
    imageUrl: "/blog/blog-acenta-devri.webp",
    imageAlt:
      "İzmir'de seyahat acentası devir görüşmesi yapan iki iş insanı, masada evrak ve pasaport",
    datePublished: "2026-08-18",
    dateModified: "2026-08-18",
    keywords: [
      "A sınıfı seyahat acentası belgesi devredilir mi",
      "seyahat acentası devri",
      "A grubu acenta satılık",
      "TÜRSAB acenta devri İzmir",
    ],
    metaDescription:
      "A sınıfı seyahat acentası belgesi İzmir'de devredilir mi? TÜRSAB ve Bakanlık şartları, borç kontrolü ve güvenli acenta devri rehberi.",
    kind: "article",
    relatedHizmetHref: "/hizmetler/seyahat-acentasi-belgesi",
    relatedHizmetTitle: "Seyahat Acentası Belgesi",
    relatedSlugs: [
      "izmirde-tursab-seyahat-acentasi-almak",
      "tursab-belgesi",
      "turizm-seyahat-acentasi-belgesi-nasil-alinir",
    ],
  },
  {
    id: "acenta-maliyet-2026",
    slug: "acenta-acmak-icin-gerekli-evraklar-ve-maliyet",
    title:
      "Acenta Açmak İçin Gerekli Evraklar ve 2026 Seyahat Acentası Maliyeti",
    excerpt:
      "2026'da seyahat acentası açmanın gerçek maliyeti: TÜRSAB identi, yıllık aidat, Bakanlık belge ücreti, teminat ve ofis giderleri. İzmir odaklı bütçe rehberi.",
    category: "Seyahat Acentası",
    href: "/blog/acenta-acmak-icin-gerekli-evraklar-ve-maliyet",
    imageUrl: "/blog/blog-acenta-maliyet.webp",
    imageAlt:
      "Seyahat acentası kuruluş maliyetini planlayan ofis masası, hesap makinesi ve dosyalar",
    datePublished: "2026-08-18",
    dateModified: "2026-08-18",
    keywords: [
      "acenta açmak için gerekli evraklar",
      "seyahat acentası maliyeti 2026",
      "TÜRSAB ident 2026",
      "seyahat acentası açmak kaç TL",
    ],
    metaDescription:
      "Acenta açmak için evraklar ve 2026 maliyeti: TÜRSAB identi 649.278,98 TL, aidat, belge ücreti ve teminat. İzmir bütçe rehberi.",
    kind: "article",
    relatedHizmetHref: "/hizmetler/seyahat-acentasi-belgesi",
    relatedHizmetTitle: "Seyahat Acentası Belgesi",
    relatedSlugs: [
      "seyahat-acentesi-acmak-icin-gerekli-evraklar",
      "tursab-belgesi",
      "turizm-seyahat-acentasi-belgesi-nasil-alinir",
    ],
  },
  {
    id: "acenta-evraklar",
    slug: "seyahat-acentesi-acmak-icin-gerekli-evraklar",
    title: "Seyahat Acentesi Açmak İçin Gerekli Evraklar ve 2026 Güncel Süreç",
    excerpt:
      "Şirket evrakları, acenta unvanı, TÜRSAB başvurusu, ofis ve personel şartları. İzmir'de seyahat acentesi açmak için güncel belge listesi.",
    category: "Seyahat Acentası",
    href: "/blog/seyahat-acentesi-acmak-icin-gerekli-evraklar",
    imageUrl: "/blog/blog-acenta-evraklar.webp",
    imageAlt:
      "Seyahat acentesi başvurusu için hazırlanan evrak klasörleri ve başvuru dosyası",
    datePublished: "2026-08-18",
    dateModified: "2026-08-18",
    keywords: [
      "seyahat acentesi açmak için gerekli evraklar",
      "TÜRSAB başvuru evrakları",
      "seyahat acentası unvan",
      "acenta ofis şartları",
    ],
    metaDescription:
      "Seyahat acentesi açmak için gerekli evraklar 2026: şirket belgeleri, unvan, ofis, personel ve TÜRSAB başvuru listesi. İzmir rehberi.",
    kind: "article",
    relatedHizmetHref: "/hizmetler/seyahat-acentasi-belgesi",
    relatedHizmetTitle: "Seyahat Acentası Belgesi",
    relatedSlugs: [
      "acenta-acmak-icin-gerekli-evraklar-ve-maliyet",
      "turizm-seyahat-acentasi-belgesi-nasil-alinir",
      "tursab-belgesi",
    ],
  },
  {
    id: "turizm-bakanligi-izmir",
    slug: "izmir-il-kultur-ve-turizm-mudurlugu",
    title:
      "İzmir İl Kültür ve Turizm Müdürlüğü Süreçleri: Yatırımcılar İçin Kısa Rehber",
    excerpt:
      "Turizm Bakanlığı İzmir süreçleri, İl Müdürlüğü başvurusu ve belediye ruhsatı ile Turizm İşletme Belgesi farkı. Çeşme, Alaçatı, Urla yatırımcı rehberi.",
    category: "İzmir Turizm",
    href: "/blog/izmir-il-kultur-ve-turizm-mudurlugu",
    imageUrl: "/blog/blog-turizm-bakanligi-izmir.webp",
    imageAlt:
      "İzmir Saat Kulesi ve Konak Meydanı, Turizm Bakanlığı İzmir başvuru süreçlerinin sembolü",
    datePublished: "2026-08-18",
    dateModified: "2026-08-18",
    keywords: [
      "Turizm Bakanlığı İzmir",
      "İzmir İl Kültür ve Turizm Müdürlüğü",
      "İzmir turizm işletme belgesi",
      "İzmir turizm ruhsatı",
    ],
    metaDescription:
      "Turizm Bakanlığı İzmir ve İl Kültür ve Turizm Müdürlüğü süreçleri. Belediye ruhsatı ile işletme belgesi farkı, Çeşme-Alaçatı rehberi.",
    kind: "article",
    relatedHizmetHref: "/hizmetler/turizm-isletme-belgesi",
    relatedHizmetTitle: "Turizm İşletme Belgesi",
    relatedSlugs: [
      "turizm-ruhsati-izmir",
      "bakanlik-ruhsati-izmir",
      "turizm-lisansi",
    ],
  },
  {
    id: "turizm-ruhsati-izmir",
    slug: "turizm-ruhsati-izmir",
    title: "Turizm Ruhsatı İzmir: Nereden Başlamalı? 2026 Başvuru Rehberi",
    excerpt:
      "İzmir'de turizm ruhsatı nasıl alınır? Belediye ruhsatı ile Turizm İşletme Belgesi farkı, Çeşme-Alaçatı yatırımında sık yapılan hatalar ve doğru sıra.",
    category: "İzmir Turizm",
    href: "/blog/turizm-ruhsati-izmir",
    imageUrl: "/blog/blog-turizm-ruhsati-izmir.webp",
    imageAlt:
      "Alaçatı'da butik otel terası ve Ege denizi, İzmir turizm ruhsatı yatırımlarını temsil eder",
    datePublished: "2026-08-18",
    dateModified: "2026-08-18",
    keywords: [
      "turizm ruhsatı İzmir",
      "turizm ruhsatı nasıl alınır",
      "İzmir turizm belgesi",
      "Çeşme otel ruhsatı",
    ],
    metaDescription:
      "Turizm ruhsatı İzmir 2026: belediye ruhsatı ile Turizm İşletme Belgesi farkı, doğru başvuru sırası ve Çeşme-Alaçatı yatırım rehberi.",
    kind: "article",
    relatedHizmetHref: "/hizmetler/turizm-isletme-belgesi",
    relatedHizmetTitle: "Turizm İşletme Belgesi",
    relatedSlugs: [
      "izmir-il-kultur-ve-turizm-mudurlugu",
      "bakanlik-ruhsati-izmir",
      "turizm-lisansi",
    ],
  },
  {
    id: "seyahat-belgesi-nasil-alinir",
    slug: "turizm-seyahat-acentasi-belgesi-nasil-alinir",
    title: "Turizm Seyahat Acentası Belgesi Nasıl Alınır? Adım Adım Rehber",
    excerpt:
      "TÜRSAB belgesi nasıl alınır? Sıfırdan acenta kurmak ile hazır acenta devralmak arasındaki fark, ofis-personel şartları ve sık yapılan hatalar.",
    category: "Seyahat Acentası",
    href: "/blog/turizm-seyahat-acentasi-belgesi-nasil-alinir",
    imageUrl: "/blog/blog-seyahat-acentasi-belgesi.webp",
    imageAlt:
      "Seyahat acentası danışmanı müşterilere tur planı anlatırken, TÜRSAB belgesi sürecini temsil eder",
    datePublished: "2026-08-18",
    dateModified: "2026-08-18",
    keywords: [
      "turizm seyahat acentası belgesi nasıl alınır",
      "TÜRSAB belgesi nasıl alınır",
      "seyahat acentası nasıl kurulur",
      "İzmir seyahat acentası",
    ],
    metaDescription:
      "Turizm seyahat acentası belgesi nasıl alınır? TÜRSAB başvurusu, sıfırdan kuruluş veya devir seçenekleri ve İzmir adım adım rehber.",
    kind: "article",
    relatedHizmetHref: "/hizmetler/seyahat-acentasi-belgesi",
    relatedHizmetTitle: "Seyahat Acentası Belgesi",
    relatedSlugs: [
      "tursab-belgesi",
      "izmirde-tursab-seyahat-acentasi-almak",
      "acenta-acmak-icin-gerekli-evraklar-ve-maliyet",
    ],
  },
  {
    id: "tursab-acenta-almak",
    slug: "izmirde-tursab-seyahat-acentasi-almak",
    title:
      "İzmir'de TÜRSAB Seyahat Acentası Almak: Sıfırdan Kurmak mı, Devir Almak mı?",
    excerpt:
      "İzmir'de TÜRSAB belgesi almak maliyetli ve uzun sürebilir. Hazır acenta devralmanın süre avantajı, borç riski ve 4-6 haftalık resmi süreç.",
    category: "TÜRSAB",
    href: "/blog/izmirde-tursab-seyahat-acentasi-almak",
    imageUrl: "/blog/blog-tursab-devralma.webp",
    imageAlt:
      "İzmir'de seyahat acentası devir tesliminde anahtar ve evrak teslimi",
    datePublished: "2026-08-18",
    dateModified: "2026-08-18",
    keywords: [
      "TÜRSAB seyahat acentası almak",
      "İzmir TÜRSAB belgesi",
      "hazır acenta devralmak",
      "A grubu acenta satılık İzmir",
    ],
    metaDescription:
      "İzmir'de TÜRSAB seyahat acentası almak: sıfırdan kurmak mı devir almak mı? 4-6 haftalık süreç, borç riski ve Bakanlık onay adımları.",
    kind: "article",
    relatedHizmetHref: "/hizmetler/seyahat-acentasi-belgesi",
    relatedHizmetTitle: "Seyahat Acentası Belgesi",
    relatedSlugs: [
      "tursab-belgesi",
      "a-sinifi-seyahat-acentasi-belgesi-devredilir-mi",
      "turizm-seyahat-acentasi-belgesi-nasil-alinir",
    ],
  },
  {
    id: "tursab-belgesi",
    slug: "tursab-belgesi",
    title: "TÜRSAB Belgesi Nedir? 2026'da Nasıl Alınır?",
    excerpt:
      "TÜRSAB belgesi, seyahat acentası olarak yasal faaliyet göstermek için zorunludur. Üyelik, işletme belgesi, teminat ve İzmir başvuru süreci.",
    category: "TÜRSAB",
    href: "/blog/tursab-belgesi",
    imageUrl: "/blog/blog-tursab-belgesi.webp",
    imageAlt:
      "Seyahat acentası ofisinde duvarda asılı belgelendirme çerçevesi ve profesyonel resepsiyon",
    datePublished: "2026-08-18",
    dateModified: "2026-08-18",
    keywords: [
      "TÜRSAB belgesi",
      "TÜRSAB belgesi nasıl alınır",
      "TÜRSAB üyeliği",
      "TÜRSAB A grubu",
    ],
    metaDescription:
      "TÜRSAB belgesi nedir, 2026'da nasıl alınır? Üyelik, Kültür ve Turizm Bakanlığı işletme belgesi, teminat ve İzmir başvuru süreci.",
    kind: "article",
    relatedHizmetHref: "/hizmetler/seyahat-acentasi-belgesi",
    relatedHizmetTitle: "Seyahat Acentası Belgesi",
    relatedSlugs: [
      "izmirde-tursab-seyahat-acentasi-almak",
      "turizm-seyahat-acentasi-belgesi-nasil-alinir",
      "acenta-acmak-icin-gerekli-evraklar-ve-maliyet",
    ],
  },
  {
    id: "turizm-lisansi",
    slug: "turizm-lisansi",
    title: "Turizm Lisansı Nedir? Turizm İşletme Belgesi ile Farkı",
    excerpt:
      "Turizm lisansı günlük dilde Turizm İşletme Belgesi'ni ifade eder. Bakanlık belgesi, belediye ruhsatı ve turizm lisansı kavramlarının net ayrımı.",
    category: "Turizm Belgeleri",
    href: "/blog/turizm-lisansi",
    imageUrl: "/blog/blog-turizm-lisansi.webp",
    imageAlt:
      "İzmir'de turizm lisansı ve işletme belgesi sürecini temsil eden lüks otel lobisi",
    datePublished: "2026-08-18",
    dateModified: "2026-08-18",
    keywords: [
      "turizm lisansı",
      "turizm lisansı nedir",
      "turizm işletme belgesi",
      "otel lisansı",
    ],
    metaDescription:
      "Turizm lisansı nedir? Türkiye'de resmi adı Turizm İşletme Belgesi'dir. Belediye ruhsatı farkı, kimlerin alması gerektiği ve İzmir süreci.",
    kind: "article",
    relatedHizmetHref: "/hizmetler/turizm-isletme-belgesi",
    relatedHizmetTitle: "Turizm İşletme Belgesi",
    relatedSlugs: [
      "turizm-ruhsati-izmir",
      "bakanlik-ruhsati-izmir",
      "surdurulebilir-turizm-belgesi",
    ],
  },
  {
    id: "surdurulebilir-turizm-belgesi",
    slug: "surdurulebilir-turizm-belgesi",
    title: "Sürdürülebilir Turizm Belgesi Nedir? 2026 Zorunluluğu ve Aşamalar",
    excerpt:
      "Sürdürülebilir turizm belgesi (TGA-GSTC) konaklama tesisleri için zorunlu hale geldi. 1., 2. ve 3. aşama, denetim ve belgesiz kalmanın riskleri.",
    category: "Sürdürülebilir Turizm",
    href: "/blog/surdurulebilir-turizm-belgesi",
    imageUrl: "/blog/blog-surdurulebilir-turizm-belgesi.webp",
    imageAlt:
      "Ege'de zeytin ağaçları ve güneş enerjili butik otel bahçesi, sürdürülebilir turizm belgesini temsil eder",
    datePublished: "2026-08-18",
    dateModified: "2026-08-18",
    keywords: [
      "sürdürülebilir turizm belgesi",
      "sürdürülebilir turizm sertifikası",
      "TGA belgesi",
      "GSTC otel",
    ],
    metaDescription:
      "Sürdürülebilir turizm belgesi 2026: TGA ve GSTC uyumu, 3 aşamalı zorunluluk, denetim maddeleri ve belgesiz tesislerin riskleri.",
    kind: "article",
    relatedHizmetHref: "/hizmetler/surdurulebilir-turizm-programi-sertifikasi",
    relatedHizmetTitle: "Sürdürülebilir Turizm Programı Sertifikası",
    relatedSlugs: ["turizm-lisansi", "turizm-ruhsati-izmir"],
  },
  {
    id: "bakanlik-ruhsati-izmir",
    slug: "bakanlik-ruhsati-izmir",
    title: "Bakanlık Ruhsatı İzmir: Turizm İşletmeleri İçin 2026 Rehberi",
    excerpt:
      "Bakanlık ruhsatı İzmir'de Kültür ve Turizm Bakanlığı Turizm İşletme Belgesi'ni ifade eder. Karşıyaka ofisinden Çeşme-Alaçatı başvurularına yol haritası.",
    category: "İzmir Turizm",
    href: "/blog/bakanlik-ruhsati-izmir",
    imageUrl: "/blog/blog-bakanlik-ruhsati-izmir.webp",
    imageAlt:
      "İzmir'de resmi kurum binası ve Türk bayrağı, bakanlık ruhsatı başvuru sürecini temsil eder",
    datePublished: "2026-08-18",
    dateModified: "2026-08-18",
    keywords: [
      "bakanlık ruhsatı İzmir",
      "Kültür ve Turizm Bakanlığı ruhsatı",
      "İzmir turizm belgesi",
      "bakanlık belgeli otel İzmir",
    ],
    metaDescription:
      "Bakanlık ruhsatı İzmir 2026: Turizm İşletme Belgesi, İl Müdürlüğü süreci, belediye ruhsatı farkı ve OY Consultant Karşıyaka danışmanlığı.",
    kind: "article",
    relatedHizmetHref: "/hizmetler/turizm-isletme-belgesi",
    relatedHizmetTitle: "Turizm İşletme Belgesi",
    relatedSlugs: [
      "turizm-ruhsati-izmir",
      "izmir-il-kultur-ve-turizm-mudurlugu",
      "turizm-lisansi",
    ],
  },
  {
    id: "surdurulebilir-turizm",
    slug: "surdurulebilir-turizm",
    title:
      "2026 Sürdürülebilir Turizm Programı: Oteller İçin 3 Aşamalı Zorunlu Geçiş Rehberi",
    excerpt:
      "Konaklama tesisleri için TGA ve GSTC kriterlerine uyum süreci başladı. 1., 2. ve 3. Aşama sertifikasyon zorunluluğu, denetim maddeleri ve cezai yaptırımlar.",
    category: "Sürdürülebilir Turizm",
    href: "/hizmetler/surdurulebilir-turizm-programi-sertifikasi",
    imageUrl:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=500&fit=crop&auto=format",
    imageAlt: "Sürdürülebilir turizm sertifikası için çevre dostu otel mutfağı",
    datePublished: "2026-02-16",
    dateModified: "2026-08-18",
    keywords: ["sürdürülebilir turizm programı", "TGA", "GSTC"],
    metaDescription:
      "2026 Sürdürülebilir Turizm Programı: oteller için 3 aşamalı zorunlu geçiş, TGA ve GSTC kriterleri.",
    kind: "hizmet",
  },
  {
    id: "airbnb-yasasi",
    slug: "airbnb-yasasi",
    title:
      "Turizm Amaçlı Kiralama (Airbnb) Yasası: 2026 İzin Belgesi ve Ceza Rehberi",
    excerpt:
      "100 gün altı kiralama yapan mülk sahipleri için yasal zorunluluklar. Apartman onayı, e-Devlet başvurusu, kapı plaketi ve izinsiz kiralama cezaları.",
    category: "Turizm Amaçlı Kiralama",
    href: "/hizmetler/turizm-amacli-kiralama-konut-izin-belgesi",
    imageUrl:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=500&fit=crop&auto=format",
    imageAlt: "Kısa dönem kiralık daire salonu, turizm amaçlı kiralama belgesi",
    datePublished: "2026-02-16",
    dateModified: "2026-08-18",
    keywords: ["Airbnb yasası", "turizm amaçlı kiralama"],
    metaDescription:
      "Turizm amaçlı kiralama (Airbnb) yasası 2026: izin belgesi, 100 gün kuralı ve cezalar.",
    kind: "hizmet",
  },
  {
    id: "yatirim-tesvik",
    slug: "yatirim-tesvik",
    title:
      "Otel Yatırımlarında Devlet Desteği: 2026 Turizm Teşvik Belgesi ve Vergi Avantajları",
    excerpt:
      "KDV istisnası, gümrük vergisi muafiyeti ve SGK prim destekleri. Turizm Yatırım Belgesi ile 2026 bölgesel teşvik haritası.",
    category: "Turizm Yatırım Teşvikleri",
    href: "/hizmetler/turizm-tesvik-belgesi",
    imageUrl:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&auto=format",
    imageAlt: "Teşvik belgesi alan lüks otel binası",
    datePublished: "2026-02-16",
    dateModified: "2026-08-18",
    keywords: ["turizm teşvik belgesi", "otel yatırımı"],
    metaDescription:
      "Otel yatırımlarında 2026 turizm teşvik belgesi, KDV istisnası ve vergi avantajları.",
    kind: "hizmet",
  },
  {
    id: "isletme-devi",
    slug: "isletme-devi",
    title:
      'Turizm İşletme Belgesi Devri ve İsim Değişikliği: "30 Gün Kuralı" ve Yasal Süreç',
    excerpt:
      "Otel veya restoran devralırken işletme belgesinin iptal olmaması için noter satışı sonrası Bakanlık bildirimi, unvan değişikliği ve harçlar.",
    category: "Belge Devri",
    href: "/hizmetler/turizm-belgesi-isim-degisikligi-ve-belge-devi",
    imageUrl:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&h=500&fit=crop&auto=format",
    imageAlt: "Turizm belgesi devri için imzalanan resmi sözleşmeler",
    datePublished: "2026-02-16",
    dateModified: "2026-08-18",
    keywords: ["turizm belgesi devri", "30 gün kuralı"],
    metaDescription:
      "Turizm işletme belgesi devri ve isim değişikliği: 30 gün kuralı, evraklar ve yasal süreç.",
    kind: "hizmet",
  },
  {
    id: "gastronomi",
    slug: "gastronomi",
    title:
      "Restoranlar İçin Gastronomi Turizm Belgesi: 2026 Başvuru Şartları ve Ayrıcalıklar",
    excerpt:
      "İşletmenizi 1. Sınıf Lokanta statüsüne taşıyın. TAPDK kolaylığı, esnek çalışma saatleri ve nitelikli yabancı personel hakkı.",
    category: "Gastronomi",
    href: "/hizmetler/gastronomi-turizm-belgesi",
    imageUrl:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=500&fit=crop&auto=format",
    imageAlt: "Gastronomi turizm belgesi için restoran salonu",
    datePublished: "2026-02-16",
    dateModified: "2026-08-18",
    keywords: ["gastronomi turizm belgesi", "lokanta belgesi"],
    metaDescription:
      "Gastronomi turizm belgesi 2026 başvuru şartları, TAPDK ve restoran ayrıcalıkları.",
    kind: "hizmet",
  },
  {
    id: "saglik-turizmi-acenta",
    slug: "saglik-turizmi-acenta",
    title:
      "Seyahat Acentaları İçin Sağlık Turizmi Yetki Belgesi: TÜRSAB A Grubu Geçiş Süreci",
    excerpt:
      "Yabancı hasta getirmek isteyen acentalar için Aracı Kuruluş Yetki Belgesi. Teminat, personel ve Bakanlık onay adımları.",
    category: "Sağlık Turizmi",
    href: "/hizmetler/seyahat-acentasi-belgesi",
    imageUrl:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=500&fit=crop&auto=format",
    imageAlt: "Sağlık turizmi acentesi için seyahat planlaması",
    datePublished: "2026-02-16",
    dateModified: "2026-08-18",
    keywords: ["sağlık turizmi yetki belgesi", "TÜRSAB A grubu"],
    metaDescription:
      "Seyahat acentaları için sağlık turizmi yetki belgesi ve TÜRSAB A grubu geçiş süreci.",
    kind: "hizmet",
  },
  {
    id: "ozel-tesisler",
    slug: "ozel-tesisler",
    title:
      "Tarihi Yapılarda Butik Otelcilik: Özel Tesis Belgesi Başvuru ve Değerlendirme Kurulu",
    excerpt:
      "Yıldız standartlarına sığmayan tarihi konak, yalı ve taş binalar için Özel Tesis statüsü, restorasyon ve kurul sunumu.",
    category: "Özel Tesisler",
    href: "/hizmetler/ozel-tesis-turizm-belgesi",
    imageUrl:
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=500&fit=crop&auto=format",
    imageAlt: "Özel tesis turizm belgesi için tarihi butik otel",
    datePublished: "2026-02-16",
    dateModified: "2026-08-18",
    keywords: ["özel tesis belgesi", "butik otel belgesi"],
    metaDescription:
      "Tarihi yapılarda butik otelcilik: özel tesis belgesi başvurusu ve değerlendirme kurulu.",
    kind: "hizmet",
  },
  {
    id: "kismi-isletme",
    slug: "kismi-isletme",
    title:
      "Kısmi Turizm İşletme Belgesi: İnşaat Bitmeden Tesis Açma ve İşletme İzni",
    excerpt:
      "Büyük yatırımlarda tamamlanmış bölümleri erkenden faaliyete alma. Kısmi belge şartları, saha güvenliği ve yatırım belgesinden geçiş.",
    category: "Kısmi İşletme",
    href: "/hizmetler/kismi-turizm-isletme-belgesi",
    imageUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=500&fit=crop&auto=format",
    imageAlt: "Kısmi turizm işletme belgesi alan inşaat halindeki tesis",
    datePublished: "2026-02-16",
    dateModified: "2026-08-18",
    keywords: ["kısmi turizm işletme belgesi"],
    metaDescription:
      "Kısmi turizm işletme belgesi: inşaat bitmeden tesis açma ve işletme izni.",
    kind: "hizmet",
  },
  {
    id: "deniz-turizmi",
    slug: "deniz-turizmi",
    title:
      "Deniz Turizmi İşletme Belgesi: Ticari Yatlar ve Marinalar İçin 2026 Mevzuatı",
    excerpt:
      "Ticari yat, çekek yeri ve marinalar için zorunlu belge. Mavi Kart, transit log ve deniz turizmi araçları yönetmeliği.",
    category: "Deniz Turizmi",
    href: "/hizmetler/deniz-turizmi-isletme-belgesi",
    imageUrl:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=500&fit=crop&auto=format",
    imageAlt: "Deniz turizmi işletme belgesi için ticari yat ve marina",
    datePublished: "2026-02-16",
    dateModified: "2026-08-18",
    keywords: ["deniz turizmi işletme belgesi", "yat belgesi"],
    metaDescription:
      "Deniz turizmi işletme belgesi 2026: ticari yatlar, marinalar ve mevzuat.",
    kind: "hizmet",
  },
  {
    id: "basit-konaklama",
    slug: "basit-konaklama",
    title:
      "Belediye Ruhsatlı Oteller İçin Zorunlu Geçiş: Basit Konaklama Tesisi Belgesi",
    excerpt:
      "Yalnızca işyeri açma ruhsatı ile çalışan otel ve pansiyonların Bakanlık denetimine geçişi, kapasite raporu ve kapatma cezası riski.",
    category: "Basit Konaklama",
    href: "/hizmetler/basit-konaklama-tesis-belgesi",
    imageUrl:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&auto=format",
    imageAlt: "Basit konaklama tesis belgesi için pansiyon binası",
    datePublished: "2026-02-16",
    dateModified: "2026-08-18",
    keywords: ["basit konaklama tesis belgesi", "belediye belgeli otel"],
    metaDescription:
      "Belediye ruhsatlı oteller için basit konaklama tesis belgesi zorunlu geçiş rehberi.",
    kind: "hizmet",
  },
];

export function getArticlePosts(): ArticlePost[] {
  return BLOG_POSTS.flatMap((post) => {
    const article = ARTICLES[post.id];
    if (post.kind !== "article" || !article) return [];
    return [
      {
        ...post,
        kind: "article" as const,
        blocks: article.blocks,
        faqs: article.faqs,
      },
    ];
  });
}

export function getArticleBySlug(slug: string): ArticlePost | undefined {
  return getArticlePosts().find((post) => post.slug === slug);
}

export function getRelatedArticles(post: ArticlePost): BlogPost[] {
  if (!post.relatedSlugs?.length) return [];
  return post.relatedSlugs
    .map((slug) => BLOG_POSTS.find((item) => item.slug === slug))
    .filter((item): item is BlogPost => Boolean(item));
}

export function articleAbsoluteUrl(post: Pick<BlogPost, "href">) {
  return `${SITE_URL}${post.href}`;
}
