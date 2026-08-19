import {
  ArrowRight,
  BedDouble,
  Building2,
  ChefHat,
  FileEdit,
  Home,
  Hotel,
  Layers,
  Leaf,
  Plane,
  Ship,
  Star,
  TrendingUp,
  UtensilsCrossed,
  Waves,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { HIZMETLER } from "@/lib/hizmetler";

export const metadata: Metadata = {
  title: "Hizmetler | Turizm Ruhsatı, TÜRSAB ve İşletme Belgesi İzmir",
  description:
    "İzmir'de turizm ruhsatı, turizm lisansı, turizm işletme belgesi, TÜRSAB belgesi, sürdürülebilir turizm belgesi ve bakanlık ruhsatı danışmanlığı.",
  keywords: [
    "turizm ruhsatı izmir",
    "TÜRSAB belgesi",
    "turizm lisansı",
    "turizm işletme belgesi",
    "sürdürülebilir turizm belgesi",
    "bakanlık ruhsatı izmir",
  ],
  alternates: {
    canonical: "/hizmetler",
  },
};

const ICONS: Record<(typeof HIZMETLER)[number]["slug"], React.ElementType> = {
  "turizm-isletme-belgesi": Building2,
  "gastronomi-turizm-belgesi": UtensilsCrossed,
  "ozel-tesis-turizm-belgesi": Hotel,
  "turizm-yatirim-belgesi": TrendingUp,
  "kismi-turizm-isletme-belgesi": Layers,
  "surdurulebilir-turizm-programi-sertifikasi": Leaf,
  "seyahat-acentasi-belgesi": Plane,
  "turizm-amacli-kiralama-konut-izin-belgesi": Home,
  "basit-konaklama-tesis-belgesi": BedDouble,
  "lokanta-turizm-belgesi": ChefHat,
  "turizm-belgesi-isim-degisikligi-ve-belge-devi": FileEdit,
  "plaj-isletme-belgesi": Waves,
  "turizm-tesvik-belgesi": Star,
  "deniz-turizmi-isletme-belgesi": Ship,
};

export default function HizmetlerPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-primary py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Hizmetlerimiz
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Turizm belgelendirme süreçlerinde uzman danışmanlık hizmetleri.
            İhtiyacınız olan belgeyi seçin, süreci birlikte yönetelim.
          </p>
        </div>
      </section>

      {/* Cards Grid */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HIZMETLER.map(({ slug, title, description }) => {
            const Icon = ICONS[slug];
            return (
              <Link
                key={slug}
                href={`/hizmetler/${slug}`}
                className="group flex flex-col rounded-2xl border border-border bg-card shadow-sm transition-all duration-200 hover:shadow-md hover:border-primary/40 hover:-translate-y-1 overflow-hidden"
              >
                {/* Card Header */}
                <div className="flex items-center gap-4 p-6 pb-4">
                  <div className="flex items-center justify-center w-12 h-12 shrink-0 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200">
                    <Icon size={24} />
                  </div>
                  <h2 className="text-base font-semibold text-card-foreground leading-snug">
                    {title}
                  </h2>
                </div>

                {/* Divider */}
                <div className="h-px bg-border mx-6" />

                {/* Card Body */}
                <div className="flex flex-col flex-1 gap-4 p-6 pt-4">
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    {description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-3 transition-all duration-200">
                    Devamını Oku
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
