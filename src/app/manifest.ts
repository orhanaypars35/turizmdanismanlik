import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Turizm Danışmanlık | Profesyonel Belgelendirme Hizmetleri",
    short_name: "Turizm Danışmanlık",
    description:
      "Turizm İşletme Belgesi, Gastronomi Belgesi ve Otel Ruhsatlandırma süreçlerinde profesyonel danışmanlık hizmeti.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2563eb",
    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
