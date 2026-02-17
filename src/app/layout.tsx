import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Geist, Geist_Mono } from "next/font/google";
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
    default: "Turizm Danışmanlık | Profesyonel Belgelendirme Hizmetleri",
    template: "%s | Turizm Danışmanlık",
  },
  description:
    "Turizm İşletme Belgesi, Gastronomi Belgesi ve Otel Ruhsatlandırma süreçlerinde profesyonel danışmanlık hizmeti. 10+ yıl deneyim, 500+ başarılı proje.",
  keywords: [
    "turizm belgesi",
    "turizm danışmanlık",
    "otel ruhsatı",
    "gastronomi belgesi",
    "turizm işletme belgesi",
    "turizm yatırım belgesi",
  ],
  authors: [{ name: "OY Consultant" }],
  creator: "OY Consultant",
  publisher: "OY Consultant",
  metadataBase: new URL("https://turizmdanismanlik.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://turizmdanismanlik.vercel.app",
    title: "Turizm Danışmanlık | Profesyonel Belgelendirme Hizmetleri",
    description:
      "Turizm İşletme Belgesi ve Ruhsatlandırma süreçlerinde profesyonel danışmanlık hizmeti.",
    siteName: "Turizm Danışmanlık",
  },
  twitter: {
    card: "summary_large_image",
    title: "Turizm Danışmanlık | Profesyonel Belgelendirme Hizmetleri",
    description:
      "Turizm İşletme Belgesi ve Ruhsatlandırma süreçlerinde profesyonel danışmanlık hizmeti.",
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
