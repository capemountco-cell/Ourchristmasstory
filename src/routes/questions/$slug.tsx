import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { Block, FaqList, PageHero, PageShell, StartCta } from "@/components/site/PageShell";
import { ANSWER_BASE, ANSWERS, answerBySlug, answerPath } from "@/lib/content/answers";
import { HOW_PATH } from "@/lib/content/pages";
import { breadcrumbs, faqPage, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/questions/$slug")({
  loader: ({ params }) => {
    const answer = answerBySlug(params.slug);
    if (!answer) throw notFound();
    return answer;
  },
  head: ({ loaderData: a }) =>
    a
      ? pageHead({
          path: answerPath(a),
          title: a.title,
          description: a.description,
          type: "article",
          schema: [
            // The page's own question first, then the follow-ups.
            faqPage([{ q: a.question, a: a.answer }, ...a.faqs]),
            breadcrumbs([
              ["Questions", ANSWER_BASE],
              [a.question, answerPath(a)],
            ]),
          ],
        })
      : {},
  component: Page,
});

function Page() {
  const a = Route.useLoaderData();
  const others = ANSWERS.filter((x) => x.slug !== a.slug);
  return (
    <PageShell cta={`answer_${a.slug}_header`}>
      <PageHero
        title={a.question}
        crumbs={[
          ["Questions", ANSWER_BASE],
          [a.question, null],
        ]}
      />
      <article className="px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <p className="rounded-2xl bg-white p-5 text-lg leading-relaxed font-semibold text-evergreen ring-1 ring-line sm:p-6 sm:text-xl">
            {a.answer}
          </p>
          {a.details.map((d) => (
            <section key={d.heading} className="mt-8">
              <h2 className="font-display text-2xl font-semibold text-evergreen">{d.heading}</h2>
              <p className="mt-2 text-ink-soft">{d.text}</p>
            </section>
          ))}
          <p className="mt-8 text-ink-soft">
            Want the full picture?{" "}
            <Link to={HOW_PATH} className="underline">
              See how it works
            </Link>
            .
          </p>
        </div>
      </article>
      <Block title="Related questions" tone="deep">
        <FaqList faqs={a.faqs} open />
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link
                to="/questions/$slug"
                params={{ slug: o.slug }}
                className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-evergreen ring-1 ring-line hover:bg-cream"
              >
                {o.question}
              </Link>
            </li>
          ))}
        </ul>
      </Block>
      <Block>
        <StartCta location={`answer_${a.slug}`} />
      </Block>
    </PageShell>
  );
}
