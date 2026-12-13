import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { Footer } from "@/components/site/Footer";
import {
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
import { BRAND_NAME } from "@/lib/brand";
import { deadlineLabel, orderDeadline } from "@/lib/pricing";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${BRAND_NAME} · A Christmas movie starring the people you love` },
      {
        name: "description",
        content:
          "An animated Christmas movie starring the people you love, made from your story and a photo or two. Free preview, you approve the script, ready within 24 hours.",
      },
    ],
  }),
  component: Landing,
});

const DEADLINE = orderDeadline(import.meta.env["VITE_ORDER_DEADLINE"] as string | undefined);

function Landing() {
  return (
    <div className="bg-cream pb-24 text-ink sm:pb-0">
      <Header />
      <Hero />
      <Posters />
      <HowItWorks />
      <BeforeAfter />
      <Why />
      <Reviews />
      <Pricing />
      <Guarantee />
      <Footer />
      <MobileBar />
    </div>
  );
}

/** Above the fold: the promise, then the movie itself, then the call to action. */
function Hero() {
  return (
    <section
      id="sample"
      className="scroll-mt-20 bg-evergreen px-4 pt-7 pb-12 text-center text-cream sm:px-5 sm:pt-12 sm:pb-16"
    >
      <div className="mx-auto max-w-5xl">
        <Kicker light>The gift they'll watch every year</Kicker>
        <h1 className="mt-3 font-display text-[clamp(1.2rem,6.6vw,4.5rem)] leading-[1.04] font-semibold whitespace-nowrap">
          Starring the people you love
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-base text-cream/90 sm:mt-4 sm:text-xl">
          An animated Christmas movie made from{" "}
          <span className="font-semibold text-gold">
            your names, your memories and your inside jokes.
          </span>
        </p>
        <div className="mx-auto mt-5 max-w-3xl rounded-2xl ring-1 ring-gold/40 md:max-w-[min(48rem,calc((100svh_-_30rem)*1.778))] shadow-[0_30px_70px_-25px_rgba(0,0,0,0.7)] sm:mt-8">
          <SampleMovie
            still="/examples/scene-fireplace.webp"
            fallbackPoster="/examples/scene-fireplace.webp"
          />
        </div>
        <p className="mt-3 font-display text-sm text-cream/75 italic sm:text-base">
          Press play: Matt &amp; Jess, ten Christmases in.
        </p>
        <div className="mt-6 flex flex-col items-center gap-3 sm:mt-8 sm:gap-4">
          <Cta className="w-full max-w-xs sm:w-auto sm:max-w-none" />
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1.5 text-sm text-cream/85 sm:text-base">
            {[
              "Free preview, no card needed",
              "You approve the script",
              "Ready within 24 hours",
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
