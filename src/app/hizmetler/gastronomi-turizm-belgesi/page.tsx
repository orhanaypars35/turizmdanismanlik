import type { Metadata } from "next";
import {
  HizmetBreadcrumb,
  HizmetCTASection,
  HizmetSection,
  HizmetList,
  HizmetListItem,
  HizmetOrderedList,
  HizmetOrderedItem,
} from "@/components/HizmetPageLayout";

const siteUrl = "https://oyconsultant.com";
const slug = "gastronomi-turizm-belgesi";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Gastronomi Turizm Belgesi Nedir? 2026 Başvuru Rehberi | OY Consultant",
  description:
    "Gastronomi Turizm Belgesi ile işletmenizi ayrıcalıklı kılın. 2026 başvuru kriterleri, avantajları ve süreç yönetimi hakkında uzman desteği alın.",
  keywords: [
    "gastronomi turizm belgesi",
    "gastronomi belgesi",
    "1. sınıf restoran",
    "turizm belgeli restoran",
    "TGA gastronomi",
  ],
  openGraph: {
    title: "Gastronomi Turizm Belgesi Nedir? | OY Consultant",
    description: "Gastronomi Turizm Belgesi başvuru süreci ve avantajları. Uzman danışmanlık.",
    url: `/hizmetler/${slug}`,
    siteName: "OY Consultant | Turizm Danışmanlık",
    locale: "tr_TR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gastronomi Turizm Belgesi | OY Consultant",
    description: "2026 Gastronomi Turizm Belgesi başvuru rehberi.",
  },
  alternates: { canonical: `/hizmetler/${slug}` },
};

export default function GastronomiTurizmBelgesiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Gastronomi Turizm Belgesi Nedir? 2026 Başvuru Rehberi",
    description: "Gastronomi Turizm Belgesi başvuru şartları ve avantajları hakkında bilgi.",
    author: { "@type": "Organization", name: "OY Consultant", url: siteUrl },
    publisher: { "@type": "Organization", name: "OY Consultant", url: siteUrl },
    datePublished: "2026-02-16",
    dateModified: "2026-02-16",
    mainEntityOfPage: { "@type": "WebPage", "@id": `${siteUrl}/hizmetler/${slug}` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="bg-slate-50/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <HizmetBreadcrumb pageTitle="Gastronomi Turizm Belgesi" />
          <header className="mb-10">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight tracking-tight">
              Gastronomi Turizm Belgesi Nedir?
            </h1>
            <p className="mt-3 text-slate-600 text-lg leading-relaxed">
              2026 başvuru kriterleri, avantajlar ve süreç hakkında ihtiyacınız olan tüm bilgiler.
            </p>
          </header>

          <div className="space-y-8 sm:space-y-10">
            <HizmetSection>
              <p className="text-slate-700 leading-relaxed">
                <strong className="text-slate-900">Gastronomi Turizm Belgesi</strong>, Kültür ve Turizm Bakanlığı
                tarafından verilen ve belirli bir mutfak kültürünü, yöresel lezzetleri veya dünya mutfaklarını yüksek
                standartlarda sunan işletmelere tahsis edilen özel bir turizm işletme belgesidir. 2026 yılı itibarıyla bu
                belge, sadece bir ruhsat değil, işletmenin kalitesini, hijyen standartlarını ve hizmet sunumundaki
                ustalığını tescilleyen bir marka değeri göstergesidir.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Sıradan Bir Restorandan Farkı Nedir?</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Her restoran bu belgeyi alamaz. Gastronomi tesisi statüsü kazanabilmek için işletmenin, sadece karın
                doyurulan bir yer değil, bir deneyim merkezi olması beklenir. Bakanlık denetimlerinde şu kriterler ön
                plana çıkar:
              </p>
              <HizmetList>
                <HizmetListItem>
                  <strong className="text-slate-900">Menü Nitelikleri:</strong> Türk mutfağını veya spesifik bir dünya
                  mutfağını (İtalyan, Fransız, Uzak Doğu vb.) özgün reçetelerle sunmak.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Sunum ve Servis:</strong> Yüksek kalitede servis ekipmanları,
                  nitelikli personel ve profesyonel sunum teknikleri.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Mekan Tasarımı:</strong> Mimari bütünlük, konfor, ambiyans ve
                  sanatsal dekorasyon öğeleri.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Yerellik ve Sürdürülebilirlik:</strong> Coğrafi işaretli ürün
                  kullanımına ve atıksız mutfak prensiplerine verilen önem.
                </HizmetListItem>
              </HizmetList>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">İşletmenize Sağlayacağı Stratejik Avantajlar</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Gastronomi Turizm Belgesi, işletmenizi yasal ve ticari anlamda rakiplerinizden ayırır:
              </p>
              <HizmetList>
                <HizmetListItem>
                  <strong className="text-slate-900">TAPDK ve İçki Ruhsatı Kolaylığı:</strong> Turizm belgeli tesisler,
                  belediye ruhsatlı yerlere göre alkollü içki satışı ve servisi konusunda daha geniş haklara sahiptir.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Açık Kalma Süreleri:</strong> Çalışma saatleri konusunda belediye
                  kısıtlamalarından ziyade, turizm mevzuatının sağladığı esneklikten yararlanılır.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Turist Yönlendirmesi:</strong> Seyahat acenteleri ve tur operatörleri,
                  gruplarını ağırlamak için öncelikli olarak Bakanlık belgeli Gastronomi Tesislerini tercih eder.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Enerji ve Teşvikler:</strong> Elektrik faturalarında indirimli
                  tarifeler ve KOSGEB/Bakanlık destekli hibe programlarına erişim imkanı sağlar.
                </HizmetListItem>
              </HizmetList>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">2026 Vizyonu: Sürdürülebilir Gastronomi</h2>
              <p className="text-slate-700 leading-relaxed">
                Güncel mevzuatta en dikkat çeken değişiklik, &quot;Sürdürülebilir Turizm Programı&quot; entegrasyonudur.
                2026 yılında Gastronomi Belgesi almak isteyen işletmelerin; enerji verimliliği, gıda israfının önlenmesi
                ve yerel üreticinin desteklenmesi gibi konularda somut adımlar atması beklenmektedir. TGA (Türkiye Turizm
                Tanıtım ve Geliştirme Ajansı) kriterlerine uyum, belgelendirme sürecinin ayrılmaz bir parçası haline
                gelmiştir.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Başvuru ve Değerlendirme Süreci</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Süreç, evrak tesliminden öte, işletmenin konseptinin Bakanlığa doğru anlatılmasını gerektirir:
              </p>
              <HizmetOrderedList>
                <HizmetOrderedItem num={1}>
                  <strong className="text-slate-900">Ön İnceleme ve Konsept Belirleme:</strong> İşletmenin Gastronomi
                  Tesisi mi yoksa 1. Sınıf Lokanta mı olacağının stratejik planlaması.
                </HizmetOrderedItem>
                <HizmetOrderedItem num={2}>
                  <strong className="text-slate-900">Fiziki Denetim Hazırlığı:</strong> Mutfak, servis alanları, personel
                  kıyafetleri ve menü içeriklerinin yönetmeliğe uygun hale getirilmesi.
                </HizmetOrderedItem>
                <HizmetOrderedItem num={3}>
                  <strong className="text-slate-900">Bakanlık Denetimi:</strong> Kontrolörler tarafından yapılan puanlama
                  esaslı yerinde inceleme.
                </HizmetOrderedItem>
              </HizmetOrderedList>
              <p className="mt-6 text-slate-700 leading-relaxed">
                OY Consultant olarak, menü planlamasından mimari gerekliliklere kadar tüm süreci sizin adınıza yönetiyoruz.
              </p>
            </HizmetSection>
          </div>

          <HizmetCTASection />
        </div>
      </article>
    </>
  );
}
