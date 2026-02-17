import type { Metadata } from "next";
import {
  HizmetBreadcrumb,
  HizmetCTASection,
  HizmetSection,
  HizmetList,
  HizmetListItem,
} from "@/components/HizmetPageLayout";

const siteUrl = "https://oyconsultant.com";
const slug = "turizm-amacli-kiralama-konut-izin-belgesi";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Turizm Amaçlı Kiralama Konut İzin Belgesi 2026 Rehberi | OY Consultant",
  description:
    "Airbnb ve kısa dönem kiralama yasası. 2026 mevzuatına göre 100 gün altı kiralama izni nasıl alınır? Apartman onayı ve plaket zorunluluğu.",
  keywords: [
    "turizm amaçlı kiralama",
    "Airbnb izni",
    "kısa dönem kiralama",
    "100 gün kiralama",
    "konut izin belgesi",
  ],
  openGraph: {
    title: "Turizm Amaçlı Kiralama Konut İzin Belgesi | OY Consultant",
    description: "Airbnb ve kısa dönem kiralama için izin belgesi süreci.",
    url: `/hizmetler/${slug}`,
    siteName: "OY Consultant | Turizm Danışmanlık",
    locale: "tr_TR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Turizm Amaçlı Kiralama İzin Belgesi | OY Consultant",
    description: "2026 Airbnb ve kısa dönem kiralama izin rehberi.",
  },
  alternates: { canonical: `/hizmetler/${slug}` },
};

export default function TurizmAmacliKiralamaPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Turizm Amaçlı Kiralama Konut İzin Belgesi Nedir?",
    description: "Turizm amaçlı kiralama izin belgesi başvuru süreci ve komşu onayı hakkında bilgi.",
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
          <HizmetBreadcrumb pageTitle="Turizm Amaçlı Kiralama Konut İzin Belgesi" />
          <header className="mb-10">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight tracking-tight">
              Turizm Amaçlı Kiralama Konut İzin Belgesi Nedir?
            </h1>
            <p className="mt-3 text-slate-600 text-lg leading-relaxed">
              2026 mevzuatı, apartman onayı ve başvuru süreci hakkında bilgiler.
            </p>
          </header>

          <div className="space-y-8 sm:space-y-10">
            <HizmetSection>
              <p className="text-slate-700 leading-relaxed">
                Kamuoyunda <strong className="text-slate-900">&quot;Airbnb Yasası&quot;</strong> olarak bilinen 7464
                sayılı kanun gereği, konutların tek seferde{" "}
                <strong className="text-slate-900">100 günden kısa süreli</strong> kiralanması Turizm Amaçlı Kiralama
                kapsamına alınmıştır. 2026 yılı itibarıyla, Bakanlık&apos;tan izin belgesi almadan ve kapısına resmi
                plaket asmadan günübirlik/haftalık kiralama yapan mülk sahiplerine, her bir konut için çok yüksek tutarlı
                idari para cezaları uygulanmakta ve faaliyetleri mühürleme ile durdurulmaktadır.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Kimler Bu Belgeyi Almak Zorunda?</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Airbnb, Booking, VRBO gibi platformlardan veya sahibinden direkt olarak;
              </p>
              <HizmetList>
                <HizmetListItem>Yazlık evini sezonluk kiraya verenler,</HizmetListItem>
                <HizmetListItem>Şehir merkezindeki dairesini turistlere günlük kiralayanlar,</HizmetListItem>
                <HizmetListItem>Rezidans dairelerini kısa dönemli işletenler.</HizmetListItem>
              </HizmetList>
              <p className="mt-4 text-slate-600 text-sm italic">
                Not: Tek seferde 100 günden uzun süreli (yıllık vb.) kiralamalar bu kanun kapsamı dışındadır ve belge
                gerektirmez.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">
                Belge Almanın En Kritik Şartı: Komşu Onayı
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Müstakil villalar hariç, apartman veya site içerisindeki daireler için belge almanın en zorlu şartı;{" "}
                <strong className="text-slate-900">Kat Maliklerinin Oy Birliği</strong> kararıdır. Yani, apartmandaki
                diğer tüm daire sahiplerinin, sizin dairenizde turizm amaçlı kiralama yapılmasına yazılı olarak onay
                vermesi gerekmektedir. Tek bir komşunun bile itirazı süreci durdurur.
              </p>
            </HizmetSection>

            <HizmetSection>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">2026 Yaptırımları ve Başvuru</h2>
              <p className="text-slate-700 leading-relaxed mb-4">İzinsiz kiralama tespit edildiğinde:</p>
              <HizmetList>
                <HizmetListItem>
                  İlk tespitte daire başına 100.000 TL üzeri para cezası (her yıl değerleme oranıyla artar).
                </HizmetListItem>
                <HizmetListItem>Platformlardan (Airbnb vb.) ilanın zorla kaldırılması.</HizmetListItem>
                <HizmetListItem>Maliye ve Vergi Dairesi incelemesi başlatılması.</HizmetListItem>
              </HizmetList>
              <p className="mt-6 text-slate-700 leading-relaxed">
                OY Consultant olarak, binanızın yönetim planının incelenmesi, komşu muvafakatname süreçlerinin yönetimi ve
                Bakanlık başvurusunun (E-Devlet üzerinden) eksiksiz yapılması konusunda size destek oluyoruz. Cezai
                duruma düşmemek için bizimle iletişime geçin.
              </p>
            </HizmetSection>
          </div>

          <HizmetCTASection />
        </div>
      </article>
    </>
  );
}
