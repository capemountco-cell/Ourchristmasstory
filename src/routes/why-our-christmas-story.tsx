import { createFileRoute, Link } from "@tanstack/react-router";

import { Block, FaqList, PageHero, PageShell, StartCta } from "@/components/site/PageShell";
import { BRAND_NAME } from "@/lib/brand";
import {
  HOW_PATH,
  WHY_COLUMNS,
  WHY_COMPARE,
  WHY_FAQ,
  WHY_PATH,
  WHY_PROMISES,
} from "@/lib/content/pages";
import { breadcrumbs, faqPage, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/why-our-christmas-story")({
  head: () =>
    pageHead({
      path: WHY_PATH,
      title: `Why Our Christmas Story | Personalized Christmas Movie`,
      description:
        "A Christmas movie written about your family, not a template: free preview, you approve the script, ready in 24 hours, one payment with a 14-day refund.",
      schema: [faqPage(WHY_FAQ), breadcrumbs([[`Why ${BRAND_NAME}`, WHY_PATH]])],
    }),
  component: Page,
});

function Page() {
  return (
    <PageShell cta="why_header">
      <PageHero
        kicker={`Why ${BRAND_NAME}`}
        title="A Christmas movie about your family, not a template"
        crumbs={[[`Why ${BRAND_NAME}`, null]]}
      >
        <p className="mx-auto mt-4 max-w-2xl text-cream/90 sm:text-lg">
          Your names, your memories and your inside jokes, animated. See it free before you pay,
          approve the script, and watch it within 24 hours.
        </p>
        <div className="mt-8">
          <StartCta location="why_hero" light />
        </div>
      </PageHero>

      <Block title="What we promise">
        <ul className="grid gap-4 sm:grid-cols-2">
          {WHY_PROMISES.map((p) => (
            <li key={p.title} className="rounded-2xl bg-white p-5 ring-1 ring-line">
              <h3 className="font-display text-xl font-semibold text-evergreen">{p.title}</h3>
              <p className="mt-1 text-ink-soft">{p.text}</p>
            </li>
          ))}
        </ul>
      </Block>

      <section className="bg-cream-deep px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center font-display text-2xl leading-tight font-semibold text-evergreen sm:text-4xl">
            How it compares
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-ink-soft">
            The usual ways to give a personal Christmas video, in general terms. Other services
            differ, so check what each one offers.
          </p>
          <div className="mt-8 overflow-x-auto rounded-2xl bg-white ring-1 ring-line">
            <table className="w-full min-w-[44rem] text-left text-sm">
              <caption className="sr-only">
                {BRAND_NAME} compared with template videos, custom commissions and DIY slideshows
              </caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="p-4 font-semibold">
                    <span className="sr-only">Feature</span>
                  </th>
                  {WHY_COLUMNS.map((c, i) => (
                    <th
                      key={c}
                      scope="col"
                      className={`p-4 font-semibold ${i === 0 ? "bg-evergreen text-cream" : "text-evergreen"}`}
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {WHY_COMPARE.map((r) => (
                  <tr key={r.feature} className="border-b border-line last:border-0">
                    <th scope="row" className="p-4 font-semibold">
                      {r.feature}
                    </th>
                    {r.values.map((v, i) => (
                      <td
                        key={i}
                        className={`p-4 ${i === 0 ? "bg-evergreen/5 font-semibold text-evergreen" : "text-ink-soft"}`}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-center text-sm text-ink-soft">
            Want the details?{" "}
            <Link to={HOW_PATH} className="underline">
              See how it works
            </Link>
            .
          </p>
        </div>
      </section>

      <Block title="Questions">
        <FaqList faqs={WHY_FAQ} />
        <div className="mt-10">
          <StartCta location="why_bottom" />
        </div>
      </Block>
    </PageShell>
  );
}
