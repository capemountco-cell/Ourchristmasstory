import { createFileRoute, redirect } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { Footer } from "@/components/site/Footer";
import {
  AiSampleNote,
  BeforeAfter,
  Cta,
  Guarantee,
  Header,
  HowItWorks,
  Kicker,
  MobileBar,
  Posters,
  Pricing,
  Reviews,
  Why,
} from "@/components/site/landing";
import { SampleMovie } from "@/components/site/SampleMovie";
import { ANGLES, isAngleSlug, type Angle } from "@/lib/angles";
import { BRAND_NAME, SITE_URL } from "@/lib/brand";
import { deadlineLabel, orderDeadline } from "@/lib/pricing";

// Ad landing pages (one per Meta ad angle). Same sections and order flow as `/`, with a hero
// that matches the ad. Ad-only duplicates of the homepage, so they are kept out of search.
export const Route = createFileRoute("/for/$angle")({
  beforeLoad: ({ params, location }) => {
    // Ad traffic never sees a 404: an unknown angle goes to the homepage, query string intact.
    if (!isAngleSlug(params.angle)) throw redirect({ href: `/${location.searchStr}` });
  },
  head: ({ params }) => {
    if (!isAngleSlug(params.angle)) return {};
    const a = ANGLES[params.angle];
    const title = `${a.title} · ${BRAND_NAME}`;
    return {
      meta: [
        { title },
        { name: "description", content: a.description },
        { name: "robots", content: "noindex, follow" },
        { property: "og:title", content: title },
        { property: "og:description", content: a.description },
        { property: "og:url", content: `${SITE_URL}/for/${params.angle}` },
        { property: "og:image", content: `${SITE_URL}/examples/scene-fireplace.webp` },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: a.description },
        { name: "twitter:image", content: `${SITE_URL}/examples/scene-fireplace.webp` },
      ],
    };
  },
  component: AnglePage,
});

const DEADLINE = orderDeadline(import.meta.env["VITE_ORDER_DEADLINE"] as string | undefined);

function AnglePage() {
  const { angle } = Route.useParams();
  if (!isAngleSlug(angle)) return null;
  return (
    <div className="bg-cream pb-24 text-ink sm:pb-0">
      <Header />
      <AngleHero a={ANGLES[angle]} />
      <Posters labelSamples />
      <HowItWorks adCopy />
      <BeforeAfter labelSamples />
      <Why labelSamples />
      <Reviews />
      <Pricing />
      <Guarantee />
      <Footer />
      <MobileBar />
    </div>
  );
}

/** The homepage hero with the ad's headline, and the sample movie labelled as AI-generated. */
function AngleHero({ a }: { a: Angle }) {
  return (
    <section
      id="sample"
      className="scroll-mt-20 bg-evergreen px-4 pt-7 pb-12 text-center text-cream sm:px-5 sm:pt-12 sm:pb-16"
    >
      <div className="mx-auto max-w-5xl">
        <Kicker light>{a.kicker}</Kicker>
        <h1 className="mx-auto mt-3 max-w-4xl font-display text-[clamp(2rem,8vw,4.25rem)] leading-[1.06] font-semibold text-balance">
          {a.headline(DEADLINE)}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-base text-cream/90 sm:mt-4 sm:text-xl">
          {a.subhead}
        </p>
        <div className="mx-auto mt-5 max-w-3xl rounded-2xl ring-1 ring-gold/40 md:max-w-[min(48rem,calc((100svh_-_30rem)*1.778))] shadow-[0_30px_70px_-25px_rgba(0,0,0,0.7)] sm:mt-8">
          <SampleMovie
            still="/examples/scene-fireplace.webp"
            fallbackPoster="/examples/scene-fireplace.webp"
          />
        </div>
        <AiSampleNote light className="mt-3">
          Sample movie: Matt &amp; Jess, ten Christmases in. Made with AI; they are not real
          customers.
        </AiSampleNote>
        <div className="mt-6 flex flex-col items-center gap-3 sm:mt-8 sm:gap-4">
          <Cta className="w-full max-w-xs sm:w-auto sm:max-w-none" />
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1.5 text-sm text-cream/85 sm:text-base">
            {[
              "Free preview, no card needed",
              "You approve the script",
              "Usually ready within a day",
            ].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="size-4 text-gold" aria-hidden /> {t}
              </li>
            ))}
          </ul>
          <p className="text-sm text-cream/70">
            Order by <strong className="text-cream">{deadlineLabel(DEADLINE)}</strong> for delivery
            before Christmas.
          </p>
        </div>
      </div>
    </section>
  );
}
