import type { Metadata } from "next";
import Link from "next/link";
import {
  HizmetBreadcrumb,
  HizmetCTASection,
  HizmetList,
  HizmetListItem,
  HizmetOrderedItem,
  HizmetOrderedList,
  HizmetSection,
} from "@/components/HizmetPageLayout";

const siteUrl = "https://oyconsultant.com";
const slug = "seyahat-acentasi-belgesi";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "TÜRSAB Belgesi ve Seyahat Acentası Belgesi 2026 | OY Consultant",
  description:
    "TÜRSAB belgesi nedir, nasıl alınır? A Grubu seyahat acentası belgesi, 2026 ident-aidat tutarları, teminat ve İzmir başvuru süreci.",
  keywords: [
    "TÜRSAB belgesi",
    "TÜRSAB belgesi nasıl alınır",
    "seyahat acentası belgesi",
    "TÜRSAB",
    "A grubu acenta",
    "turizm acentası",
    "İzmir seyahat acentası",
  ],
  openGraph: {
    title: "Seyahat Acentası Belgesi (TÜRSAB) | OY Consultant",
    description: "Seyahat Acentası Belgesi başvuru süreci ve TÜRSAB üyeliği.",
    url: `/hizmetler/${slug}`,
    siteName: "OY Consultant | Turizm Danışmanlık",
    locale: "tr_TR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Seyahat Acentası Belgesi | OY Consultant",
    description: "2026 TÜRSAB ve Seyahat Acentası Belgesi rehberi.",
  },
  alternates: { canonical: `/hizmetler/${slug}` },
};

export default function SeyahatAcentasiBelgesiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Seyahat Acentası Belgesi (TÜRSAB) Nedir?",
    description:
      "Seyahat Acentası Belgesi başvuru şartları ve TÜRSAB süreci hakkında bilgi.",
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
          <HizmetBreadcrumb pageTitle="Seyahat Acentası Belgesi" />
          <header className="mb-10">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight tracking-tight">
              TÜRSAB Belgesi ve Seyahat Acentası İşletme Belgesi Nedir?
            </h1>
            <p className="mt-3 text-slate-600 text-lg leading-relaxed">
              2026 TÜRSAB başvuru şartları, teminat tutarları ve süreç hakkında
              bilgiler.
            </p>
          </header>

          <div className="space-y-8 sm:space-y-10">
            <HizmetSection>
              <p className="text-slate-700 leading-relaxed">
                <strong className="text-slate-900">
                  Seyahat Acentası İşletme Belgesi
                </strong>
                , ticari amaçla tur, transfer, konaklama rezervasyonu veya bilet
                satışı yapmak isteyen her işletmenin almak zorunda olduğu,
                Kültür ve Turizm Bakanlığı onayı ve{" "}
                <strong className="text-slate-900">
                  TÜRSAB (Türkiye Seyahat Acentaları Birliği)
                </strong>{" "}
                üyeliği ile geçerlilik kazanan resmi ruhsattır. 2026 yılı
                düzenlemeleriyle birlikte, dijital platformlar üzerinden
                (Instagram, Web Sitesi vb.) yapılan en ufak bir turizm faaliyeti
                bile bu belge olmadan kaçak acentecilik sayılmakta ve ağır idari
                para cezalarına tabi tutulmaktadır.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">
                A Grubu Acenta Nedir ve Neden Önemlidir?
              </h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Geçmişte A, B, C gibi sınıflar bulunsa da, günümüzde tüm turizm
                faaliyetlerini (uçak bileti, otel, tur, vize, transfer) kapsayan
                en yetkin belge türü{" "}
                <strong className="text-slate-900">
                  A Grubu Seyahat Acentası
                </strong>{" "}
                belgesidir. Bu belgeye sahip olmak size şu kapıları açar:
              </p>
              <HizmetList>
                <HizmetListItem>
                  <strong className="text-slate-900">
                    Sağlık Turizmi Yetki Belgesi:
                  </strong>{" "}
                  Yabancı hasta getirmek ve teşviklerden yararlanmak için ön
                  şarttır.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">
                    Hac & Umre Organizasyonu:
                  </strong>{" "}
                  Diyanet İşleri Başkanlığı ile protokol yapabilme yetkisi
                  verir.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">IATA Üyeliği:</strong>{" "}
                  Uluslararası uçak bileti kesebilmek için gerekli
                  akreditasyonun temelidir.
                </HizmetListItem>
              </HizmetList>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">
                2026 Başvuru Süreci ve Maliyetler
              </h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Kuruluş süreci, sadece şirket kurmaktan ibaret değildir. TÜRSAB
                ve Bakanlık nezdinde yürütülen süreç şu adımları içerir:
              </p>
              <HizmetOrderedList>
                <HizmetOrderedItem num={1}>
                  <strong className="text-slate-900">Unvan Sorgulama:</strong>{" "}
                  Acenta isminin daha önce kullanılmamış benzersiz bir isim
                  olması şarttır.
                </HizmetOrderedItem>
                <HizmetOrderedItem num={2}>
                  <strong className="text-slate-900">Teminat Mektubu:</strong>{" "}
                  Bakanlığa sunulmak üzere, her yıl güncellenen tutarda kesin ve
                  süresiz banka teminat mektubu verilmelidir.
                </HizmetOrderedItem>
                <HizmetOrderedItem num={3}>
                  <strong className="text-slate-900">
                    Enformasyon Memuru:
                  </strong>{" "}
                  Acentada en az bir adet turizm eğitimi almış veya rehber
                  kokartı olan personel ile Enformasyon Memuru (yabancı dil
                  bilen) istihdamı zorunludur.
                </HizmetOrderedItem>
              </HizmetOrderedList>
              <p className="mt-6 text-slate-700 leading-relaxed">
                OY Consultant olarak, isim tescilinden TÜRSAB plaketinizin
                duvara asılmasına kadar geçen tüm bürokratik süreci yönetiyor;
                özellikle Sağlık Turizmi yapmak isteyen acentalara devlet
                teşvikleri konusunda stratejik danışmanlık veriyoruz.{" "}
                <Link
                  href="/blog/tursab-belgesi"
                  className="text-blue-700 underline underline-offset-2 hover:text-blue-900"
                >
                  TÜRSAB belgesi rehberi
                </Link>
                ,{" "}
                <Link
                  href="/blog/acenta-acmak-icin-gerekli-evraklar-ve-maliyet"
                  className="text-blue-700 underline underline-offset-2 hover:text-blue-900"
                >
                  2026 maliyet kalemleri
                </Link>{" "}
                ve{" "}
                <Link
                  href="/blog/izmirde-tursab-seyahat-acentasi-almak"
                  className="text-blue-700 underline underline-offset-2 hover:text-blue-900"
                >
                  hazır acenta devri
                </Link>{" "}
                yazılarımızda süreci adım adım anlattık.
              </p>
            </HizmetSection>
          </div>

          <HizmetCTASection />
        </div>
      </article>
    </>
  );
}
