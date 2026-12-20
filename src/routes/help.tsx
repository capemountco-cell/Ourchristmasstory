import { createFileRoute, Link } from "@tanstack/react-router";

import { Prose } from "@/components/site/Prose";
import { BRAND_NAME } from "@/lib/brand";
import { GENERAL_FAQ } from "@/lib/content/faq";
import { breadcrumbs, faqPage, pageHead, type Faq } from "@/lib/seo";

export const Route = createFileRoute("/help")({
  head: () =>
    pageHead({
      path: "/help",
      title: `Help and FAQ | ${BRAND_NAME}`,
      description:
        "Answers about your personalized Christmas movie: price, the free preview, photos, delivery times, script changes and our 14-day refund.",
      schema: [faqPage(QA), breadcrumbs([["Help", "/help"]])],
    }),
  component: Page,
});

const QA: Faq[] = [
  ...GENERAL_FAQ.filter((f) => f.q !== "What is Our Christmas Story?"),
  {
    q: "Where do I find my order?",
    a: "On your order page. We don't send emails, so keep the link you saw after paying (bookmark it or save it somewhere safe). Your preview page also links to it.",
  },
];

function Page() {
  return (
    <Prose title="Help">
      {QA.map(({ q, a }) => (
        <section key={q}>
          <h2>{q}</h2>
          <p>{a}</p>
        </section>
      ))}
      <h2>Still need help?</h2>
      <p>
        Write to us at <a href="mailto:help@ourchristmasstory.org">help@ourchristmasstory.org</a>{" "}
        with your order link and we'll get back to you. You can also read our{" "}
        <Link to="/privacy">privacy policy</Link> and <Link to="/terms">terms</Link>.
      </p>
    </Prose>
  );
}
