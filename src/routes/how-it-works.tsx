import { createFileRoute, Link } from "@tanstack/react-router";

import { Block, FaqList, PageHero, PageShell, StartCta, Steps } from "@/components/site/PageShell";
import { BRAND_NAME } from "@/lib/brand";
import { HOW_FAQ, HOW_PATH, HOW_STEPS, WHY_PATH } from "@/lib/content/pages";
import { formatPrice, LENGTHS } from "@/lib/pricing";
import { absolute, breadcrumbs, faqPage, OG_IMAGE, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/how-it-works")({
  head: () =>
    pageHead({
      path: HOW_PATH,
      title: `How a Personalized Christmas Movie Works | ${BRAND_NAME}`,
      description:
        "Six steps from your story to an animated Christmas movie: answer questions, add photos, preview free, approve the script, watch within 24 hours.",
      schema: [
        {
          "@type": "HowTo",
          name: "How to make a personalized Christmas movie",
          description:
            "Turn your family's story and a photo of each person into an animated Christmas movie.",
          image: OG_IMAGE,
          totalTime: "PT7M",
          supply: [{ "@type": "HowToSupply", name: "A clear photo of each person (optional)" }],
          step: HOW_STEPS.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.title,
            text: s.text,
            url: `${absolute(HOW_PATH)}#step-${i + 1}`,
          })),
        },
        faqPage(HOW_FAQ),
        breadcrumbs([["How it works", HOW_PATH]]),
      ],
    }),
  component: Page,
});

function Page() {
  return (
    <PageShell cta="how_header">
      <PageHero
        kicker="How it works"
        title="How your personalized Christmas movie is made"
        crumbs={[["How it works", null]]}
      >
        <p className="mx-auto mt-4 max-w-2xl text-cream/90 sm:text-lg">
          From a few minutes of questions to an animated movie starring the people you love. You see
          it free before you pay, and nothing is animated until you approve the script.
        </p>
        <div className="mt-8">
          <StartCta location="how_hero" light />
        </div>
      </PageHero>

      <Block title="Six steps, start to finish">
        <Steps steps={HOW_STEPS} anchors />
      </Block>

      <Block title="What it costs" tone="deep">
        <p className="text-center text-ink-soft">
          The preview is free. The movie is one payment, no subscription:
        </p>
        <ul className="mx-auto mt-6 grid max-w-xl gap-3 sm:grid-cols-3">
          {LENGTHS.map((l) => (
            <li key={l.id} className="rounded-2xl bg-white px-4 py-5 text-center ring-1 ring-line">
              <p className="font-display text-lg text-evergreen">{l.label}</p>
              <p className="mt-1 font-display text-3xl font-semibold text-evergreen tabular-nums">
                {formatPrice(l.cents)}
              </p>
              <p className="mt-1 text-sm text-ink-soft">{l.shots} animated scenes</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-sm text-ink-soft">
          14-day money-back guarantee.{" "}
          <Link to={WHY_PATH} className="underline">
            Why families choose {BRAND_NAME}
          </Link>
        </p>
      </Block>

      <Block title="Questions about how it works">
        <FaqList faqs={HOW_FAQ} />
        <div className="mt-10">
          <StartCta location="how_bottom" />
        </div>
      </Block>
    </PageShell>
  );
}
