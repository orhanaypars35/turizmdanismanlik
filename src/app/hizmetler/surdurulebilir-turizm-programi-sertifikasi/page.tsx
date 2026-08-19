import type { Metadata } from "next";
import Link from "next/link";
import {
  HizmetBreadcrumb,
  HizmetCTASection,
  HizmetList,
  HizmetListItem,
  HizmetSection,
} from "@/components/HizmetPageLayout";

const siteUrl = "https://oyconsultant.com";
const slug = "surdurulebilir-turizm-programi-sertifikasi";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sürdürülebilir Turizm Belgesi ve Sertifikası 2026 | OY Consultant",
  description:
    "Sürdürülebilir turizm belgesi zorunluluğu, TGA ve GSTC 3 aşamalı sertifika. 2026 otel denetimi, kriterler ve belgesiz kalmanın riskleri.",
  keywords: [
    "sürdürülebilir turizm belgesi",
    "sürdürülebilir turizm sertifikası",
    "TGA sertifikası",
    "GSTC",
    "yeşil otel",
  ],
  openGraph: {
    title: "Sürdürülebilir Turizm Programı Sertifikası | OY Consultant",
    description:
      "Sürdürülebilir Turizm Sertifikası 3 aşamalı süreç ve zorunluluklar.",
    url: `/hizmetler/${slug}`,
    siteName: "OY Consultant | Turizm Danışmanlık",
    locale: "tr_TR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sürdürülebilir Turizm Sertifikası | OY Consultant",
    description: "2026 Sürdürülebilir Turizm Programı rehberi.",
  },
  alternates: { canonical: `/hizmetler/${slug}` },
};

export default function SurdurulebilirTurizmPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Sürdürülebilir Turizm Programı Sertifikası Nedir?",
    description:
      "Sürdürülebilir Turizm Sertifikası başvuru şartları ve 3 aşamalı süreç hakkında bilgi.",
    author: { "@type": "Organization", name: "OY Consultant", url: siteUrl },
    publisher: { "@type": "Organization", name: "OY Consultant", url: siteUrl },
    datePublished: "2026-02-16",
    dateModified: "2026-02-16",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/hizmetler/${slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="bg-slate-50/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <HizmetBreadcrumb pageTitle="Sürdürülebilir Turizm Programı Sertifikası" />
          <header className="mb-10">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight tracking-tight">
              Sürdürülebilir Turizm Belgesi (Program Sertifikası) Nedir?
            </h1>
            <p className="mt-3 text-slate-600 text-lg leading-relaxed">
              2026 zorunluluğu, 3 aşamalı kriterler ve TGA/GSTC uyum süreci
              hakkında bilgiler.
            </p>
          </header>

          <div className="space-y-8 sm:space-y-10">
            <HizmetSection>
              <p className="text-slate-700 leading-relaxed">
                <strong className="text-slate-900">
                  Sürdürülebilir Turizm Programı Sertifikası
                </strong>
                , Türkiye Turizm Tanıtım ve Geliştirme Ajansı (TGA) öncülüğünde
                ve Global Sustainable Tourism Council (GSTC) iş birliğiyle
                yürütülen; tesislerin çevreye, kültürel mirasa ve sosyo-ekonomik
                yapıya katkılarını belgeleyen uluslararası geçerliliğe sahip bir
                standarttır. 2026 itibarıyla bu belge, Turizm İşletme Belgesi
                almanın ve yenilemenin{" "}
                <strong className="text-slate-900">temel ön koşulu</strong>{" "}
                haline gelmiştir.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">
                Programın 3 Aşamalı Yapısı
              </h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Süreç, işletmelerin adaptasyonunu kolaylaştırmak için kademeli
                olarak tasarlanmıştır. Her aşama bağımsız denetim firmaları
                tarafından doğrulanır:
              </p>
              <HizmetList>
                <HizmetListItem>
                  <strong className="text-slate-900">
                    1. Aşama (Zorunlu Başlangıç):
                  </strong>{" "}
                  Yasal uyum, çevre politikası oluşturma, personel eğitimi ve
                  temel atık yönetimi gibi asgari şartların sağlanması.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">
                    2. Aşama (Gelişim):
                  </strong>{" "}
                  Enerji verimliliği, su tasarrufu, karbon ayak izi ölçümü ve
                  yerel tedarik zinciri entegrasyonu.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">
                    3. Aşama (Tam Sertifikasyon):
                  </strong>{" "}
                  GSTC standartlarına tam uyum. Tesisin uluslararası arenada
                  &quot;Yeşil Otel&quot; olarak tescillenmesi.
                </HizmetListItem>
              </HizmetList>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">
                2026 Yılında Neden Zorunlu?
              </h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Kültür ve Turizm Bakanlığı mevzuatına göre; konaklama
                tesislerinin faaliyetlerine devam edebilmesi için belirlenen
                sürelerde bu sertifikasyon sürecine dahil olmaları şarttır.
                Ayrıca:
              </p>
              <HizmetList>
                <HizmetListItem>
                  <strong className="text-slate-900">Pazarlama Gücü:</strong>{" "}
                  Booking.com, Expedia gibi global platformlar,
                  sürdürülebilirlik rozeti olmayan tesisleri arama sonuçlarında
                  geri plana atmaktadır.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Maliyet Tasarrufu:</strong>{" "}
                  Enerji ve su verimliliği kriterleri, işletme giderlerinde
                  %20&apos;ye varan düşüş sağlar.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Bilinçli Turist:</strong>{" "}
                  Yeni nesil gezginler, karbon ayak izini düşüren tesisleri
                  tercih etmektedir.
                </HizmetListItem>
              </HizmetList>
              <p className="mt-6 text-slate-700 leading-relaxed">
                OY Consultant olarak, karmaşık görünen kriter setlerini (42
                kriter ve yüzlerce alt madde) işletmenize entegre ediyor,
                denetim sürecini sorunsuz tamamlamanızı sağlıyoruz. Ayrıntılı
                aşamalar için{" "}
                <Link
                  href="/blog/surdurulebilir-turizm-belgesi"
                  className="text-blue-700 underline underline-offset-2 hover:text-blue-900"
                >
                  sürdürülebilir turizm belgesi
                </Link>{" "}
                rehberimizi okuyabilirsiniz.
              </p>
            </HizmetSection>
          </div>

          <HizmetCTASection />
        </div>
      </article>
    </>
  );
}
