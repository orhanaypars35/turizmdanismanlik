/**
 * Blog yazıları listesi
 * Her kart "Devamını oku" ile ilgili /hizmetler sayfasına yönlendirir.
 */
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  href: string;
  imageUrl: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "surdurulebilir-turizm",
    title:
      "2026 Sürdürülebilir Turizm Programı: Oteller İçin 3 Aşamalı Zorunlu Geçiş Rehberi",
    excerpt:
      "Konaklama tesisleri için TGA ve GSTC kriterlerine uyum süreci başladı. 1., 2. ve 3. Aşama sertifikasyon zorunluluğu, denetim maddeleri, belge almamanın cezai yaptırımları ve Bakanlık süreleri hakkında kritik bilgiler.",
    category: "Sürdürülebilir Turizm",
    href: "/hizmetler/surdurulebilir-turizm-programi-sertifikasi",
    imageUrl:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=500&fit=crop&auto=format",
  },
  {
    id: "airbnb-yasasi",
    title:
      "Turizm Amaçlı Kiralama (Airbnb) Yasası: 2026 İzin Belgesi ve Ceza Rehberi",
    excerpt:
      "100 gün altı kiralama yapan mülk sahipleri için yasal zorunluluklar netleşti. Apartman sakinlerinden onay alma süreci, e-Devlet başvurusu, kapı plaketi şartları ve izinsiz kiralama yapanlara uygulanan yüksek para cezalarından korunma yolları.",
    category: "Turizm Amaçlı Kiralama",
    href: "/hizmetler/turizm-amacli-kiralama-konut-izin-belgesi",
    imageUrl:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=500&fit=crop&auto=format",
  },
  {
    id: "yatirim-tesvik",
    title:
      "Otel Yatırımlarında Devlet Desteği: 2026 Turizm Teşvik Belgesi ve Vergi Avantajları",
    excerpt:
      "Yatırım maliyetlerinizi düşüren KDV istisnası, gümrük vergisi muafiyeti ve SGK prim desteklerini keşfedin. Turizm Yatırım Belgesi ile 2026 bölgesel teşvik haritasından yararlanma şartları ve finansal geri dönüş analizi.",
    category: "Turizm Yatırım Teşvikleri",
    href: "/hizmetler/turizm-tesvik-belgesi",
    imageUrl:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&auto=format",
  },
  {
    id: "isletme-devi",
    title:
      'Turizm İşletme Belgesi Devri ve İsim Değişikliği: "30 Gün Kuralı" ve Yasal Süreç',
    excerpt:
      "Otel veya restoran devralırken işletme belgenizin iptal olmaması için yapmanız gerekenler. Noter satışı sonrası Bakanlık bildirim süresi, unvan değişikliği evrakları, devir harçları ve eski borç sorgulama işlemleri hakkında hayati uyarılar.",
    category: "Belge Devri",
    href: "/hizmetler/turizm-belgesi-isim-degisikligi-ve-belge-devi",
    imageUrl:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&h=500&fit=crop&auto=format",
  },
  {
    id: "gastronomi",
    title:
      "Restoranlar İçin Gastronomi Turizm Belgesi: 2026 Başvuru Şartları ve Ayrıcalıklar",
    excerpt:
      'İşletmenizi "1. Sınıf Lokanta" statüsüne taşıyın. İçki ruhsatı (TAPDK) alım kolaylığı, esnek çalışma saatleri, nitelikli yabancı personel çalıştırma hakkı ve Kültür ve Turizm Bakanlığı denetim kriterleri.',
    category: "Gastronomi",
    href: "/hizmetler/gastronomi-turizm-belgesi",
    imageUrl:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=500&fit=crop&auto=format",
  },
  {
    id: "saglik-turizmi-acenta",
    title:
      "Seyahat Acentaları İçin Sağlık Turizmi Yetki Belgesi: TÜRSAB A Grubu Geçiş Süreci",
    excerpt:
      'Sağlık turizmi teşviklerinden yararlanmak ve yabancı hasta getirmek isteyen acentalar için "Aracı Kuruluş Yetki Belgesi" alma rehberi. Teminat tutarları, zorunlu personel istihdamı ve Bakanlık onaylı başvuru adımları.',
    category: "Sağlık Turizmi",
    href: "/hizmetler/seyahat-acentasi-belgesi",
    imageUrl:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=500&fit=crop&auto=format",
  },
  {
    id: "ozel-tesisler",
    title:
      "Tarihi Yapılarda Butik Otelcilik: Özel Tesis Belgesi Başvuru ve Değerlendirme Kurulu",
    excerpt:
      'Yıldız standartlarına sığmayan tarihi konak, yalı ve taş binalar için "Özel Tesis" statüsü kazanma yolları. Restorasyon süreci, mimari gereklilikler, işletme konsepti ve Bakanlık Değerlendirme Kurulu sunum kriterleri.',
    category: "Özel Tesisler",
    href: "/hizmetler/ozel-tesis-turizm-belgesi",
    imageUrl:
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=500&fit=crop&auto=format",
  },
  {
    id: "kismi-isletme",
    title:
      "Kısmi Turizm İşletme Belgesi: İnşaat Bitmeden Tesis Açma ve İşletme İzni",
    excerpt:
      "Büyük turizm yatırımlarında tesisin tamamlanmış bölümlerini erkenden faaliyete geçirme imkanı. Kısmi işletme belgesi alma şartları, inşaat sahası güvenliği, müşteri kabul prosedürleri ve yatırım belgesinden geçiş süreci.",
    category: "Kısmi İşletme",
    href: "/hizmetler/kismi-turizm-isletme-belgesi",
    imageUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=500&fit=crop&auto=format",
  },
  {
    id: "deniz-turizmi",
    title:
      "Deniz Turizmi İşletme Belgesi: Ticari Yatlar ve Marinalar İçin 2026 Mevzuatı",
    excerpt:
      "Ticari yat işletmeciliği (charter), çekek yerleri ve marinalar için zorunlu işletme belgesi şartları. Mavi Kart atık yönetimi entegrasyonu, transit log vize işlemleri ve deniz turizmi araçları yönetmeliği detayları.",
    category: "Deniz Turizmi",
    href: "/hizmetler/deniz-turizmi-isletme-belgesi",
    imageUrl:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=500&fit=crop&auto=format",
  },
  {
    id: "basit-konaklama",
    title:
      "Belediye Ruhsatlı Oteller İçin Zorunlu Geçiş: Basit Konaklama Tesisi Belgesi",
    excerpt:
      "Sadece işyeri açma ve çalışma ruhsatı ile faaliyet gösteren otel ve pansiyonların Bakanlık denetimine geçiş zorunluluğu. Kapatma cezası almamak için yapılması gereken teknik düzenlemeler, kapasite raporu ve başvuru evrakları.",
    category: "Basit Konaklama",
    href: "/hizmetler/basit-konaklama-tesis-belgesi",
    imageUrl:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&auto=format",
  },
];
