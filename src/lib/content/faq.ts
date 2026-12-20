// The general FAQ: shown on the home page (collapsed), the help page and in /llms.txt, and
// marked up as FAQPage wherever it is visible. Answers must stay true to the product.
import { deadlineLabel, formatPrice, LENGTHS, orderDeadline } from "@/lib/pricing";
import type { Faq } from "@/lib/seo";

export const DEADLINE = orderDeadline(import.meta.env["VITE_ORDER_DEADLINE"] as string | undefined);

const prices = LENGTHS.map((l) => `${formatPrice(l.cents)} for ${l.label}`).join(", ");

export const GENERAL_FAQ: Faq[] = [
  {
    q: "What is Our Christmas Story?",
    a: "Our Christmas Story makes a short animated Christmas movie starring the people you love. You answer a few questions about them, add a photo of each person, and we write and animate a movie from your names, memories and inside jokes.",
  },
  {
    q: "How much does a personalized Christmas movie cost?",
    a: `The preview is free. The movie is a single payment: ${prices}. Optional extras include an original song, a printable picture book and a letter read at the end. There is no subscription.`,
  },
  {
    q: "Do I need to pay to see a preview?",
    a: "No. You answer the questions, add photos, and see your characters, your movie poster and the story outline for free. You only pay if you want the movie.",
  },
  {
    q: "How long does it take?",
    a: "The preview takes a few minutes. After you pay, your script is usually ready within a few hours. Once you approve it, the movie arrives within 24 hours.",
  },
  {
    q: "Will my movie arrive before Christmas?",
    a: `Order by ${deadlineLabel(DEADLINE)} for delivery before Christmas. The movie arrives within 24 hours of you approving the script.`,
  },
  {
    q: "What photos work best?",
    a: "A clear, well-lit photo of each person's face, looking at the camera, with no sunglasses. One good photo is enough. You can also describe someone instead.",
  },
  {
    q: "Can I change the story?",
    a: "Yes. Before anything is animated you read the script and can ask for changes to any chapter, up to two rounds.",
  },
  {
    q: "What if I'm not happy with my movie?",
    a: "Tell us within 14 days of delivery and we'll refund you in full.",
  },
  {
    q: "What happens to my photos?",
    a: "They're deleted as soon as you approve your characters. Your animated characters are drawn for your movie alone.",
  },
];
