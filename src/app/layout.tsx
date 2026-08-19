import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import NavbarClient from "@/components/NavbarClient";

const FloatingContactButtons = dynamic(
  () => import("@/components/FloatingContactButtons"),
);

const Footer = dynamic(() => import("@/components/Footer"));

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  preload: true,
  fallback: ["system-ui", "arial"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  preload: false,
  fallback: ["monospace"],
});

export const metadata: Metadata = {
  title: {
    default:
      "Turizm Ruhsatı, TÜRSAB Belgesi ve İşletme Belgesi | OY Consultant İzmir",
    template: "%s | OY Consultant",
  },
  description:
    "İzmir'de turizm ruhsatı, turizm lisansı, turizm işletme belgesi, TÜRSAB belgesi, sürdürülebilir turizm belgesi ve bakanlık ruhsatı danışmanlığı. T.C. Kültür ve Turizm Bakanlığı nezdinde profesyonel takip. 10+ yıl deneyim, Karşıyaka/İzmir ofis.",
  keywords: [
    "turizm ruhsat",
    "turizm ruhsat belgesi",
    "turizm ruhsatı izmir",
    "turizm belgesi",
    "turizm işletme belgesi",
    "turizm lisansı",
    "bakanlık ruhsatı izmir",
    "TÜRSAB belgesi",
    "sürdürülebilir turizm belgesi",
    "otel belgesi",
    "otel ruhsatı",
    "restoran belgesi",
    "gastronomi turizm belgesi",
    "turizm danışmanlık",
    "turizm danışmanlık izmir",
    "turizm belgesi izmir",
    "turizm yatırım belgesi",
    "turizm teşvik belgesi",
    "seyahat acentası belgesi",
    "plaj işletme belgesi",
    "deniz turizmi belgesi",
    "konaklama tesisi belgesi",
    "lokanta turizm belgesi",
    "sürdürülebilir turizm sertifikası",
    "turizm ruhsat danışmanlığı",
    "otel açma ruhsatı",
    "restoran açma belgesi",
    "karşıyaka turizm danışmanlık",
    "izmir turizm belgesi",
    "İzmir İl Kültür ve Turizm Müdürlüğü",
  ],
  authors: [{ name: "OY Consultant" }],
  creator: "OY Consultant",
  publisher: "OY Consultant",
  metadataBase: new URL("https://oyconsultant.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://oyconsultant.com",
    title:
      "Turizm Ruhsatı, TÜRSAB Belgesi ve İşletme Belgesi | OY Consultant İzmir",
    description:
      "İzmir'de turizm ruhsatı, turizm lisansı, TÜRSAB belgesi, sürdürülebilir turizm belgesi ve bakanlık ruhsatı danışmanlığı.",
    siteName: "OY Consultant Turizm Danışmanlık",
  },
  twitter: {
    card: "summary_large_image",
    title: "Turizm Ruhsatı ve TÜRSAB Belgesi Danışmanlık | OY Consultant İzmir",
    description:
      "İzmir'de turizm ruhsatı, turizm lisansı, TÜRSAB belgesi ve bakanlık ruhsatı danışmanlığı. Karşıyaka ofisinden profesyonel takip.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-RJT4S8Z526"
        />
        <Script id="google-analytics">
          {`
      window.dataLayer = window.dataLayer || [];
      function gtag(){window.dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-RJT4S8Z526');
    `}
        </Script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="min-h-screen flex flex-col">
          <NavbarClient />
          <main className="flex-1">{children}</main>
        </div>
        <Footer />
        <FloatingContactButtons />
      </body>
    </html>
  );
}
