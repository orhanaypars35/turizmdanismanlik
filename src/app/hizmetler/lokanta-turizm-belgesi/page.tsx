import type { Metadata } from "next";
import {
  HizmetBreadcrumb,
  HizmetCTASection,
  HizmetSection,
  HizmetList,
  HizmetListItem,
} from "@/components/HizmetPageLayout";

const siteUrl = "https://oyconsultant.com";
const slug = "lokanta-turizm-belgesi";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Lokanta Turizm Belgesi (1. Sınıf Lokanta) 2026 Rehberi | OY Consultant",
  description:
    "1. Sınıf Lokanta Turizm Belgesi alma şartları. 2026 mevzuatına göre içki ruhsatı, kapanış saati avantajları ve başvuru süreci.",
  keywords: [
    "lokanta turizm belgesi",
    "1. sınıf lokanta",
    "restoran turizm belgesi",
    "içki ruhsatı",
  ],
  openGraph: {
    title: "Lokanta Turizm Belgesi | OY Consultant",
    description: "1. Sınıf Lokanta Turizm Belgesi başvuru süreci ve avantajları.",
    url: `/hizmetler/${slug}`,
    siteName: "OY Consultant | Turizm Danışmanlık",
    locale: "tr_TR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lokanta Turizm Belgesi | OY Consultant",
    description: "2026 Lokanta Turizm Belgesi başvuru rehberi.",
  },
  alternates: { canonical: `/hizmetler/${slug}` },
};

export default function LokantaTurizmBelgesiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Lokanta Turizm Belgesi (1. Sınıf Lokanta) Nedir?",
    description: "Lokanta Turizm Belgesi başvuru şartları ve avantajları hakkında bilgi.",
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
          <HizmetBreadcrumb pageTitle="Lokanta Turizm Belgesi" />
          <header className="mb-10">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight tracking-tight">
              Lokanta Turizm Belgesi (1. Sınıf Lokanta) Nedir?
            </h1>
            <p className="mt-3 text-slate-600 text-lg leading-relaxed">
              2026 başvuru kriterleri, içki ruhsatı ve avantajlar hakkında bilgiler.
            </p>
          </header>

          <div className="space-y-8 sm:space-y-10">
            <HizmetSection>
              <p className="text-slate-700 leading-relaxed">
                <strong className="text-slate-900">Lokanta Turizm Belgesi</strong>, belediye ruhsatıyla çalışan standart
                restoranlardan ayrışarak; hizmet kalitesi, personel niteliği ve fiziki donanımıyla üst segmentte yer alan
                işletmelere Kültür ve Turizm Bakanlığı tarafından verilen statü belgesidir. 2026 yılında yeme-içme
                sektöründe rekabet artarken, bu belgeye sahip olmak özellikle alkollü işletmeler için yasal bir kalkan
                görevi görmektedir.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Belediye Ruhsatına Göre Avantajları Nelerdir?</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Sıradan bir lokanta yerine &quot;Turizm Belgeli Lokanta&quot; olmanın ticari getirileri şunlardır:
              </p>
              <HizmetList>
                <HizmetListItem>
                  <strong className="text-slate-900">İçki Ruhsatı (TAPDK) Garantisi:</strong> Okul veya cami mesafe
                  şartları gibi konularda, turizm belgeli tesisler belediye belgeli yerlere göre daha esnek bir yasal
                  zemine sahiptir.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Çalışma Saatleri:</strong> Kapanış saatleri konusunda belediye
                  encümen kararlarından ziyade, valilik ve turizm mevzuatı esas alınır; bu da gece geç saatlere kadar
                  hizmet verme imkanı sağlar.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Müşteri Portföyü:</strong> Seyahat acenteleri, tur gruplarını yemekli
                  ağırlamalarında yasal zorunluluk gereği öncelikle Bakanlık belgeli tesisleri tercih eder.
                </HizmetListItem>
              </HizmetList>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">2026 Başvuru Kriterleri</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Bakanlık, 1. Sınıf Lokanta başvurularında sadece lezzete değil, altyapıya bakar:
              </p>
              <HizmetList>
                <HizmetListItem>
                  <strong className="text-slate-900">Fiziki Şartlar:</strong> Kadın-erkek ayrı ve engelli kullanımına
                  uygun modern tuvaletler, havalandırma (koku önleyici) sistemleri ve profesyonel mutfak düzeni.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Personel:</strong> Servis personelinin mesleki yeterlilik belgesine
                  sahip olması ve en az bir yabancı dil bilen personel istihdamı.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Menü ve Sunum:</strong> Menülerin Türkçe ve en az bir yabancı dilde
                  hazırlanmış olması, fiyat tarifelerinin onaylı olması.
                </HizmetListItem>
              </HizmetList>
              <p className="mt-6 text-slate-700 leading-relaxed">
                OY Consultant olarak, mekanınızın projelendirilmesinden denetim gününe kadar tüm süreci yönetiyor;
                işletmenizi bürokratik engellere takılmadan turizm ligine taşıyoruz.
              </p>
            </HizmetSection>
          </div>

          <HizmetCTASection />
        </div>
      </article>
    </>
  );
}
