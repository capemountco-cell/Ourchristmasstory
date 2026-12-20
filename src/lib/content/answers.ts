// Answer pages for the questions people search about the brand: /questions/<slug>.
// The first sentence of `answer` is the direct answer; keep it true and short.
import { DEADLINE } from "@/lib/content/faq";
import { ADDONS, deadlineLabel, EXTRA_KID_CENTS, formatPrice, LENGTHS } from "@/lib/pricing";
import type { Faq } from "@/lib/seo";

export const ANSWER_BASE = "/questions";

export type Answer = {
  slug: string;
  /** The question as people type it; also the H1. */
  question: string;
  /** Short label for links. */
  label: string;
  title: string;
  description: string;
  /** Direct answer, first sentence first. */
  answer: string;
  /** Supporting paragraphs. */
  details: { heading: string; text: string }[];
  faqs: Faq[];
};

const [short, mid, long] = LENGTHS;
const priceList = LENGTHS.map((l) => `${l.label}: ${formatPrice(l.cents)}`).join(" · ");

export const ANSWERS: Answer[] = [
  {
    slug: "is-our-christmas-story-legit",
    question: "Is Our Christmas Story legit?",
    label: "Is it legit?",
    title: "Is Our Christmas Story Legit? | Our Christmas Story",
    description:
      "Yes. You see your characters and poster free before paying, approve the script first, pay securely through Stripe, and have a 14-day money-back guarantee.",
    answer:
      "Yes. Our Christmas Story is set up so you never pay for something you haven't seen: your characters, movie poster and story outline are free to preview, you approve the script before anything is animated, and payment goes through Stripe with a 14-day money-back guarantee.",
    details: [
      {
        heading: "You see it before you pay",
        text: "You answer the questions and add photos without entering a card. Your animated characters, your poster and the outline of your story appear right away. If you don't like them, you leave and pay nothing.",
      },
      {
        heading: "Payment is handled by Stripe",
        text: "We never see your card details. Checkout is run by Stripe and accepts Visa, Mastercard, Amex, Apple Pay and Google Pay. It's a single payment with no subscription.",
      },
      {
        heading: "You approve the script",
        text: "After you pay, we write your script and you read it before animation. You can ask for changes to any chapter, up to two rounds.",
      },
      {
        heading: "Full refund within 14 days",
        text: "If the movie isn't what you hoped for, email us within 14 days of delivery and we refund you in full. If we can't deliver in time, we refund you too.",
      },
      {
        heading: "What it is, honestly",
        text: "The movies, characters and images are made with AI from your answers and photos. The examples on our site use AI-generated people, not real customers.",
      },
    ],
    faqs: [
      {
        q: "Who do I contact if something goes wrong?",
        a: "Email help@ourchristmasstory.org with your order link and we'll get back to you.",
      },
      {
        q: "What happens to the photos I upload?",
        a: "They're deleted as soon as you approve your characters.",
      },
    ],
  },
  {
    slug: "how-much-does-our-christmas-story-cost",
    question: "How much does Our Christmas Story cost?",
    label: "How much does it cost?",
    title: "How Much Does Our Christmas Story Cost?",
    description: `The preview is free. A personalized Christmas movie costs ${formatPrice(short!.cents)} to ${formatPrice(long!.cents)}, paid once, depending on length. Extras are optional.`,
    answer: `A movie costs ${formatPrice(short!.cents)} for ${short!.label}, ${formatPrice(mid!.cents)} for ${mid!.label} or ${formatPrice(long!.cents)} for ${long!.label}, paid once with no subscription, and the preview is free.`,
    details: [
      {
        heading: "Movie prices",
        text: `${priceList}. Every length is animated, narrated and set to music, and comes with a printable stocking card.`,
      },
      {
        heading: "Optional extras",
        text: `An original song in the end credits (${formatPrice(ADDONS.song.cents)}), a printable picture book (${formatPrice(ADDONS.picture_book.cents)}), your letter read at the end (${formatPrice(ADDONS.letter.cents)}), or all three for ${formatPrice(ADDONS.bundle.cents)}. For kids' movies, a bedtime audio story (${formatPrice(ADDONS.bedtime_story.cents)}).`,
      },
      {
        heading: "More than one child",
        text: `Each extra child in the movie adds ${formatPrice(EXTRA_KID_CENTS)}. Pets are included at no extra cost.`,
      },
      {
        heading: "What's free",
        text: "Answering the questions, your animated characters, your movie poster and the story outline. You only pay if you want the movie made.",
      },
    ],
    faqs: [
      {
        q: "Is there a subscription?",
        a: "No. You pay once, at checkout, through Stripe.",
      },
      {
        q: "Can I get a refund?",
        a: "Yes. Tell us within 14 days of delivery and we refund you in full.",
      },
    ],
  },
  {
    slug: "is-our-christmas-story-free",
    question: "Is Our Christmas Story free?",
    label: "Is it free?",
    title: "Is Our Christmas Story Free? | Our Christmas Story",
    description: `The preview is free with no card needed: characters, poster and story outline. The finished movie is a one-time payment from ${formatPrice(short!.cents)}.`,
    answer: `The preview is free and needs no card; the finished movie is a one-time payment starting at ${formatPrice(short!.cents)}.`,
    details: [
      {
        heading: "What you get for free",
        text: "You answer the questions and add a photo of each person. We draw your animated characters, design your movie poster and outline your story, all before you pay anything.",
      },
      {
        heading: "What you pay for",
        text: `Writing the full script, animating it, narration and music. ${priceList}.`,
      },
      {
        heading: "No surprise charges",
        text: "There's no subscription and no trial that turns into a payment. You pay once at checkout, and only if you choose to.",
      },
    ],
    faqs: [
      {
        q: "Do I need to create an account?",
        a: "No. Your draft is saved in your browser, and you can save a link to come back to it.",
      },
      {
        q: "Can I download the free poster?",
        a: "The free preview shows your characters, poster and outline on your preview page. Downloads to keep come with the finished movie.",
      },
    ],
  },
  {
    slug: "how-long-does-our-christmas-story-take",
    question: "How long does Our Christmas Story take?",
    label: "How long does it take?",
    title: "How Long Does Our Christmas Story Take?",
    description:
      "The free preview takes about 7 minutes. Your script is usually ready within hours of paying, and the movie arrives within 24 hours of approving it.",
    answer:
      "Your movie arrives within 24 hours of approving the script: the free preview takes about seven minutes, and the script is usually ready within a few hours of paying.",
    details: [
      {
        heading: "Step by step",
        text: "About seven minutes of questions and photos. Your characters and poster appear right away. After you pay, the script is usually ready within a few hours. Once you approve it, animation takes up to 24 hours.",
      },
      {
        heading: "Before Christmas",
        text: `Order by ${deadlineLabel(DEADLINE)} for delivery before Christmas, and approve your script promptly. If we can't deliver in time, we refund you.`,
      },
      {
        heading: "Asking for changes",
        text: "If you ask for script changes, the new version comes back to you to approve, and the 24 hours start from your final approval.",
      },
    ],
    faqs: [
      {
        q: "Where does the movie arrive?",
        a: "On your private order page, with a link to share and downloads to keep.",
      },
      {
        q: "Is there anything shipped?",
        a: "No. Everything is delivered online, including a printable stocking card.",
      },
    ],
  },
];

export const answerBySlug = (slug: string) => ANSWERS.find((a) => a.slug === slug);
export const answerPath = (a: Answer) => `${ANSWER_BASE}/${a.slug}`;
