export type BlogKind = "article" | "hizmet";

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogBlock {
  type: "p" | "h2" | "ul" | "ol" | "callout";
  text?: string;
  items?: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
  datePublished: string;
  dateModified: string;
  keywords: string[];
  metaDescription: string;
  kind: BlogKind;
  relatedHizmetHref?: string;
  relatedHizmetTitle?: string;
  relatedSlugs?: string[];
}

export interface ArticlePost extends BlogPost {
  kind: "article";
  blocks: BlogBlock[];
  faqs: BlogFaq[];
}
