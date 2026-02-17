import type { Metadata } from "next";
import {
  HizmetBreadcrumb,
  HizmetCTASection,
  HizmetSection,
  HizmetList,
  HizmetListItem,
} from "@/components/HizmetPageLayout";

const siteUrl = "https://oyconsultant.com";
const slug = "plaj-isletme-belgesi";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Plaj İşletme Belgesi 2026 Rehberi | OY Consultant",
  description:
    "Özel plaj ve beach club işletme belgesi nasıl alınır? Kıyı Kanunu, cankurtaran zorunluluğu ve 2026 Mavi Bayrak entegrasyonu.",
  keywords: [
    "plaj işletme belgesi",
    "beach club belgesi",
    "özel plaj",
    "kıyı kanunu",
    "Mavi Bayrak",
  ],
  openGraph: {
    title: "Plaj İşletme Belgesi | OY Consultant",
    description: "Plaj İşletme Belgesi başvuru süreci ve Kıyı Kanunu gereklilikleri.",
    url: `/hizmetler/${slug}`,
    siteName: "OY Consultant | Turizm Danışmanlık",
    locale: "tr_TR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Plaj İşletme Belgesi | OY Consultant",
    description: "2026 Plaj İşletme Belgesi başvuru rehberi.",
  },
  alternates: { canonical: `/hizmetler/${slug}` },
};

export default function PlajIsletmeBelgesiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Plaj İşletme Belgesi Nedir?",
    description: "Plaj İşletme Belgesi başvuru şartları ve Kıyı Kanunu hakkında bilgi.",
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
          <HizmetBreadcrumb pageTitle="Plaj İşletme Belgesi" />
          <header className="mb-10">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight tracking-tight">
              Plaj İşletme Belgesi Nedir?
            </h1>
            <p className="mt-3 text-slate-600 text-lg leading-relaxed">
              Kıyı Kanunu, cankurtaran zorunluluğu ve 2026 Mavi Bayrak entegrasyonu hakkında bilgiler.
            </p>
          </header>

          <div className="space-y-8 sm:space-y-10">
            <HizmetSection>
              <p className="text-slate-700 leading-relaxed">
                <strong className="text-slate-900">Plaj İşletme Belgesi</strong>, kıyı şeridinde yer alan ve günübirlik
                hizmet veren &quot;Beach Club&quot; veya özel plaj işletmelerinin, yasal standartlarda hizmet
                verebilmesi için Kültür ve Turizm Bakanlığı&apos;ndan alması gereken ruhsattır. Kıyı Kanunu&apos;nun
                hassas dengeleri gözetilerek verilen bu belge, 2026 turizm sezonunda işletmelere hem yasal güvence hem
                de yüksek prestij sağlamaktadır.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Kıyı Kanunu ve İşletme Hakkı</h2>
              <p className="text-slate-700 leading-relaxed">
                Türkiye&apos;de kıyılar halka açıktır. Ancak Plaj İşletme Belgesi, size belirli bir alanda şezlong,
                şemsiye, yeme-içme ve eğlence hizmeti sunarak ticari gelir elde etme yetkisi verir. Bu belgeyi alabilmek
                için en kritik nokta, <strong className="text-slate-900">Milli Emlak</strong> veya ilgili idare ile
                yapılmış geçerli bir kira sözleşmesidir.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Belge Almanın Olmazsa Olmaz Şartları</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Bakanlık denetimlerinde plaj işletmelerinden beklenen 2026 standartları şunlardır:
              </p>
              <HizmetList>
                <HizmetListItem>
                  <strong className="text-slate-900">Güvenlik (Cankurtaran):</strong> TSSF onaylı gümüş veya bronz
                  bröveli cankurtaran istihdamı ve gözetleme kulesi zorunluluğu.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Engelsiz Plaj:</strong> Engelli misafirlerin denize ulaşımını
                  sağlayan özel rampalar ve şezlong alanları.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Hijyen ve Atık Yönetimi:</strong> Yeterli sayıda duş, soyunma
                  kabini ve ayrıştırılmış atık kutuları (Sıfır Atık Belgesi entegrasyonu).
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Mavi Bayrak Uyumu:</strong> İşletmenin su analiz raporlarının temiz
                  çıkması ve çevre eğitim panolarının bulunması.
                </HizmetListItem>
              </HizmetList>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Neden Bu Belgeyi Almalısınız?</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Belgesiz plaj işletmeleri, sık sık zabıta ve Bakanlık denetimlerinde mühürlenme riskiyle karşı karşıya
                kalır. Plaj İşletme Belgesi ise size:
              </p>
              <HizmetList>
                <HizmetListItem>Alkollü içki satışı yapabilme (TAPDK izni),</HizmetListItem>
                <HizmetListItem>Canlı müzik ve etkinlik düzenleme yetkisi,</HizmetListItem>
                <HizmetListItem>Yasal olarak giriş ücreti veya hizmet bedeli talep etme hakkı tanır.</HizmetListItem>
              </HizmetList>
              <p className="mt-6 text-slate-700 leading-relaxed">
                OY Consultant olarak, Kıyı Kanunu mevzuatına hakim ekibimizle, plajınızın kiralama sürecinden işletme
                belgesi alımına kadar tüm aşamaları yönetiyoruz.
              </p>
            </HizmetSection>
          </div>

          <HizmetCTASection />
        </div>
      </article>
    </>
  );
}
