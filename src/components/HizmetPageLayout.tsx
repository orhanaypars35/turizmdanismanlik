import { ChevronRight } from "lucide-react";
import Link from "next/link";

export function HizmetBreadcrumb({ pageTitle }: { pageTitle: string }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol
        className="flex flex-wrap items-center gap-1 text-sm text-slate-600"
        itemScope
        itemType="https://schema.org/BreadcrumbList"
      >
        <li
          itemProp="itemListElement"
          itemScope
          itemType="https://schema.org/ListItem"
        >
          <Link
            href="/"
            itemProp="item"
            className="hover:text-slate-900 transition-colors"
          >
            <span itemProp="name">Ana Sayfa</span>
          </Link>
        </li>
        <li className="flex items-center gap-1" aria-hidden="true">
          <ChevronRight className="h-4 w-4" />
        </li>
        <li
          itemProp="itemListElement"
          itemScope
          itemType="https://schema.org/ListItem"
        >
          <span itemProp="name" className="text-slate-600">
            Hizmetler
          </span>
        </li>
        <li className="flex items-center gap-1" aria-hidden="true">
          <ChevronRight className="h-4 w-4" />
        </li>
        <li
          itemProp="itemListElement"
          itemScope
          itemType="https://schema.org/ListItem"
          className="text-slate-900 font-medium"
        >
          <span itemProp="name">{pageTitle}</span>
        </li>
      </ol>
    </nav>
  );
}

export function HizmetCTASection() {
  return (
    <section className="mt-12 p-6 sm:p-8 bg-slate-900 rounded-xl text-white">
      <h2 className="text-lg font-semibold mb-2">
        Başvuru sürecinde yardıma mı ihtiyacınız var?
      </h2>
      <p className="text-slate-300 text-sm sm:text-base mb-6">
        Detaylı bilgi ve profesyonel danışmanlık için bizi hemen arayın.
      </p>
      <a
        href="tel:+905331679997"
        className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-100 transition-colors"
      >
        Hemen Ara: 0533 167 99 97
        <ChevronRight className="h-4 w-4" />
      </a>
    </section>
  );
}

export function HizmetSection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`bg-white rounded-xl p-6 sm:p-8 shadow-sm border border-slate-100 ${className}`}
    >
      {children}
    </section>
  );
}

export function HizmetList({ children }: { children: React.ReactNode }) {
  return <ul className="space-y-3 text-slate-700">{children}</ul>;
}

export function HizmetListItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="text-slate-600 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-600" />
      <span>{children}</span>
    </li>
  );
}

export function HizmetOrderedList({ children }: { children: React.ReactNode }) {
  return <ol className="space-y-4">{children}</ol>;
}

export function HizmetOrderedItem({
  num,
  children,
}: {
  num: number;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-3">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-slate-700">
        {num}
      </span>
      <span className="text-slate-700 pt-0.5">{children}</span>
    </li>
  );
}
