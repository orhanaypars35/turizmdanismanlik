import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import { BlogArticleLayout } from "@/components/BlogArticleLayout";
import {
  articleAbsoluteUrl,
  getArticleBySlug,
  getArticlePosts,
  getRelatedArticles,
} from "@/lib/blog";
import { AUTHOR_NAME, SITE_LEGAL_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return getArticlePosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getArticleBySlug(slug);
  if (!post) return {};

  const url = post.href;
  return {
    metadataBase: new URL(SITE_URL),
    title: post.title,
    description: post.metaDescription,
    keywords: post.keywords,
    authors: [{ name: AUTHOR_NAME, url: SITE_URL }],
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      url,
      siteName: SITE_NAME,
      locale: "tr_TR",
      type: "article",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      authors: [AUTHOR_NAME],
      images: [
        {
          url: post.imageUrl,
          width: 1536,
          height: 1024,
          alt: post.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.metaDescription,
      images: [post.imageUrl],
    },
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getArticleBySlug(slug);
  if (!post) notFound();

  const related = getRelatedArticles(post);
  const pageUrl = articleAbsoluteUrl(post);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.metaDescription,
        image: [`${SITE_URL}${post.imageUrl}`],
        datePublished: post.datePublished,
        dateModified: post.dateModified,
        inLanguage: "tr-TR",
        author: {
          "@type": "Person",
          name: AUTHOR_NAME,
          url: SITE_URL,
          jobTitle: "Turizm Belgelendirme Danışmanı",
          worksFor: { "@type": "Organization", name: SITE_LEGAL_NAME },
        },
        publisher: {
          "@type": "Organization",
          name: SITE_LEGAL_NAME,
          url: SITE_URL,
          logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png` },
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
        keywords: post.keywords.join(", "),
        articleSection: post.category,
        about: post.keywords.map((keyword) => ({
          "@type": "Thing",
          name: keyword,
        })),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "article p"],
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Ana Sayfa",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${SITE_URL}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script id={`blog-jsonld-${post.slug}`} type="application/ld+json">
        {JSON.stringify(jsonLd)}
      </Script>
      <BlogArticleLayout post={post} related={related} />
    </>
  );
}
