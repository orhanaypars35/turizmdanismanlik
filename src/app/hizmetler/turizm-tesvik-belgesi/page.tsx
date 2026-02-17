import type { Metadata } from "next";
import {
  HizmetBreadcrumb,
  HizmetCTASection,
  HizmetSection,
  HizmetList,
  HizmetListItem,
} from "@/components/HizmetPageLayout";

const siteUrl = "https://oyconsultant.com";
const slug = "turizm-tesvik-belgesi";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Turizm Teşvik Belgesi 2026 Rehberi | OY Consultant",
  description:
    "Turizm yatırımlarınızda %100'e varan vergi indirimleri ve hibe fırsatları. 2026 Turizm Teşvik Sistemi, KDV istisnası ve başvuru rehberi.",
  keywords: [
    "turizm teşvik belgesi",
    "yatırım teşviki",
    "KDV istisnası",
    "vergi indirimi",
    "E-TUYS",
  ],
  openGraph: {
    title: "Turizm Teşvik Belgesi | OY Consultant",
    description: "Turizm Teşvik Belgesi avantajları ve E-TUYS başvuru süreci.",
    url: `/hizmetler/${slug}`,
    siteName: "OY Consultant | Turizm Danışmanlık",
    locale: "tr_TR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Turizm Teşvik Belgesi | OY Consultant",
    description: "2026 Turizm Teşvik Belgesi ve vergi avantajları rehberi.",
  },
  alternates: { canonical: `/hizmetler/${slug}` },
};

export default function TurizmTesvikBelgesiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Turizm Teşvik Belgesi Nedir?",
    description: "Turizm Teşvik Belgesi avantajları ve başvuru süreci hakkında bilgi.",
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
          <HizmetBreadcrumb pageTitle="Turizm Teşvik Belgesi" />
          <header className="mb-10">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight tracking-tight">
              Turizm Teşvik Belgesi Nedir?
            </h1>
            <p className="mt-3 text-slate-600 text-lg leading-relaxed">
              2026 vergi indirimleri, KDV istisnası ve başvuru süreci hakkında bilgiler.
            </p>
          </header>

          <div className="space-y-8 sm:space-y-10">
            <HizmetSection>
              <p className="text-slate-700 leading-relaxed">
                <strong className="text-slate-900">Turizm Teşvik Belgesi</strong>, Sanayi ve Teknoloji Bakanlığı
                tarafından verilen ve turizm yatırımlarının devlet desteklerinden yararlanmasını sağlayan en güçlü
                finansal araçtır. Turizm Bakanlığı&apos;ndan alınan &quot;Yatırım Belgesi&quot;nin ardından başvurulan bu
                teşvik sistemi, 2026 ekonomik koşullarında yatırımın geri dönüş süresini (ROI) yarı yarıya kısaltan
                avantajlar sunmaktadır.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Yatırımcıya Sağlanan Somut Avantajlar</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Teşvik belgesi, projenizin bulunduğu bölgeye (1. Bölge - 6. Bölge) göre değişmekle birlikte şu temel
                destekleri sağlar:
              </p>
              <HizmetList>
                <HizmetListItem>
                  <strong className="text-slate-900">KDV İstisnası:</strong> İnşaat malzemeleri, makine ve teçhizat
                  alımlarında %20 KDV ödemezsiniz.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Gümrük Vergisi Muafiyeti:</strong> Yurt dışından ithal edilecek
                  otel ekipmanları için gümrük vergisi sıfırlanır.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Vergi İndirimi:</strong> İşletme döneminde elde edeceğiniz kardan
                  ödemeniz gereken Kurumlar Vergisi, yatırım maliyeti karşılanana kadar %80&apos;e varan oranlarda
                  indirimli ödenir.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">SGK Prim Desteği:</strong> İstihdam edeceğiniz personelin SGK
                  işveren hissesi, 10 yıla kadar devlet tarafından karşılanır.
                </HizmetListItem>
              </HizmetList>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">2026 Vizyonu: Yeşil ve Akıllı Yatırımlar</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Yeni teşvik sisteminde, standart bir otel inşaatından ziyade;{" "}
                <strong className="text-slate-900">Sürdürülebilir Turizm</strong> kriterlerine uygun, enerji
                verimliliği yüksek ve dijital altyapısı güçlü projelere &quot;Öncelikli Yatırım&quot; statüsü
                verilmektedir. Bu statü, İstanbul veya İzmir gibi gelişmiş bölgelerde yatırım yapsanız dahi, sanki
                kalkınmada öncelikli yörede (5. veya 6. Bölge) yatırım yapıyormuşçasına yüksek teşvik oranlarından
                yararlanmanızı sağlar.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Başvuru Ön Koşulu</h2>
              <p className="text-slate-700 leading-relaxed">
                Teşvik Belgesi alabilmek için ilk şart, Kültür ve Turizm Bakanlığı&apos;ndan alınmış geçerli bir{" "}
                <strong className="text-slate-900">Turizm Yatırım Belgesi</strong>&apos;dir. Bu belge olmadan teşvik
                sistemi (E-TUYS) üzerinden başvuru yapılamaz. OY Consultant olarak, projenizin fizibilitesini hazırlıyor,
                E-TUYS sistemi üzerinden teşvik başvurunuzu yapıyor ve yatırım tamamlama vizesine kadar tüm süreci
                finansal açıdan en karlı çıkacağınız şekilde yönetiyoruz.
              </p>
            </HizmetSection>
          </div>

          <HizmetCTASection />
        </div>
      </article>
    </>
  );
}
