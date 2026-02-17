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
const slug = "turizm-yatirim-belgesi";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Turizm Yatırım Belgesi Nedir? 2026 Başvuru Rehberi | OY Consultant",
  description:
    "Turizm Yatırım Belgesi ile projenize devlet teşvikleri kazandırın. 2026 yatırım teşvik şartları, KDV istisnası ve başvuru süreci rehberi.",
  keywords: [
    "turizm yatırım belgesi",
    "yatırım teşviki",
    "turizm teşvik",
    "KDV istisnası",
  ],
  openGraph: {
    title: "Turizm Yatırım Belgesi Nedir? | OY Consultant",
    description: "Turizm Yatırım Belgesi başvuru süreci ve teşvik avantajları.",
    url: `/hizmetler/${slug}`,
    siteName: "OY Consultant | Turizm Danışmanlık",
    locale: "tr_TR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Turizm Yatırım Belgesi | OY Consultant",
    description: "2026 Turizm Yatırım Belgesi ve teşvik rehberi.",
  },
  alternates: { canonical: `/hizmetler/${slug}` },
};

export default function TurizmYatirimBelgesiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Turizm Yatırım Belgesi Nedir? 2026 Başvuru Rehberi",
    description: "Turizm Yatırım Belgesi başvuru şartları ve teşvik avantajları hakkında bilgi.",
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
          <HizmetBreadcrumb pageTitle="Turizm Yatırım Belgesi" />
          <header className="mb-10">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight tracking-tight">
              Turizm Yatırım Belgesi Nedir?
            </h1>
            <p className="mt-3 text-slate-600 text-lg leading-relaxed">
              2026 başvuru şartları, teşvik avantajları ve süreç hakkında ihtiyacınız olan tüm bilgiler.
            </p>
          </header>

          <div className="space-y-8 sm:space-y-10">
            <HizmetSection>
              <p className="text-slate-700 leading-relaxed">
                <strong className="text-slate-900">Turizm Yatırım Belgesi</strong>, turizm sektöründe henüz faaliyete
                geçmemiş, inşaat veya tadilat aşamasındaki tesisler için Kültür ve Turizm Bakanlığı tarafından verilen bir
                ön izin ve statü belgesidir. 2026 yılı ekonomik konjonktüründe bu belge, projenizin sadece yasal bir
                zemine oturmasını sağlamakla kalmaz, aynı zamanda maliyetlerinizi düşürecek çok ciddi devlet desteklerine
                erişiminizi mümkün kılar.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Neden Yatırım Belgesi Almalısınız?</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Yatırım aşamasında bu belgeye sahip olmak, projenizin finansman yapısını doğrudan etkileyen avantajlar
                sunar:
              </p>
              <HizmetList>
                <HizmetListItem>
                  <strong className="text-slate-900">Yatırım Teşvik Belgesi Erişimi:</strong> Sanayi ve Teknoloji
                  Bakanlığı&apos;ndan alınacak teşvik belgesinin ön şartıdır.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Vergi ve Harç Muafiyetleri:</strong> İnşaat sürecinde KDV istisnası,
                  gümrük vergisi muafiyeti ve harç istisnalarından yararlanma imkanı.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Faiz ve Sigorta Desteği:</strong> Yatırım kredilerinde faiz indirimi
                  ve işletme döneminde SGK işveren hissesi desteği.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Arazi Tahsisi:</strong> Kamu arazileri üzerinde turizm yatırımı
                  yapma hakkı (Tahsisli araziler için zorunludur).
                </HizmetListItem>
              </HizmetList>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">2026 Başvuru ve Süreç Kriterleri</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Bakanlık, 2026 vizyonu çerçevesinde &quot;hayali projeler&quot; yerine, tamamlanabilir ve sürdürülebilir
                projelere öncelik vermektedir. Başvuru dosyasında şu detaylar kritik önem taşır:
              </p>
              <HizmetOrderedList>
                <HizmetOrderedItem num={1}>
                  <strong className="text-slate-900">Mimari Rapor ve Vaziyet Planı:</strong> Tesisin türüne (Otel, Tatil
                  Köyü vb.) uygun, yönetmelik standartlarını karşılayan detaylı mimari çizimler.
                </HizmetOrderedItem>
                <HizmetOrderedItem num={2}>
                  <strong className="text-slate-900">Fizibilite Raporu:</strong> Yatırımın geri dönüş süresi ve bölge
                  turizmine katkısını anlatan ekonomik analiz.
                </HizmetOrderedItem>
                <HizmetOrderedItem num={3}>
                  <strong className="text-slate-900">Süre Yönetimi:</strong> Yatırım Belgesi süreli bir belgedir. İnşaatın
                  belirtilen sürede bitirilip Turizm İşletme Belgesi&apos;ne geçiş yapılması taahhüt edilir.
                </HizmetOrderedItem>
              </HizmetOrderedList>
              <p className="mt-6 text-slate-700 leading-relaxed">
                OY Consultant olarak, projenizin henüz kağıt üzerindeyken doğru kurgulanması ve maksimum teşvikten
                yararlanabilmeniz için teknik danışmanlık hizmeti sunuyoruz.
              </p>
            </HizmetSection>
          </div>

          <HizmetCTASection />
        </div>
      </article>
    </>
  );
}
