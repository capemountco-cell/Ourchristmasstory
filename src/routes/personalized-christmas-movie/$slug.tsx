import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { Block, FaqList, PageHero, PageShell, StartCta, Steps } from "@/components/site/PageShell";
import {
  LANDING_BASE,
  LANDINGS,
  landingBySlug,
  landingPath,
  type Landing,
} from "@/lib/content/landings";
import { BRAND_NAME } from "@/lib/brand";
import { HOW_PATH } from "@/lib/content/pages";
import { ADDONS, formatPrice, LENGTHS } from "@/lib/pricing";
import { absolute, breadcrumbs, faqPage, pageHead, PRICE_FROM, PRICE_TO, PRODUCT } from "@/lib/seo";

export const Route = createFileRoute("/personalized-christmas-movie/$slug")({
  loader: ({ params }) => {
    const landing = landingBySlug(params.slug);
    if (!landing) throw notFound();
    return landing;
  },
  head: ({ loaderData: l }) =>
    l
      ? pageHead({
          path: landingPath(l),
          title: `${l.title} | ${BRAND_NAME}`,
          description: l.description,
          image: absolute(l.image.src),
          schema: [
            {
              ...PRODUCT,
              "@id": `${absolute(landingPath(l))}#product`,
              name: l.h1,
              description: l.description,
              url: absolute(landingPath(l)),
              image: absolute(l.image.src),
            },
            faqPage(l.faqs),
            breadcrumbs([
              ["Christmas movie ideas", LANDING_BASE],
              [l.label, landingPath(l)],
            ]),
          ],
        })
      : {},
  component: Page,
});

const steps = (l: Landing) => [
  {
    title: "Start your free preview",
    text: `On the first screen, choose "${l.start}".`,
  },
  {
    title: "Answer the questions",
    text: "About seven minutes: names, memories, traditions and the details that make the story yours.",
  },
  {
    title: "Add a photo of each person",
    text: "One clear face photo each, or describe them. Your characters and movie poster appear right away, free.",
  },
  {
    title: "Approve the script, then watch",
    text: "Read the script and ask for changes. The movie arrives within 24 hours of your approval.",
  },
];

function Page() {
  const l = Route.useLoaderData();
  const length = LENGTHS.find((x) => x.id === l.settings.length)!;
  const others = LANDINGS.filter((x) => x.slug !== l.slug);
  return (
    <PageShell cta={`landing_${l.slug}_header`}>
      <PageHero
        title={l.h1}
        crumbs={[
          ["Christmas movie ideas", LANDING_BASE],
          [l.label, null],
        ]}
      >
        <p className="mx-auto mt-4 max-w-2xl text-cream/90 sm:text-lg">{l.intro}</p>
        <div className="mt-8">
          <StartCta location={`landing_${l.slug}`} light />
        </div>
        <p className="mt-4 text-sm text-cream/70">
          Movies ${PRICE_FROM} to ${PRICE_TO}, paid once · 14-day money-back guarantee
        </p>
      </PageHero>

      <section className="bg-evergreen-deep px-5 py-10">
        <figure className="mx-auto max-w-sm">
          <img
            src={l.image.src}
            alt={l.image.alt}
            className="w-full rounded-md bg-cream p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]"
            loading="lazy"
          />
          <figcaption className="mt-3 text-center text-sm text-cream/70">
            Example artwork, made with AI-generated people
          </figcaption>
        </figure>
      </section>

      <Block title="Tips for a great movie">
        <ul className="grid gap-4 sm:grid-cols-3">
          {l.tips.map((t) => (
            <li key={t.title} className="rounded-2xl bg-white p-5 ring-1 ring-line">
              <h3 className="font-display text-lg font-semibold text-evergreen">{t.title}</h3>
              <p className="mt-1 text-ink-soft">{t.text}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="What we'd recommend" tone="deep">
        <dl className="mx-auto grid max-w-xl gap-3 rounded-2xl bg-white p-5 ring-1 ring-line sm:p-6">
          <div className="flex justify-between gap-4">
            <dt className="font-semibold">Length</dt>
            <dd className="text-right text-ink-soft">
              {length.label} · {formatPrice(length.cents)}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="font-semibold">Feel</dt>
            <dd className="text-right text-ink-soft">{l.settings.tone}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="font-semibold">Extras</dt>
            <dd className="text-right text-ink-soft">
              {l.settings.addons.length
                ? l.settings.addons
                    .map((a) => `${ADDONS[a].label} (+${formatPrice(ADDONS[a].cents)})`)
                    .join(", ")
                : "None needed"}
            </dd>
          </div>
          <p className="border-t border-line pt-3 text-sm text-ink-soft">{l.settings.why}</p>
        </dl>
      </Block>

      <Block title="How to make it">
        <Steps steps={steps(l)} />
        <p className="mt-6 text-center text-ink-soft">
          <Link to={HOW_PATH} className="underline">
            More on how it works
          </Link>
        </p>
      </Block>

      <Block title="Questions" tone="deep">
        <FaqList faqs={l.faqs} open />
        <div className="mt-10">
          <StartCta location={`landing_${l.slug}_bottom`} />
        </div>
      </Block>

      <Block title="More Christmas movie ideas">
        <ul className="flex flex-wrap justify-center gap-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link
                to="/personalized-christmas-movie/$slug"
                params={{ slug: o.slug }}
                className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-evergreen ring-1 ring-line hover:bg-cream-deep"
              >
                {o.label}
              </Link>
            </li>
          ))}
        </ul>
      </Block>
    </PageShell>
  );
}
