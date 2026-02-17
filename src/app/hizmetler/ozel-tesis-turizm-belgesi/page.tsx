import type { Metadata } from "next";
import {
  HizmetBreadcrumb,
  HizmetCTASection,
  HizmetSection,
  HizmetList,
  HizmetListItem,
} from "@/components/HizmetPageLayout";

const siteUrl = "https://oyconsultant.com";
const slug = "ozel-tesis-turizm-belgesi";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Özel Tesis Turizm Belgesi Nedir? 2026 Başvuru Rehberi | OY Consultant",
  description:
    "Özel Tesis Belgesi nedir? Tarihi, mimari ve kültürel değeri olan işletmeler için 2026 başvuru şartları ve ayrıcalıklı statü kazanma rehberi.",
  keywords: [
    "özel tesis turizm belgesi",
    "özel tesis belgesi",
    "butik otel belgesi",
    "tarihi konak belgesi",
  ],
  openGraph: {
    title: "Özel Tesis Turizm Belgesi Nedir? | OY Consultant",
    description: "Özel Tesis Turizm Belgesi başvuru süreci ve avantajları.",
    url: `/hizmetler/${slug}`,
    siteName: "OY Consultant | Turizm Danışmanlık",
    locale: "tr_TR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Özel Tesis Turizm Belgesi | OY Consultant",
    description: "2026 Özel Tesis Turizm Belgesi başvuru rehberi.",
  },
  alternates: { canonical: `/hizmetler/${slug}` },
};

export default function OzelTesisTurizmBelgesiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Özel Tesis Turizm Belgesi Nedir? 2026 Başvuru Rehberi",
    description: "Özel Tesis Turizm Belgesi başvuru şartları ve avantajları hakkında bilgi.",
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
          <HizmetBreadcrumb pageTitle="Özel Tesis Turizm Belgesi" />
          <header className="mb-10">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight tracking-tight">
              Özel Tesis Turizm Belgesi Nedir?
            </h1>
            <p className="mt-3 text-slate-600 text-lg leading-relaxed">
              2026 başvuru şartları, avantajlar ve süreç hakkında ihtiyacınız olan tüm bilgiler.
            </p>
          </header>

          <div className="space-y-8 sm:space-y-10">
            <HizmetSection>
              <p className="text-slate-700 leading-relaxed">
                <strong className="text-slate-900">Özel Tesis Turizm Belgesi</strong>, Kültür ve Turizm Bakanlığı
                tarafından belirlenen standart sınıflandırmaların (yıldız sistemi) kalıplarına sığmayan, ancak üstün
                nitelikli hizmet, özgün mimari, tarihi değer veya sanatsal özellikler taşıyan işletmelere verilen seçkin
                bir statüdür. 2026 turizm trendlerinde &quot;lüks&quot; kavramı yerini &quot;eşsiz deneyim&quot;e
                bırakırken, Özel Tesis belgesi işletmenizin sıradan bir konaklama veya yeme-içme yeri değil, bir
                destinasyon olduğunu tesciller.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Kimler Özel Tesis Statüsü Alabilir?</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Bu belge, her işletmeye verilmemektedir. Tesisin, diğerlerinden ayrılan belirgin bir karaktere sahip
                olması gerekir. Bakanlık Değerlendirme Kurulu tarafından incelenen başlıca kriterler şunlardır:
              </p>
              <HizmetList>
                <HizmetListItem>
                  <strong className="text-slate-900">Tarihi ve Kültürel Yapılar:</strong> Restore edilmiş konaklar,
                  yalılar, kervansaraylar veya mağara oteller (Cappadocia style).
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Mimari Özgünlük:</strong> Sıra dışı modern tasarıma sahip, sanat
                  eseri niteliğindeki yapılar.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Yöresel ve Tematik İşletmeler:</strong> Belirli bir temayı
                  (gastronomi, sanat, doğa vb.) en üst düzeyde işleyen butik tesisler.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Milli Park ve Orman İçindeki Tesisler:</strong> Doğayla bütünleşik,
                  sürdürülebilir mimariye sahip ekolojik yapılar.
                </HizmetListItem>
              </HizmetList>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">2026 Yılında Özel Tesis Olmanın Avantajları</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Özel Tesis Belgesi, işletmelere sadece yasal bir zemin değil, aynı zamanda ciddi bir pazarlama gücü
                kazandırır:
              </p>
              <HizmetList>
                <HizmetListItem>
                  <strong className="text-slate-900">Fiyatlandırma Özgürlüğü:</strong> Standart sınıflandırmalara tabi
                  olmadığınız için, sunduğunuz deneyimin karşılığı olan fiyat politikasını daha esnek belirleyebilirsiniz.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Prestij ve Marka Değeri:</strong> &quot;Bakanlık Özel Belgeli&quot;
                  ifadesi, yerli ve yabancı turist nezdinde üst segment bir kalite algısı yaratır.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">İçki Ruhsatı ve TAPDK Kolaylığı:</strong> Tarihi veya özel nitelikli
                  bölgelerde alkollü içki servisi ve satışı için gerekli izinlerin alınmasında bürokratik kolaylık sağlar.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Teşvik ve Destekler:</strong> Özellikle tarihi eser restorasyonu
                  içeren projelerde, Bakanlık ve ilgili fonlardan hibe veya kredi desteği alma imkanı doğar.
                </HizmetListItem>
              </HizmetList>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Değerlendirme Kurulu ve Süreç Yönetimi</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Özel Tesis başvuruları, standart denetimlerden farklı olarak, alanında uzman kişilerden oluşan
                (akademisyenler, sektör temsilcileri ve Bakanlık yetkilileri) bir{" "}
                <strong className="text-slate-900">Değerlendirme Kurulu</strong> tarafından karara bağlanır.
              </p>
              <p className="text-slate-700 leading-relaxed">
                2026 yönetmeliklerine göre bu kurul, tesisin sadece fiziksel şartlarına değil; işletme felsefesine,
                personelin niteliğine, kullanılan malzemelerin kalitesine ve sürdürülebilirlik ilkelerine (TGA kriterleri)
                uyumuna da bakar. Süreç, basit bir kontrol listesi değil, bir sunum ve ikna sürecidir.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Neden Profesyonel Danışmanlık?</h2>
              <p className="text-slate-700 leading-relaxed">
                Tesisinizin hikayesini Kurul&apos;a doğru anlatmak, belgenin onaylanması için kritik öneme sahiptir. Mimari
                detaylardan servis standartlarına kadar işletmenizin özel olduğunu kanıtlamanız gerekir. OY Consultant
                olarak, tarihi yapıların restorasyon süreçlerinden modern mimari projelerin konsept danışmanlığına kadar
                geniş bir yelpazede hizmet veriyoruz.
              </p>
            </HizmetSection>
          </div>

          <HizmetCTASection />
        </div>
      </article>
    </>
  );
}
