// Copy for /how-it-works and /why-our-christmas-story, shared with the sitemap and /llms.txt.
import type { Faq } from "@/lib/seo";

export const HOW_PATH = "/how-it-works";
export const WHY_PATH = "/why-our-christmas-story";

export const HOW_STEPS = [
  {
    title: "Tell your story",
    text: "Choose who the movie is for: your partner, your child or your grandchildren. Then answer about seven minutes of easy questions: how you met, what they love, the jokes only your family gets.",
  },
  {
    title: "Add a photo of each person",
    text: "One clear photo of each face is enough, or describe someone instead. Add your dog or cat by breed and coat colour. We draw everyone as animated characters.",
  },
  {
    title: "See your preview free",
    text: "Your characters, your movie poster and the outline of your story appear right away. No card needed. If you don't love it, you leave and pay nothing.",
  },
  {
    title: "Choose a length and order",
    text: "Pick 90 seconds, 2 minutes or 3 minutes, add extras like an original song or a letter if you want them, and pay once through Stripe.",
  },
  {
    title: "Approve your script",
    text: "Your script is usually ready within a few hours. Read it and ask for changes to any chapter, up to two rounds, before anything is animated.",
  },
  {
    title: "Watch and share",
    text: "Your movie arrives within 24 hours of approval on your private order page, with downloads to keep, a link to share and a printable stocking card.",
  },
];

export const HOW_FAQ: Faq[] = [
  {
    q: "How long does the whole thing take?",
    a: "About seven minutes for the questions and the free preview. After you pay, the script is usually ready within a few hours, and the movie arrives within 24 hours of you approving it.",
  },
  {
    q: "Do I need to sign up?",
    a: "No. There's no account. Your draft is saved in your browser and you can keep a link to come back to it.",
  },
  {
    q: "What if I don't have good photos?",
    a: "Use the clearest photo you have of each face, or describe the person instead: hair, skin tone, glasses and facial hair. Pets are drawn from breed and coat colour.",
  },
  {
    q: "Can I change the story after I pay?",
    a: "Yes. You read the script before animation and can ask for changes to any chapter, up to two rounds.",
  },
  {
    q: "What do I receive?",
    a: "An animated, narrated movie with music, on a private order page with downloads to keep, a link to share and a printable stocking card with a QR code.",
  },
];

export const WHY_PROMISES = [
  {
    title: "About you, not a template",
    text: "The story is written from your answers: your names, how you met, your traditions and your inside jokes. Your characters are drawn for your movie alone.",
  },
  {
    title: "See it before you pay",
    text: "Characters, poster and story outline are free to preview, with no card and no account.",
  },
  {
    title: "You approve the script",
    text: "Nothing is animated until you've read the script and asked for any changes, up to two rounds.",
  },
  {
    title: "Ready within 24 hours",
    text: "Your movie arrives within 24 hours of approving the script. Nothing to ship, nothing to wait for in the post.",
  },
  {
    title: "One price, no subscription",
    text: "A single payment through Stripe. If you're not happy, tell us within 14 days of delivery for a full refund.",
  },
];

/** Comparison rows: [feature, us, template video, custom commission, DIY slideshow]. */
export const WHY_COMPARE: { feature: string; values: [string, string, string, string] }[] = [
  {
    feature: "Story written about your family",
    values: [
      "Yes, from your answers",
      "Usually a fixed script with names swapped in",
      "Yes",
      "You write it yourself",
    ],
  },
  {
    feature: "Your family as animated characters",
    values: [
      "Yes, from one photo each",
      "Usually stock characters or a pasted photo",
      "Yes",
      "Your own photos",
    ],
  },
  {
    feature: "See it before paying",
    values: [
      "Free preview: characters, poster, outline",
      "Often a sample only",
      "Usually a paid deposit first",
      "Free, but it's your time",
    ],
  },
  {
    feature: "Approve the script first",
    values: [
      "Yes, with up to two rounds of changes",
      "Rarely",
      "Usually, with revisions",
      "Not applicable",
    ],
  },
  {
    feature: "Time to receive it",
    values: [
      "Within 24 hours of approval",
      "Often minutes",
      "Typically weeks",
      "Hours of your own editing",
    ],
  },
  {
    feature: "Typical cost",
    values: [
      "One payment, shown up front",
      "Low",
      "Typically hundreds of dollars or more",
      "Free apart from your time",
    ],
  },
];

export const WHY_COLUMNS = [
  "Our Christmas Story",
  "Template video",
  "Custom animation commission",
  "DIY slideshow",
] as const;

export const WHY_FAQ: Faq[] = [
  {
    q: "How is this different from a personalized video where they insert a name?",
    a: "Template videos usually tell the same story for everyone with a name or photo swapped in. Ours is written from your answers, so the plot, the jokes and the moments are about your family, and every character is drawn from your photos.",
  },
  {
    q: "Is it made with AI?",
    a: "Yes. The script, characters and animation are made with AI from your answers and photos. You approve the script before animation, so the story is yours.",
  },
  {
    q: "Is it worth it compared with a photo book or slideshow?",
    a: "A photo book shows moments you already have. This tells your story as a movie, with your family as animated characters, narration and music. You can preview it free and decide.",
  },
  {
    q: "What if I'm not happy?",
    a: "Tell us within 14 days of delivery and we'll refund you in full.",
  },
];
