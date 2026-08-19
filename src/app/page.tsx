import dynamic from "next/dynamic";
import Script from "next/script";
import { Suspense } from "react";
import Hero from "@/components/Hero";

// Dynamic imports ile lazy loading
const Videos = dynamic(() => import("@/components/Videos"), {
  loading: () => (
    <div className="py-24 flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600" />
    </div>
  ),
});

const References = dynamic(() => import("@/components/Referances"), {
  loading: () => (
    <div className="py-24 flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
    </div>
  ),
});

const FavQ = dynamic(() => import("@/components/FavQ"), {
  loading: () => (
    <div className="py-24 flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
    </div>
  ),
});

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "OY Consultant Turizm Danışmanlık",
  alternateName: "OY Consultant",
  url: "https://oyconsultant.com",
  logo: "https://oyconsultant.com/icon.png",
  description:
    "Turizm ruhsat belgesi, turizm işletme belgesi, otel belgesi ve restoran belgesi danışmanlığı. T.C. Kültür ve Turizm Bakanlığı nezdinde profesyonel takip hizmeti.",
  email: "ozancanyildirim@gmail.com",
  telephone: "+905331679997",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bahçelievler Mahallesi, 1830 Sok. No.10 / B",
    addressLocality: "Karşıyaka",
    addressRegion: "İzmir",
    postalCode: "35580",
    addressCountry: "TR",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+905331679997",
    contactType: "customer service",
    areaServed: "TR",
    availableLanguage: ["Turkish"],
  },
  sameAs: ["https://wa.me/905331679997"],
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "OY Consultant Turizm Danışmanlık",
  image: "https://oyconsultant.com/icon.png",
  "@id": "https://oyconsultant.com",
  url: "https://oyconsultant.com",
  telephone: "+905331679997",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bahçelievler Mahallesi, 1830 Sok. No.10 / B",
    addressLocality: "Karşıyaka",
    addressRegion: "İzmir",
    postalCode: "35580",
    addressCountry: "TR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 38.4472,
    longitude: 27.1285,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "18:30",
    },
  ],
  areaServed: {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: 38.4472,
      longitude: 27.1285,
    },
    geoRadius: "100000",
  },
  description:
    "İzmir'de turizm ruhsat belgesi, turizm işletme belgesi, otel belgesi, restoran belgesi ve gastronomi turizm belgesi danışmanlığı. T.C. Kültür ve Turizm Bakanlığı nezdinde profesyonel takip.",
  slogan: "Turizmde Belgelendirme ve Ruhsat Süreçlerinde Yanınızdayız",
  knowsAbout: [
    "Turizm Ruhsat Belgesi",
    "Turizm Ruhsatı İzmir",
    "Turizm Lisansı",
    "Bakanlık Ruhsatı İzmir",
    "TÜRSAB Belgesi",
    "Turizm İşletme Belgesi",
    "Otel Belgesi",
    "Restoran Belgesi",
    "Gastronomi Turizm Belgesi",
    "Turizm Yatırım Belgesi",
    "Turizm Teşvik Belgesi",
    "Seyahat Acentası Belgesi",
    "Plaj İşletme Belgesi",
    "Deniz Turizmi Belgesi",
    "Konaklama Tesisi Belgesi",
    "Lokanta Turizm Belgesi",
    "Sürdürülebilir Turizm Belgesi",
    "Sürdürülebilir Turizm Sertifikası",
  ],
};

export default function Home() {
  return (
    <>
      <Script
        id="organization-schema"
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Script
        id="local-business-schema"
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />

      <Hero />

      <Suspense
        fallback={
          <div className="py-24 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600" />
          </div>
        }
      >
        <Videos />
      </Suspense>

      <Suspense
        fallback={
          <div className="py-24 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
          </div>
        }
      >
        <References />
      </Suspense>

      <Suspense
        fallback={
          <div className="py-24 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
          </div>
        }
      >
        <FavQ />
      </Suspense>
    </>
  );
}
