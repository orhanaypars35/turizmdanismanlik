import type { Metadata } from "next";
import {
  HizmetBreadcrumb,
  HizmetCTASection,
  HizmetSection,
  HizmetList,
  HizmetListItem,
} from "@/components/HizmetPageLayout";

const siteUrl = "https://oyconsultant.com";
const slug = "deniz-turizmi-isletme-belgesi";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Deniz Turizmi İşletme Belgesi 2026 Rehberi | OY Consultant",
  description:
    "Marina, çekek yeri ve ticari yatlar için Deniz Turizmi İşletme Belgesi. 2026 Mavi Kart zorunluluğu, Transit Log işlemleri ve başvuru süreci.",
  keywords: [
    "deniz turizmi işletme belgesi",
    "marina belgesi",
    "yat charter",
    "Mavi Kart",
    "Transit Log",
  ],
  openGraph: {
    title: "Deniz Turizmi İşletme Belgesi | OY Consultant",
    description: "Deniz Turizmi İşletme Belgesi başvuru süreci ve Mavi Kart zorunluluğu.",
    url: `/hizmetler/${slug}`,
    siteName: "OY Consultant | Turizm Danışmanlık",
    locale: "tr_TR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deniz Turizmi İşletme Belgesi | OY Consultant",
    description: "2026 Deniz Turizmi İşletme Belgesi ve Mavi Kart rehberi.",
  },
  alternates: { canonical: `/hizmetler/${slug}` },
};

export default function DenizTurizmiBelgesiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Deniz Turizmi İşletme Belgesi Nedir?",
    description: "Deniz Turizmi İşletme Belgesi başvuru şartları ve Mavi Kart hakkında bilgi.",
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
          <HizmetBreadcrumb pageTitle="Deniz Turizmi İşletme Belgesi" />
          <header className="mb-10">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight tracking-tight">
              Deniz Turizmi İşletme Belgesi Nedir?
            </h1>
            <p className="mt-3 text-slate-600 text-lg leading-relaxed">
              2026 Mavi Kart zorunluluğu, Transit Log işlemleri ve başvuru süreci hakkında bilgiler.
            </p>
          </header>

          <div className="space-y-8 sm:space-y-10">
            <HizmetSection>
              <p className="text-slate-700 leading-relaxed">
                <strong className="text-slate-900">Deniz Turizmi İşletme Belgesi</strong>, Türk karasularında faaliyet
                gösteren marinalar, kruvaziyer limanları, çekek yerleri ve ticari amaçla işletilen yatlar için Kültür ve
                Turizm Bakanlığı tarafından zorunlu kılınan faaliyet iznidir. Türkiye&apos;nin 2026 &quot;Mavi
                Ekonomi&quot; hedefleri doğrultusunda, bu belgeye sahip olmayan deniz araçlarının ve kıyı tesislerinin
                ticari faaliyet yürütmesi yasaklanmıştır.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Kimler Bu Belgeyi Almak Zorundadır?</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Deniz turizmi denince akla sadece marinalar gelmemelidir. Kapsam şunları içerir:
              </p>
              <HizmetList>
                <HizmetListItem>
                  <strong className="text-slate-900">Deniz Turizmi Tesisleri:</strong> Yat limanları (Marinalar), yat
                  yanaşma yerleri ve rıhtımlar.
                </HizmetListItem>
                <HizmetListItem>
                  <strong className="text-slate-900">Deniz Turizmi Araçları:</strong> Günübirlik tur tekneleri, ticari
                  yatlar (Charter yapanlar), yüzer restoranlar ve dalış tekneleri.
                </HizmetListItem>
              </HizmetList>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Ticari Yatlar ve Transit Log Önemi</h2>
              <p className="text-slate-700 leading-relaxed">
                Özel teknesini ticari amaçla kiralamak (Charter) isteyen donatanların en çok dikkat etmesi gereken konu
                bu belgedir. Deniz Turizmi İşletme Belgesi olmadan yapılan kiralamalar &quot;kaçak charter&quot; sayılır
                ve tekneye el koymaya varan cezalar uygulanır. Ayrıca, liman başkanlıklarından alınan{" "}
                <strong className="text-slate-900">Transit Log</strong> belgesinin düzenlenebilmesi için işletme belgesi
                ibrazı şarttır.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">2026 Çevre Standartları: Mavi Kart Sistemi</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Bakanlık, deniz kirliliğini önlemek adına denetimleri sıkılaştırmıştır. Belge sahibi tüm tesis ve
                araçların;
              </p>
              <HizmetList>
                <HizmetListItem>Atık alım tesislerine entegre olması,</HizmetListItem>
                <HizmetListItem>Mavi Kart atık takip sistemini aktif kullanması,</HizmetListItem>
                <HizmetListItem>Gürültü ve sintine yönetimine tam uyum sağlaması gerekmektedir.</HizmetListItem>
              </HizmetList>
              <p className="mt-6 text-slate-700 leading-relaxed">
                Teknenizin veya marinanızın bürokratik dalgalarda boğulmaması için OY Consultant yanınızda. Belgelendirme,
                kapasite artırımı ve sınıflandırma çalışmalarınızda uzman desteği almak için bize ulaşın.
              </p>
            </HizmetSection>
          </div>

          <HizmetCTASection />
        </div>
      </article>
    </>
  );
}
