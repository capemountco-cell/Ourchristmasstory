import { createFileRoute, Link } from "@tanstack/react-router";

import { Block, PageHero, PageShell, StartCta } from "@/components/site/PageShell";
import { BRAND_NAME } from "@/lib/brand";
import { ANSWER_BASE, ANSWERS } from "@/lib/content/answers";
import { breadcrumbs, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/questions/")({
  head: () =>
    pageHead({
      path: ANSWER_BASE,
      title: `Questions About ${BRAND_NAME}`,
      description:
        "Straight answers about Our Christmas Story: is it legit, how much it costs, whether it's free and how long your personalized Christmas movie takes.",
      schema: [breadcrumbs([["Questions", ANSWER_BASE]])],
    }),
  component: Page,
});

function Page() {
  return (
    <PageShell cta="questions_header">
      <PageHero title={`Questions about ${BRAND_NAME}`} crumbs={[["Questions", null]]} />
      <Block>
        <ul className="grid gap-4">
          {ANSWERS.map((a) => (
            <li key={a.slug}>
              <Link
                to="/questions/$slug"
                params={{ slug: a.slug }}
                className="block rounded-2xl bg-white p-5 ring-1 ring-line hover:ring-evergreen"
              >
                <h2 className="font-display text-xl font-semibold text-evergreen">{a.question}</h2>
                <p className="mt-1 text-ink-soft">{a.answer}</p>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <StartCta location="questions_index" />
        </div>
      </Block>
    </PageShell>
  );
}
