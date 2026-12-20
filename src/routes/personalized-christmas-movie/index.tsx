import { createFileRoute, Link } from "@tanstack/react-router";

import { Block, PageHero, PageShell, StartCta } from "@/components/site/PageShell";
import { BRAND_NAME } from "@/lib/brand";
import { LANDING_BASE, LANDINGS } from "@/lib/content/landings";
import { absolute, breadcrumbs, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/personalized-christmas-movie/")({
  head: () =>
    pageHead({
      path: LANDING_BASE,
      title: `Personalized Christmas Movie Ideas | ${BRAND_NAME}`,
      description:
        "Personalized Christmas movie ideas for your husband, wife, kids, grandchildren, pets and anniversaries. Pick one and preview your movie free.",
      schema: [
        {
          "@type": "ItemList",
          name: "Personalized Christmas movie ideas",
          itemListElement: LANDINGS.map((l, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: l.h1,
            url: absolute(`${LANDING_BASE}/${l.slug}`),
          })),
        },
        breadcrumbs([["Christmas movie ideas", LANDING_BASE]]),
      ],
    }),
  component: Page,
});

function Page() {
  return (
    <PageShell cta="ideas_header">
      <PageHero
        kicker="Ideas"
        title="Personalized Christmas movie ideas"
        crumbs={[["Christmas movie ideas", null]]}
      >
        <p className="mx-auto mt-4 max-w-2xl text-cream/90 sm:text-lg">
          One movie, written about the people you love. Here's how families use it.
        </p>
      </PageHero>
      <Block>
        <ul className="grid gap-4 sm:grid-cols-2">
          {LANDINGS.map((l) => (
            <li key={l.slug}>
              <Link
                to="/personalized-christmas-movie/$slug"
                params={{ slug: l.slug }}
                className="block h-full rounded-2xl bg-white p-5 ring-1 ring-line hover:ring-evergreen"
              >
                <h2 className="font-display text-xl font-semibold text-evergreen">{l.h1}</h2>
                <p className="mt-1 text-ink-soft">{l.description}</p>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <StartCta location="ideas_index" />
        </div>
      </Block>
    </PageShell>
  );
}
