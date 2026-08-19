import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { HizmetCTASection } from "@/components/HizmetPageLayout";
import type { ArticlePost, BlogPost } from "@/lib/blog-types";

function InlineText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\[([^\]]+)\]\(([^)]+)\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null = pattern.exec(text);
  let key = 0;

  while (match) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    if (match[0].startsWith("**")) {
      parts.push(
        <strong key={`b-${key++}`} className="text-slate-900 font-semibold">
          {match[0].slice(2, -2)}
        </strong>,
      );
    } else {
      parts.push(
        <Link
          key={`l-${key++}`}
          href={match[3]}
          className="text-blue-700 underline underline-offset-2 hover:text-blue-900"
        >
          {match[2]}
        </Link>,
      );
    }
    lastIndex = match.index + match[0].length;
    match = pattern.exec(text);
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <>{parts}</>;
}

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function BlogBreadcrumb({ title }: { title: string }) {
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
        <li>
          <Link href="/blog" className="hover:text-slate-900 transition-colors">
            Blog
          </Link>
        </li>
        <li className="flex items-center gap-1" aria-hidden="true">
          <ChevronRight className="h-4 w-4" />
        </li>
        <li className="text-slate-900 font-medium line-clamp-1">{title}</li>
      </ol>
    </nav>
  );
}

export function BlogArticleLayout({
  post,
  related,
}: {
  post: ArticlePost;
  related: BlogPost[];
}) {
  return (
    <article className="bg-slate-50/50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <BlogBreadcrumb title={post.title} />

        <header className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-700 mb-3">
            {post.category}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight tracking-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-slate-600 text-sm">
            {formatDate(post.datePublished)} · Ozancan Yıldırım · OY Consultant
          </p>
        </header>

        <div className="relative aspect-16/10 w-full overflow-hidden rounded-xl bg-slate-100 mb-10">
          <Image
            src={post.imageUrl}
            alt={post.imageAlt}
            fill
            priority
            quality={70}
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>

        <div className="space-y-8 sm:space-y-10">
          {post.blocks.map((block, index) => {
            if (block.type === "h2" && block.text) {
              return (
                <h2
                  key={`${post.id}-h2-${index}`}
                  className="text-xl font-semibold text-slate-900"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.type === "p" && block.text) {
              return (
                <p
                  key={`${post.id}-p-${index}`}
                  className="text-slate-700 leading-relaxed"
                >
                  <InlineText text={block.text} />
                </p>
              );
            }
            if (block.type === "callout" && block.text) {
              return (
                <aside
                  key={`${post.id}-c-${index}`}
                  className="rounded-xl border border-blue-100 bg-blue-50/60 p-5 text-slate-700 leading-relaxed"
                >
                  <InlineText text={block.text} />
                </aside>
              );
            }
            if (block.type === "ul" && block.items) {
              return (
                <ul
                  key={`${post.id}-ul-${index}`}
                  className="space-y-3 text-slate-700"
                >
                  {block.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-600" />
                      <span>
                        <InlineText text={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              );
            }
            if (block.type === "ol" && block.items) {
              return (
                <ol key={`${post.id}-ol-${index}`} className="space-y-4">
                  {block.items.map((item, i) => (
                    <li key={item} className="flex gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-slate-700">
                        {i + 1}
                      </span>
                      <span className="text-slate-700 pt-0.5">
                        <InlineText text={item} />
                      </span>
                    </li>
                  ))}
                </ol>
              );
            }
            return null;
          })}
        </div>

        {post.faqs.length > 0 && (
          <section className="mt-12 bg-white rounded-xl p-6 sm:p-8 shadow-sm border border-slate-100">
            <h2 className="text-xl font-semibold text-slate-900 mb-6">
              Sıkça Sorulan Sorular
            </h2>
            <div className="space-y-5">
              {post.faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="font-semibold text-slate-900">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-slate-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {post.relatedHizmetHref && (
          <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-600 mb-2">İlgili hizmet</p>
            <Link
              href={post.relatedHizmetHref}
              className="inline-flex items-center gap-1 font-semibold text-slate-900 hover:text-blue-700"
            >
              {post.relatedHizmetTitle}
              <ChevronRight className="h-4 w-4" />
            </Link>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              İlgili yazılar
            </h2>
            <ul className="space-y-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.href}
                    className="text-blue-700 hover:text-blue-900 hover:underline"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <HizmetCTASection />
      </div>
    </article>
  );
}
