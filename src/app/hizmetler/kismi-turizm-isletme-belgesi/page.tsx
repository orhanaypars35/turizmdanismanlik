import type { Metadata } from "next";
import {
  HizmetBreadcrumb,
  HizmetCTASection,
  HizmetSection,
  HizmetList,
  HizmetListItem,
} from "@/components/HizmetPageLayout";

const siteUrl = "https://oyconsultant.com";
const slug = "kismi-turizm-isletme-belgesi";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Kısmi Turizm İşletme Belgesi Nedir? 2026 Başvuru Rehberi | OY Consultant",
  description:
    "Tesisinizi etap etap açın, kazanmaya erken başlayın. Kısmi Turizm İşletme Belgesi nedir? 2026 başvuru şartları ve avantajları.",
  keywords: [
    "kısmi turizm işletme belgesi",
    "kısmi belge",
    "etap işletme",
    "turizm belgesi",
  ],
  openGraph: {
    title: "Kısmi Turizm İşletme Belgesi Nedir? | OY Consultant",
    description: "Kısmi Turizm İşletme Belgesi başvuru süreci ve avantajları.",
    url: `/hizmetler/${slug}`,
    siteName: "OY Consultant | Turizm Danışmanlık",
    locale: "tr_TR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kısmi Turizm İşletme Belgesi | OY Consultant",
    description: "2026 Kısmi Turizm İşletme Belgesi başvuru rehberi.",
  },
  alternates: { canonical: `/hizmetler/${slug}` },
};

export default function KismiTurizmIsletmeBelgesiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Kısmi Turizm İşletme Belgesi Nedir? 2026 Başvuru Rehberi",
    description: "Kısmi Turizm İşletme Belgesi başvuru şartları ve avantajları hakkında bilgi.",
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
          <HizmetBreadcrumb pageTitle="Kısmi Turizm İşletme Belgesi" />
          <header className="mb-10">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight tracking-tight">
              Kısmi Turizm İşletme Belgesi Nedir?
            </h1>
            <p className="mt-3 text-slate-600 text-lg leading-relaxed">
              2026 başvuru şartları, avantajlar ve süreç hakkında ihtiyacınız olan tüm bilgiler.
            </p>
          </header>

          <div className="space-y-8 sm:space-y-10">
            <HizmetSection>
              <p className="text-slate-700 leading-relaxed">
                <strong className="text-slate-900">Kısmi Turizm İşletme Belgesi</strong>, inşaat veya renovasyon süreci
                devam eden büyük ölçekli turizm yatırımlarında; tamamlanmış ve hizmete hazır olan bölümlerin (örneğin bir
                blok, restoran veya SPA merkezi) yasal olarak faaliyete geçmesini sağlayan ruhsattır. Bu belge, 2026
                yılında nakit akışını erken başlatmak isteyen yatırımcılar için en stratejik çözümdür.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Hangi Durumlarda Tercih Edilir?</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Bu belge, tesisin tamamının bitmesini beklemeden ticari faaliyete izin verir, ancak güvenlik ve konfor
                şarttır:
              </p>
              <HizmetList>
                <HizmetListItem>
                  <strong className="text-slate-900">Büyük Tatil Köyleri ve Oteller:</strong> A ve B bloğu bitmiş, C
                  bloğu inşaat halindeki tesisler.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Karma Projeler:</strong> Konaklama üniteleri hazır olup, kongre
                  merkezi veya ek tesisleri yapım aşamasında olan yatırımlar.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Sezonu Kaçırmamak İçin:</strong> Tesisin ana fonksiyonlarının
                  (yatak odaları, mutfak, lobi) tamamlandığı durumlarda sezon açılışını yakalamak için.
                </HizmetListItem>
              </HizmetList>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Belgeyi Almanın Kritik Şartları</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Bakanlık, misafir güvenliğini ön planda tutar. Kısmi işletme izni alabilmek için şu 2026 standartları
                sağlanmalıdır:
              </p>
              <HizmetList>
                <HizmetListItem>
                  <strong className="text-slate-900">İzolasyon:</strong> İnşaatı devam eden kısımlar ile işletmeye açılan
                  kısımların görsel, gürültü ve toz açısından tamamen yalıtılmış olması.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Güvenlik:</strong> Misafirlerin inşaat alanına girişinin fiziksel
                  engellerle kapatılmış olması.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Hizmet Bütünlüğü:</strong> Açılan kısmın, bir otelden beklenen asgari
                  hizmeti (kahvaltı, resepsiyon, temizlik) eksiksiz verebilecek durumda olması.
                </HizmetListItem>
              </HizmetList>
              <p className="mt-6 text-slate-700 leading-relaxed">
                Yatırımınızın tamamlanmasını beklemeden markanızı misafirlerle buluşturmak ve finansman döngüsünü
                başlatmak için Kısmi Turizm İşletme Belgesi süreçlerini OY Consultant uzmanlığıyla yönetebilirsiniz.
              </p>
            </HizmetSection>
          </div>

          <HizmetCTASection />
        </div>
      </article>
    </>
  );
}
