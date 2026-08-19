import type { MetadataRoute } from "next";
import { getArticlePosts } from "@/lib/blog";
import { HIZMETLER } from "@/lib/hizmetler";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const articleEntries: MetadataRoute.Sitemap = getArticlePosts().map(
    (post) => ({
      url: `${SITE_URL}${post.href}`,
      lastModified: new Date(post.dateModified),
      changeFrequency: "monthly",
      priority: 0.85,
    }),
  );

  const hizmetEntries: MetadataRoute.Sitemap = HIZMETLER.map((hizmet) => ({
    url: `${SITE_URL}/hizmetler/${hizmet.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/hizmetler`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/iletisim`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...hizmetEntries,
    ...articleEntries,
  ];
}
