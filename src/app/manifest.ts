import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "OY Consultant | Turizm Ruhsat ve Belgesi Danışmanlık İzmir",
    short_name: "OY Consultant",
    description:
      "İzmir'de turizm ruhsat belgesi, turizm işletme belgesi, otel belgesi, restoran belgesi danışmanlığı. T.C. Kültür ve Turizm Bakanlığı nezdinde profesyonel takip.",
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
