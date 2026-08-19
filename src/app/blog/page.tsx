import { ChevronRight, FolderOpen } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { BLOG_POSTS } from "@/lib/blog";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Blog | TÜRSAB Belgesi, Turizm Ruhsatı İzmir ve Turizm Lisansı",
  description:
    "TÜRSAB belgesi, turizm ruhsatı İzmir, turizm lisansı, turizm işletme belgesi, sürdürülebilir turizm belgesi ve bakanlık ruhsatı İzmir rehberleri. OY Consultant uzman yazıları.",
  keywords: [
    "TÜRSAB belgesi",
    "turizm ruhsatı İzmir",
    "turizm lisansı",
    "turizm işletme belgesi",
    "sürdürülebilir turizm belgesi",
    "bakanlık ruhsatı İzmir",
    "seyahat acentası belgesi",
  ],
  openGraph: {
    title: "Turizm Belgesi Blogu | OY Consultant İzmir",
    description:
      "TÜRSAB belgesi, turizm ruhsatı İzmir, turizm lisansı ve bakanlık ruhsatı hakkında güncel rehberler.",
    url: "/blog",
    siteName: SITE_NAME,
    locale: "tr_TR",
    type: "website",
  },
  alternates: { canonical: "/blog" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

function BlogBreadcrumb() {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-600">
        <li>
          <Link href="/" className="hover:text-slate-900 transition-colors">
            Ana Sayfa
          </Link>
        </li>
        <li className="flex items-center gap-1" aria-hidden="true">
          <ChevronRight className="h-4 w-4" />
        </li>
        <li className="text-slate-900 font-medium">Blog</li>
      </ol>
    </nav>
  );
}

export default function BlogPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "OY Consultant Turizm Belgesi Blogu",
    description:
      "TÜRSAB belgesi, turizm ruhsatı İzmir, turizm lisansı ve sürdürülebilir turizm belgesi rehberleri.",
    url: `${SITE_URL}/blog`,
    inLanguage: "tr-TR",
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: BLOG_POSTS.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_URL}${post.href}`,
        name: post.title,
      })),
    },
  };

  return (
    <>
      <Script id="blog-collection-jsonld" type="application/ld+json">
        {JSON.stringify(jsonLd)}
      </Script>
      <article className="bg-slate-50/50 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <BlogBreadcrumb />

          <header className="mb-12 sm:mb-16">
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight tracking-tight">
              Turizm Belgesi ve Ruhsat Rehberleri
            </h1>
            <p className="mt-4 text-slate-600 text-lg max-w-3xl">
              TÜRSAB belgesi, turizm ruhsatı İzmir, turizm lisansı, turizm
              işletme belgesi, sürdürülebilir turizm belgesi ve bakanlık ruhsatı
              İzmir konularında güncel danışmanlık yazıları.
            </p>
          </header>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.id}
                href={post.href}
                className="group bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md hover:border-slate-200 transition-all duration-200"
              >
                <div className="aspect-16/10 relative bg-slate-100 overflow-hidden">
                  <Image
                    src={post.imageUrl}
                    alt={post.imageAlt}
                    fill
                    quality={70}
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap gap-3 text-xs text-slate-600 mb-3">
                    <span className="flex items-center gap-1">
                      <FolderOpen className="h-3.5 w-3.5" />
                      {post.category}
                    </span>
                  </div>
                  <h2 className="text-lg font-semibold text-slate-900 group-hover:text-slate-700 transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-slate-600 text-sm leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1 mt-4 text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors">
                    {post.kind === "article" ? "Yazıyı oku" : "Devamını oku"}
                    <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </>
  );
}
