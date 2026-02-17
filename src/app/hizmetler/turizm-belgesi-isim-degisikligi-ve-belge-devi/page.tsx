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
const slug = "turizm-belgesi-isim-degisikligi-ve-belge-devi";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Turizm Belgesi İsim Değişikliği ve Belge Devri 2026 Rehberi | OY Consultant",
  description:
    "Turizm işletmesi devralırken dikkat! Belge devri nasıl yapılır? 2026 yasal süreler, gerekli evraklar ve unvan değişikliği işlemleri.",
  keywords: [
    "turizm belgesi devri",
    "isim değişikliği",
    "otel devri",
    "belge devri",
    "30 gün kuralı",
  ],
  openGraph: {
    title: "Turizm Belgesi Devir ve İsim Değişikliği | OY Consultant",
    description: "Turizm belgesi devri ve isim değişikliği süreci, 30 gün kuralı.",
    url: `/hizmetler/${slug}`,
    siteName: "OY Consultant | Turizm Danışmanlık",
    locale: "tr_TR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Turizm Belgesi Devir | OY Consultant",
    description: "2026 Turizm belgesi devri rehberi.",
  },
  alternates: { canonical: `/hizmetler/${slug}` },
};

export default function BelgeDevriPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Turizm Belgesi İsim Değişikliği ve Belge Devri Nedir?",
    description: "Turizm belgesi devri ve isim değişikliği süreci hakkında bilgi.",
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
          <HizmetBreadcrumb pageTitle="Turizm Belgesi İsim Değişikliği ve Belge Devri" />
          <header className="mb-10">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight tracking-tight">
              Turizm Belgesi İsim Değişikliği ve Belge Devri Nedir?
            </h1>
            <p className="mt-3 text-slate-600 text-lg leading-relaxed">
              30 gün kuralı, gerekli evraklar ve devir süreci hakkında bilgiler.
            </p>
          </header>

          <div className="space-y-8 sm:space-y-10">
            <HizmetSection>
              <p className="text-slate-700 leading-relaxed">
                Turizm işletmelerinin (Otel, Restoran, Acenta) el değiştirmesi veya ticari unvan/isim değişikliğine
                gitmesi durumunda, mevcut Turizm İşletme Belgesi&apos;nin güncellenmesi yasal bir zorunluluktur. Birçok
                yatırımcının düştüğü en büyük hata, &quot;Noterde şirketi devraldım, belge de benim oldu&quot; yanılgısıdır.
                Oysa Bakanlık nezdinde işlem yapılmazsa mevcut belge iptal olur.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Belge Devrinde 30 Gün Kuralı</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                2634 sayılı kanun gereği, işletici değişikliği veya unvan değişikliği Ticaret Sicil Gazetesi&apos;nde
                yayımlandığı tarihten itibaren{" "}
                <strong className="text-slate-900">30 gün içinde</strong> Kültür ve Turizm Bakanlığı&apos;na
                bildirilmek zorundadır. Bu süre kaçırılırsa:
              </p>
              <HizmetList>
                <HizmetListItem>Mevcut belge iptal edilebilir.</HizmetListItem>
                <HizmetListItem>
                  İşletme &quot;belgesiz&quot; statüsüne düşerek kapatma cezasıyla karşılaşabilir.
                </HizmetListItem>
                <HizmetListItem>
                  Yeniden belge almak için tüm denetim süreci (harçlar dahil) sıfırdan başlar.
                </HizmetListItem>
              </HizmetList>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">2026 Yılı Devir İşlemleri İçin Gerekenler</h2>
              <p className="text-slate-700 leading-relaxed mb-4">Sürecin sorunsuz tamamlanması için şu adımlar izlenmelidir:</p>
              <HizmetOrderedList>
                <HizmetOrderedItem num={1}>
                  <strong className="text-slate-900">Eski Borç Kontrolü:</strong> Devralınan tesisin Bakanlığa
                  ödenmemiş ecrimisil veya idari para cezası borcu olup olmadığı sorgulanmalıdır. Borç varsa devir
                  yapılmaz.
                </HizmetOrderedItem>
                <HizmetOrderedItem num={2}>
                  <strong className="text-slate-900">Muvafakatname:</strong> Belge sahibi eski işletmecinin, haklarını
                  yeni işletmeciye devrettiğine dair noter onaylı belge.
                </HizmetOrderedItem>
                <HizmetOrderedItem num={3}>
                  <strong className="text-slate-900">İsim Değişikliği:</strong> Eğer tesisin adı da değişecekse, Marka
                  Tescil Belgesi veya marka başvuru evrakı dosyaya eklenmelidir.
                </HizmetOrderedItem>
              </HizmetOrderedList>
              <p className="mt-6 text-slate-700 leading-relaxed">
                Milyonluk yatırımlarınızın bürokratik bir hata yüzünden riske girmemesi için devir işlemlerini OY
                Consultant uzmanlığıyla, yasal süreleri kaçırmadan tamamlayabilirsiniz.
              </p>
            </HizmetSection>
          </div>

          <HizmetCTASection />
        </div>
      </article>
    </>
  );
}
