// SEO helpers: canonical URLs, page meta and JSON-LD. Every public page builds its head() here,
// so titles, canonicals and social previews stay consistent. Private pages set noindex instead.
import { BRAND_NAME, SITE_URL } from "@/lib/brand";
import { LENGTHS } from "@/lib/pricing";

export { SITE_URL };

/** Social preview for pages without their own (1200x630). The home page ships none on purpose. */
export const OG_IMAGE = `${SITE_URL}/og/default.jpg`;
export const LOGO_URL = `${SITE_URL}/brand/logo.png`;
export const HELP_EMAIL = "help@ourchristmasstory.org";

/** Absolute URL for a site path ("/" → "https://…/"). */
export const absolute = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

type Meta = Record<string, string>;
type Link = { rel: string; href: string };
type Script = { type: string; children: string };

/** rel=canonical plus the matching og:url. */
export function canonical(path: string): { links: Link[]; meta: Meta[] } {
  const href = absolute(path);
  return { links: [{ rel: "canonical", href }], meta: [{ property: "og:url", content: href }] };
}

/** A JSON-LD <script> for head().scripts. `<` is escaped so text can't close the tag. */
export function jsonLd(data: object): Script {
  return {
    type: "application/ld+json",
    children: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
      /</g,
      "\\u003c",
    ),
  };
}

/**
 * Head for a public page: keyword title ("Primary keyword | Brand", under 60 characters),
 * description (under 155), canonical, Open Graph and any JSON-LD.
 */
export function pageHead(p: {
  path: string;
  title: string;
  description: string;
  /** false: leave og:image out (the home page, whose preview the host injects). */
  image?: string | false;
  type?: "website" | "article";
  schema?: object[];
}) {
  const c = canonical(p.path);
  const image = p.image === false ? null : (p.image ?? OG_IMAGE);
  return {
    meta: [
      { title: p.title },
      { name: "description", content: p.description },
      { property: "og:title", content: p.title },
      { property: "og:description", content: p.description },
      { property: "og:type", content: p.type ?? "website" },
      { property: "og:site_name", content: BRAND_NAME },
      ...c.meta,
      ...(image
        ? [
            { property: "og:image", content: image },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
    links: c.links,
    scripts: (p.schema ?? []).map(jsonLd),
  };
}

// ----------------------------------------------------------------------------- schema builders

export const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: BRAND_NAME,
  url: `${SITE_URL}/`,
  logo: LOGO_URL,
  email: HELP_EMAIL,
  contactPoint: { "@type": "ContactPoint", email: HELP_EMAIL, contactType: "customer support" },
};

export const WEBSITE = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: BRAND_NAME,
  url: `${SITE_URL}/`,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-US",
};

const dollars = (cents: number) => (cents / 100).toFixed(2);
export const PRICE_FROM = dollars(Math.min(...LENGTHS.map((l) => l.cents)));
export const PRICE_TO = dollars(Math.max(...LENGTHS.map((l) => l.cents)));

/** The movie itself, with its real prices (the preview is free; the movie is paid once). */
export const PRODUCT = {
  "@type": "Product",
  "@id": `${SITE_URL}/#product`,
  name: "Personalized animated Christmas movie",
  description:
    "An animated Christmas movie starring your family, written from your answers and drawn from your photos. Free preview; you approve the script before animation.",
  brand: { "@type": "Brand", name: BRAND_NAME },
  image: OG_IMAGE,
  url: `${SITE_URL}/`,
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "USD",
    lowPrice: PRICE_FROM,
    highPrice: PRICE_TO,
    offerCount: LENGTHS.length,
    availability: "https://schema.org/InStock",
    url: `${SITE_URL}/#pricing`,
  },
};

export type Faq = { q: string; a: string };

export const faqPage = (faqs: Faq[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

/** Crumbs after Home, e.g. [["How it works", "/how-it-works"]]. */
export const breadcrumbs = (crumbs: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"] as [string, string], ...crumbs].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: absolute(path),
  })),
});

/**
 * The Product with real, published reviews: the same ones the page shows. With none, the
 * Product is returned as is: never invent a rating to fill Google's "missing field" warnings.
 */
export function productWithReviews(
  reviews: { author: string; rating: number; title: string; body: string; date: string }[],
) {
  if (!reviews.length) return PRODUCT;
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  return {
    ...PRODUCT,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: avg.toFixed(1),
      ratingCount: reviews.length,
      bestRating: 5,
      worstRating: 1,
    },
    review: reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      datePublished: r.date.slice(0, 10),
      ...(r.title ? { name: r.title } : {}),
      reviewBody: r.body,
      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 1 },
    })),
  };
}
