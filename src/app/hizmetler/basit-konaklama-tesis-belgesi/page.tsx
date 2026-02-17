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
const slug = "basit-konaklama-tesis-belgesi";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Basit Konaklama Tesisi Belgesi 2026 Rehberi | OY Consultant",
  description:
    "Belediye belgeli oteller için zorunlu Basit Konaklama Belgesi. 2026 başvuru şartları, İşyeri Açma ve Çalışma Ruhsatı devri ve yasal süreçler.",
  keywords: [
    "basit konaklama belgesi",
    "pansiyon belgesi",
    "apart otel belgesi",
    "butik otel belgesi",
  ],
  openGraph: {
    title: "Basit Konaklama Tesisi Belgesi | OY Consultant",
    description: "Basit Konaklama Belgesi başvuru süreci ve kriterleri.",
    url: `/hizmetler/${slug}`,
    siteName: "OY Consultant | Turizm Danışmanlık",
    locale: "tr_TR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Basit Konaklama Tesisi Belgesi | OY Consultant",
    description: "2026 Basit Konaklama Belgesi başvuru rehberi.",
  },
  alternates: { canonical: `/hizmetler/${slug}` },
};

export default function BasitKonaklamaTesisiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Basit Konaklama Tesisi Belgesi Nedir?",
    description: "Basit Konaklama Belgesi başvuru şartları ve süreç hakkında bilgi.",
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
          <HizmetBreadcrumb pageTitle="Basit Konaklama Tesisi Belgesi" />
          <header className="mb-10">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight tracking-tight">
              Basit Konaklama Tesisi Belgesi Nedir?
            </h1>
            <p className="mt-3 text-slate-600 text-lg leading-relaxed">
              2026 başvuru şartları, kriterler ve süreç hakkında bilgiler.
            </p>
          </header>

          <div className="space-y-8 sm:space-y-10">
            <HizmetSection>
              <p className="text-slate-700 leading-relaxed">
                <strong className="text-slate-900">Basit Konaklama Tesisi Belgesi</strong>, Turizm Teşvik Kanunu&apos;nda
                yapılan değişiklikle birlikte, daha önce sadece Belediyeden İşyeri Açma ve Çalışma Ruhsatı alarak faaliyet
                gösteren tüm konaklama tesislerinin, Kültür ve Turizm Bakanlığı denetimine girmesini sağlayan yasal
                statüdür. 2026 yılı itibarıyla Türkiye&apos;de Bakanlık belgesi olmayan hiçbir otel, pansiyon veya apart
                yasal olarak faaliyet göstermesi mümkün değildir.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Hangi İşletmeler İçin Geçerlidir?</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Bu belge, &quot;Yıldızlı Otel&quot; veya &quot;Özel Tesis&quot; kriterlerini tam olarak karşılayamayan
                ancak temizlik, güvenlik ve konfor açısından asgari standartları sağlayan:
              </p>
              <HizmetList>
                <HizmetListItem>Şehir içi küçük oteller,</HizmetListItem>
                <HizmetListItem>Pansiyonlar,</HizmetListItem>
                <HizmetListItem>Apart oteller,</HizmetListItem>
                <HizmetListItem>Butik işletmeler</HizmetListItem>
              </HizmetList>
              <p className="mt-4 text-slate-700 leading-relaxed">
                için hayati önem taşır. Bu belgeyi almayan tesislerin belediye ruhsatları iptal edilmekte ve faaliyetleri
                sonlandırılmaktadır.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Belge Alım Süreci ve Kriterler</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Basit Konaklama Belgesi, diğer turizm belgelerine göre daha hızlı sonuçlanan bir sürece sahiptir ancak
                belirli kırmızı çizgileri vardır:
              </p>
              <HizmetOrderedList>
                <HizmetOrderedItem num={1}>
                  <strong className="text-slate-900">Ruhsat Uyumu:</strong> İşletmenin mevcut belediye ruhsatındaki
                  faaliyet konusu ile fiili durumunun birebir uyuşması gerekir.
                </HizmetOrderedItem>
                <HizmetOrderedItem num={2}>
                  <strong className="text-slate-900">Kapasite Raporu:</strong> Oda sayıları ve yatak kapasitelerinin
                  Bakanlık veri tabanına doğru işlenmesi.
                </HizmetOrderedItem>
                <HizmetOrderedItem num={3}>
                  <strong className="text-slate-900">Güvenlik Standartları:</strong> Yangın merdiveni, kamera
                  sistemleri ve hijyen kurallarına uygunluk.
                </HizmetOrderedItem>
              </HizmetOrderedList>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Tesis Sahiplerine Önemli Uyarı</h2>
              <p className="text-slate-700 leading-relaxed">
                Basit Konaklama Belgesi, tesisinize &quot;Turizm İşletmesi&quot; statüsü kazandırır. Bu sayede{" "}
                <strong className="text-slate-900">Nitelikli Yabancı Personel</strong> çalıştırma hakkı ve{" "}
                <strong className="text-slate-900">Enerji İndirimlerinden</strong> yararlanma fırsatı elde edersiniz.
                Mevcut ruhsatınızı Bakanlık belgesine dönüştürmek veya yeni açacağınız butik tesis için en doğru belge
                türünü belirlemek adına OY Consultant uzmanlığına güvenebilirsiniz.
              </p>
            </HizmetSection>
          </div>

          <HizmetCTASection />
        </div>
      </article>
    </>
  );
}
