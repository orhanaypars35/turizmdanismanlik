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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Turizm İşletme Belgesi ve Turizm Lisansı 2026 | OY Consultant İzmir",
  description:
    "Turizm işletme belgesi, turizm lisansı ve bakanlık ruhsatı İzmir. 2026 başvuru şartları, evraklar ve Kültür ve Turizm Bakanlığı süreci.",
  keywords: [
    "turizm işletme belgesi",
    "turizm lisansı",
    "turizm ruhsatı izmir",
    "bakanlık ruhsatı izmir",
    "turizm belgesi başvuru",
    "otel belgesi",
    "gastronomi belgesi",
    "turizm ruhsatı",
    "Kültür ve Turizm Bakanlığı belgesi",
  ],
  openGraph: {
    title: "Turizm İşletme Belgesi Nedir? | OY Consultant",
    description:
      "Turizm İşletme Belgesi başvuru süreci, avantajları ve gereklilikleri. Uzman danışmanlık hizmeti.",
    url: "/hizmetler/turizm-isletme-belgesi",
    siteName: "OY Consultant | Turizm Danışmanlık",
    locale: "tr_TR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Turizm İşletme Belgesi Nedir? | OY Consultant",
    description:
      "2026 Turizm İşletme Belgesi başvuru rehberi ve danışmanlık hizmetleri.",
  },
  alternates: {
    canonical: "/hizmetler/turizm-isletme-belgesi",
  },
};

export default function TurizmIsletmeBelgesiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Turizm İşletme Belgesi Nedir? 2026 Başvuru Rehberi",
    description:
      "Turizm İşletme Belgesi başvuru şartları, avantajları ve süreci hakkında kapsamlı bilgi.",
    author: {
      "@type": "Organization",
      name: "OY Consultant",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "OY Consultant",
      url: siteUrl,
    },
    datePublished: "2026-02-16",
    dateModified: "2026-02-16",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/hizmetler/turizm-isletme-belgesi`,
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
          <HizmetBreadcrumb pageTitle="Turizm İşletme Belgesi" />

          <header className="mb-10">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight tracking-tight">
              Turizm İşletme Belgesi Nedir?
            </h1>
            <p className="mt-3 text-slate-600 text-lg leading-relaxed">
              2026 başvuru şartları, avantajlar ve süreç hakkında ihtiyacınız
              olan tüm bilgiler.
            </p>
          </header>

          <div className="space-y-8 sm:space-y-10">
            <HizmetSection>
              <p className="text-slate-700 leading-relaxed">
                <strong className="text-slate-900">
                  Turizm İşletme Belgesi
                </strong>
                , Kültür ve Turizm Bakanlığı tarafından verilen, turizm
                tesislerinin niteliklerini, standartlarını ve yasal statülerini
                belirleyen resmi bir ruhsattır. 2634 sayılı Turizm Teşvik Kanunu
                kapsamında düzenlenen bu belge, 2026 yılı itibarıyla konaklama
                tesisleri, yeme-içme işletmeleri ve seyahat acenteleri için
                sadece bir prestij unsuru değil, aynı zamanda operasyonel bir
                zorunluluk haline gelmiştir.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">
                Turizm İşletme Belgesi Kimler İçin Zorunludur?
              </h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Geçmiş yıllarda yapılan yasal düzenlemelerle birlikte, özellikle
                konaklama sektöründeki &quot;Belediye Belgeli&quot; ve
                &quot;Bakanlık Belgeli&quot; ayrımı büyük ölçüde ortadan
                kalkmıştır. Güncel mevzuata göre aşağıdaki işletmelerin Bakanlık
                denetiminde belgelendirilmesi esastır:
              </p>
              <HizmetList>
                <HizmetListItem>
                  <strong className="text-slate-900">
                    Konaklama Tesisleri:
                  </strong>{" "}
                  Oteller, tatil köyleri, butik oteller, pansiyonlar ve apart
                  oteller.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">
                    Yeme-İçme Tesisleri:
                  </strong>{" "}
                  Belirli standartları karşılayan lüks restoranlar (Gastronomi
                  tesisleri).
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">
                    Eğlence ve Rekreasyon Tesisleri:
                  </strong>{" "}
                  Temalı parklar, günübirlik tesisler.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">
                    Sağlık Turizmi Tesisleri:
                  </strong>{" "}
                  Termal oteller ve SPA merkezleri.
                </HizmetListItem>
              </HizmetList>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">
                2026 Yılında Belge Almanın Avantajları
              </h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Turizm İşletme Belgesi&apos;ne sahip olmak, işletmelere finansal
                ve operasyonel açıdan ciddi avantajlar sağlar:
              </p>
              <HizmetList>
                <HizmetListItem>
                  <strong className="text-slate-900">
                    Enerji İndirimleri:
                  </strong>{" "}
                  İşletmeler, elektrik faturalarında sanayi tarifesi veya turizm
                  teşvik indirimlerinden yararlanabilir.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">
                    TAPDK İzin Kolaylığı:
                  </strong>{" "}
                  Alkollü içki satışı ve servisi ruhsatı alımında yasal zemin
                  oluşturur.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">
                    Yabancı Personel Çalıştırma:
                  </strong>{" "}
                  Nitelikli yabancı personel istihdamında esneklik sağlar.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">
                    Yatırım Teşvikleri:
                  </strong>{" "}
                  Bakanlık ve KOSGEB destekli hibe veya kredi programlarına
                  başvurunun ön koşuludur.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">
                    Döviz Kazandırıcı Hizmet Statüsü:
                  </strong>{" "}
                  Belirli vergi istisnaları ve ihracatçı sayılma avantajları
                  sunar.
                </HizmetListItem>
              </HizmetList>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">
                Sürdürülebilir Turizm Programı ile Entegrasyon
              </h2>
              <p className="text-slate-700 leading-relaxed">
                2026 turizm vizyonu çerçevesinde, Turizm İşletme Belgesi
                süreçleri artık{" "}
                <strong className="text-slate-900">
                  Sürdürülebilir Turizm Sertifikası
                </strong>{" "}
                ile iç içe geçmiş durumdadır. İşletmelerin belge alabilmesi veya
                belgelerini yenileyebilmesi için Türkiye Turizm Tanıtım ve
                Geliştirme Ajansı (TGA) tarafından belirlenen sürdürülebilirlik
                kriterlerine uyum sağlaması beklenmektedir. Bu, hem çevresel
                duyarlılığı artırmakta hem de uluslararası pazardaki rekabet
                gücünü yükseltmektedir.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">
                Başvuru Süreci Nasıl İşler?
              </h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Başvurular, Kültür ve Turizm Bakanlığı&apos;nın dijital
                altyapısı ve e-Devlet üzerinden yürütülmektedir. Süreç genel
                hatlarıyla şöyledir:
              </p>
              <HizmetOrderedList>
                <HizmetOrderedItem num={1}>
                  <strong className="text-slate-900">Dosya Hazırlığı:</strong>{" "}
                  Mimari raporlar, imza sirküleri, ticaret sicil gazetesi ve
                  tesis tanıtım raporunun hazırlanması.
                </HizmetOrderedItem>
                <HizmetOrderedItem num={2}>
                  <strong className="text-slate-900">Dijital Başvuru:</strong>{" "}
                  E-Devlet üzerinden gerekli harçların yatırılması ve evrakların
                  sisteme yüklenmesi.
                </HizmetOrderedItem>
                <HizmetOrderedItem num={3}>
                  <strong className="text-slate-900">Denetim:</strong> Bakanlık
                  kontrolörlerinin tesisi yerinde incelemesi ve puanlama
                  yapması.
                </HizmetOrderedItem>
                <HizmetOrderedItem num={4}>
                  <strong className="text-slate-900">Belgelendirme:</strong>{" "}
                  Denetimi başarıyla geçen tesislere belgenin teslim edilmesi.
                </HizmetOrderedItem>
              </HizmetOrderedList>
              <p className="mt-6 text-slate-700 leading-relaxed">
                OY Consultant olarak, karmaşık bürokratik süreçlerde zaman
                kaybetmemeniz ve tesisinizin potansiyelini en üst düzeye
                çıkarmanız için uçtan uca danışmanlık hizmeti sunuyoruz.{" "}
                <Link
                  href="/blog/turizm-lisansi"
                  className="text-blue-700 underline underline-offset-2 hover:text-blue-900"
                >
                  Turizm lisansı
                </Link>
                ,{" "}
                <Link
                  href="/blog/turizm-ruhsati-izmir"
                  className="text-blue-700 underline underline-offset-2 hover:text-blue-900"
                >
                  turizm ruhsatı İzmir
                </Link>{" "}
                ve{" "}
                <Link
                  href="/blog/bakanlik-ruhsati-izmir"
                  className="text-blue-700 underline underline-offset-2 hover:text-blue-900"
                >
                  bakanlık ruhsatı İzmir
                </Link>{" "}
                kavramlarının resmi karşılığı da bu belgedir.
              </p>
            </HizmetSection>
          </div>

          <HizmetCTASection />
        </div>
      </article>
    </>
  );
}
