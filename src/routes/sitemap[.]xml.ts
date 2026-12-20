import { createFileRoute } from "@tanstack/react-router";

import { SITE_PAGES } from "@/lib/content/site-pages";
import { absolute } from "@/lib/seo";

// Generated on request from the page list, so new pages appear without editing XML.
// The app has no public user content: drafts, previews, orders and shared movies are private
// links (noindex, disallowed in robots.txt) and are deliberately left out.
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const urls = SITE_PAGES.map(
          (p) =>
            `  <url>\n    <loc>${absolute(p.path)}</loc>\n    <lastmod>${p.lastmod}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority.toFixed(1)}</priority>\n  </url>`,
        ).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
        return new Response(xml, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
