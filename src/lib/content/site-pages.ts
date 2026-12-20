// Every public, indexable page: the single list behind /sitemap.xml, /llms.txt and the footer.
// Private pages (drafts, previews, orders, shared movies, admin) are noindex and never listed.
import { ANSWER_BASE, ANSWERS, answerPath } from "@/lib/content/answers";
import { LANDING_BASE, LANDINGS, landingPath } from "@/lib/content/landings";
import { HOW_PATH, WHY_PATH } from "@/lib/content/pages";

/** Bump when page copy changes meaningfully (sitemap lastmod). */
export const CONTENT_UPDATED = "2026-12-20";
const LEGAL_UPDATED = "2026-12-14";

export type SitePage = {
  path: string;
  name: string;
  lastmod: string;
  priority: number;
  changefreq: "daily" | "weekly" | "monthly" | "yearly";
};

export const SITE_PAGES: SitePage[] = [
  { path: "/", name: "Home", lastmod: CONTENT_UPDATED, priority: 1, changefreq: "weekly" },
  {
    path: HOW_PATH,
    name: "How it works",
    lastmod: CONTENT_UPDATED,
    priority: 0.8,
    changefreq: "monthly",
  },
  {
    path: WHY_PATH,
    name: "Why Our Christmas Story",
    lastmod: CONTENT_UPDATED,
    priority: 0.8,
    changefreq: "monthly",
  },
  {
    path: LANDING_BASE,
    name: "Christmas movie ideas",
    lastmod: CONTENT_UPDATED,
    priority: 0.7,
    changefreq: "monthly",
  },
  ...LANDINGS.map((l) => ({
    path: landingPath(l),
    name: l.h1,
    lastmod: CONTENT_UPDATED,
    priority: 0.8,
    changefreq: "monthly" as const,
  })),
  {
    path: ANSWER_BASE,
    name: "Questions",
    lastmod: CONTENT_UPDATED,
    priority: 0.5,
    changefreq: "monthly",
  },
  ...ANSWERS.map((a) => ({
    path: answerPath(a),
    name: a.question,
    lastmod: CONTENT_UPDATED,
    priority: 0.6,
    changefreq: "monthly" as const,
  })),
  {
    path: "/help",
    name: "Help and FAQ",
    lastmod: CONTENT_UPDATED,
    priority: 0.5,
    changefreq: "monthly",
  },
  {
    path: "/privacy",
    name: "Privacy",
    lastmod: LEGAL_UPDATED,
    priority: 0.2,
    changefreq: "yearly",
  },
  { path: "/terms", name: "Terms", lastmod: LEGAL_UPDATED, priority: 0.2, changefreq: "yearly" },
  {
    path: "/legal",
    name: "Legal notice",
    lastmod: LEGAL_UPDATED,
    priority: 0.1,
    changefreq: "yearly",
  },
];
