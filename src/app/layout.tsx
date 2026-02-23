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
    default: "Turizm Ruhsat ve Belgesi Danışmanlık | OY Consultant İzmir",
    template: "%s | OY Consultant",
  },
  description:
    "İzmir'de turizm ruhsat belgesi, turizm işletme belgesi, otel belgesi, restoran belgesi ve gastronomi turizm belgesi danışmanlığı. T.C. Kültür ve Turizm Bakanlığı nezdinde profesyonel takip. 10+ yıl deneyim, Karşıyaka/İzmir ofis.",
  keywords: [
    "turizm ruhsat",
    "turizm ruhsat belgesi",
    "turizm belgesi",
    "turizm işletme belgesi",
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
  ],
  authors: [{ name: "OY Consultant" }],
  creator: "OY Consultant",
  publisher: "OY Consultant",
  metadataBase: new URL("https://turizmruhsat.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://turizmruhsat.com",
    title: "Turizm Ruhsat ve Belgesi Danışmanlık | OY Consultant İzmir",
    description:
      "İzmir'de turizm ruhsat belgesi, otel belgesi, restoran belgesi ve turizm işletme belgesi danışmanlığı. T.C. Kültür ve Turizm Bakanlığı nezdinde profesyonel takip hizmeti.",
    siteName: "OY Consultant Turizm Danışmanlık",
  },
  twitter: {
    card: "summary_large_image",
    title: "Turizm Ruhsat ve Belgesi Danışmanlık | OY Consultant İzmir",
    description:
      "İzmir'de turizm ruhsat belgesi, otel belgesi, restoran belgesi danışmanlığı. T.C. Kültür ve Turizm Bakanlığı nezdinde profesyonel takip.",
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
