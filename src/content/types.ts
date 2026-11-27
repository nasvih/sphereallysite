export interface Faq {
  q: string;
  /** Plain text answer (no markdown) — used verbatim in visible FAQ and FAQPage JSON-LD. */
  a: string;
}

export interface Landing {
  slug: string; // top-level URL: /<slug>
  /** Visible H1 */
  title: string;
  /** <title> tag, <= ~60 chars, ends with "| SphereAlly" */
  metaTitle: string;
  /** meta description, 140-160 chars */
  description: string;
  /** Short uppercase label above the H1, e.g. "Classes 1-5" */
  eyebrow: string;
  /** 1-2 sentence hero subtitle */
  intro: string;
  /** Body in the blog markdown subset (## / ### headings, paragraphs, "- " lists, "1. " lists, "> " callouts, **bold**, [text](url)). No H1. */
  body: string;
  faqs: Faq[];
  /** 2-3 blog post slugs to show as related reading */
  relatedPosts: string[];
}
