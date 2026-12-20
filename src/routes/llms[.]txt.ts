import { createFileRoute } from "@tanstack/react-router";

import { BRAND_NAME } from "@/lib/brand";
import { ANSWERS, answerPath } from "@/lib/content/answers";
import { GENERAL_FAQ } from "@/lib/content/faq";
import { LANDINGS, landingPath } from "@/lib/content/landings";
import { HOW_PATH, HOW_STEPS, WHY_PATH } from "@/lib/content/pages";
import { ADDONS, formatPrice, LENGTHS } from "@/lib/pricing";
import { absolute, HELP_EMAIL } from "@/lib/seo";

// A plain-text summary for AI assistants and answer engines (https://llmstxt.org).
// Built from the same data as the pages, so prices and answers never drift.
function llmsTxt(): string {
  const prices = LENGTHS.map((l) => `${l.label} ${formatPrice(l.cents)}`).join(", ");
  return `# ${BRAND_NAME}

> ${BRAND_NAME} makes short, personalized animated Christmas movies starring the people you love: your partner, your children or your grandchildren, plus the family dog or cat. You answer about seven minutes of questions and add a photo of each person; the story is written from your answers and everyone is drawn as an animated character. The preview is free, you approve the script before animation, and the movie arrives within 24 hours of approval.

## Key facts

- What it is: a personalized, AI-generated animated Christmas movie, narrated and set to music.
- Who it's for: gifts for a husband or boyfriend, wife or girlfriend, a child, or grandchildren (from grandparents). Dogs and cats can be added to any movie.
- Price: the preview is free with no card. The movie is one payment, no subscription: ${prices}.
- Optional extras: ${ADDONS.song.label} (${formatPrice(ADDONS.song.cents)}), ${ADDONS.picture_book.label} (${formatPrice(ADDONS.picture_book.cents)}), ${ADDONS.letter.label} (${formatPrice(ADDONS.letter.cents)}), all three for ${formatPrice(ADDONS.bundle.cents)}; for kids' movies, ${ADDONS.bedtime_story.label} (${formatPrice(ADDONS.bedtime_story.cents)}).
- Timing: preview in minutes; script usually within a few hours of paying; movie within 24 hours of approving the script.
- Changes: up to two rounds of script changes before animation.
- Guarantee: full refund if you're not happy, within 14 days of delivery.
- Privacy: no account needed; photos are deleted once you approve your characters.
- Delivery: online only, on a private order page with downloads, a share link and a printable stocking card with a QR code.
- Payment: Stripe (Visa, Mastercard, Amex, Apple Pay, Google Pay). Prices in US dollars.
- Support: ${HELP_EMAIL}

## How it works

${HOW_STEPS.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`).join("\n")}

## Key pages

- [Home](${absolute("/")}): the product, a sample movie, prices and FAQ
- [How it works](${absolute(HOW_PATH)}): the six steps from story to movie
- [Why ${BRAND_NAME}](${absolute(WHY_PATH)}): what we promise and how it compares with other options
- [Start a free preview](${absolute("/create")}): the questions that make your movie
- [Help and FAQ](${absolute("/help")})

## Use cases

${LANDINGS.map((l) => `- [${l.h1}](${absolute(landingPath(l))}): ${l.description}`).join("\n")}

## Questions people ask

${ANSWERS.map((a) => `- [${a.question}](${absolute(answerPath(a))}): ${a.answer}`).join("\n")}

## FAQ

${GENERAL_FAQ.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Policies

- [Terms](${absolute("/terms")})
- [Privacy](${absolute("/privacy")})
- [Legal notice](${absolute("/legal")})
`;
}

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(llmsTxt(), {
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        }),
    },
  },
});
