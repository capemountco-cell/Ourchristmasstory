// Use-case landing pages: /personalized-christmas-movie/<slug>. One entry per audience or
// occasion the product really supports (see src/lib/funnel/graph.ts). The route template is
// src/routes/personalized-christmas-movie/$slug.tsx; unknown slugs 404.
import type { AddonId, Length } from "@/lib/pricing";
import type { Faq } from "@/lib/seo";

export const LANDING_BASE = "/personalized-christmas-movie";

export type Landing = {
  slug: string;
  /** Short name for links (footer, "more ideas"). */
  label: string;
  /** "<keyword> | Brand", under 60 characters with the brand. */
  title: string;
  /** Under 155 characters. */
  description: string;
  h1: string;
  intro: string;
  /** What to pick on the first screen ("Who is this movie for?"). */
  start: string;
  image: { src: string; alt: string };
  tips: { title: string; text: string }[];
  settings: { length: Length; tone: string; addons: AddonId[]; why: string };
  faqs: Faq[];
};

export const LANDINGS: Landing[] = [
  {
    slug: "for-husband",
    label: "For your husband",
    title: "Christmas Movie Gift for Your Husband",
    description:
      "A Christmas gift for your husband or boyfriend: an animated movie of your story together, from how you met to your inside jokes. Free preview.",
    h1: "A personalized Christmas movie for your husband",
    intro:
      "Most gifts for him get used and forgotten. This one is about the two of you: how you met, what he still laughs about, the little things only you know. We turn your answers and a photo of each of you into a short animated movie he can watch every Christmas.",
    start: "My boyfriend or husband",
    image: {
      src: "/examples/poster-couple.webp",
      alt: "Movie poster: Matt & Jess, Love Glides Home for Christmas",
    },
    tips: [
      {
        title: "Write the details only you know",
        text: "The nickname you use, the restaurant from your first date, the joke from your honeymoon. Specific memories are what make him recognise the story as yours.",
      },
      {
        title: "Pick a feel that fits him",
        text: "Romantic if he's the sentimental type, funny if he'd rather laugh, adventurous if your story is all road trips and wrong turns.",
      },
      {
        title: "Add the dog",
        text: "If there's a dog or cat at home, add them. They get their own animated character and a place in the story.",
      },
    ],
    settings: {
      length: "120s",
      tone: "Romantic or funny",
      addons: ["letter"],
      why: "Two minutes leaves room for how you met and where you are now. A letter at the end, read aloud by the narrator, is the part most people remember.",
    },
    faqs: [
      {
        q: "Does it work for a boyfriend as well as a husband?",
        a: "Yes. Choose \"My boyfriend or husband\" on the first screen. The questions ask how long you've been together, so the story fits whether it's your first Christmas or your thirtieth.",
      },
      {
        q: "Can I keep it a surprise?",
        a: "Yes. You need one photo of him, which can be an existing one. Everything else comes from your answers, and the movie arrives on a private link you choose when to share.",
      },
      {
        q: "What if I don't have a photo of him?",
        a: "You can describe him instead: hair, skin tone, glasses, facial hair. We draw his character from the description.",
      },
    ],
  },
  {
    slug: "for-wife",
    label: "For your wife",
    title: "Christmas Movie Gift for Your Wife",
    description:
      "A Christmas gift for your wife or girlfriend: a short animated movie of your story, written from your memories and drawn from your photos. Preview free.",
    h1: "A personalized Christmas movie for your wife",
    intro:
      "If she has everything, give her the one thing nobody else can: your story, told back to her. Answer a few questions about how you met and what you love about her, add a photo of each of you, and we make a short animated Christmas movie starring the two of you.",
    start: "My girlfriend or wife",
    image: {
      src: "/examples/scene-fireplace.webp",
      alt: "Animated couple dancing by the fireplace next to a Christmas tree",
    },
    tips: [
      {
        title: "Say what you noticed first",
        text: "One of the questions asks what you noticed about her first. Be honest and specific: it's the kind of detail that makes the story unmistakably yours.",
      },
      {
        title: "Put your traditions in",
        text: "The Christmas Eve film, the ornament you buy every year, the walk after dinner. Add them as a must-have and they become scenes.",
      },
      {
        title: "End with your own words",
        text: "Add a letter and the narrator reads it aloud over the final scene. A few sentences is enough.",
      },
    ],
    settings: {
      length: "120s",
      tone: "Romantic",
      addons: ["letter"],
      why: "Two minutes tells the story from your first meeting to today without rushing. The letter turns the ending into a message from you.",
    },
    faqs: [
      {
        q: "Does it work for a girlfriend as well as a wife?",
        a: 'Yes. Choose "My girlfriend or wife" on the first screen. The questions adapt to how long you\'ve been together.',
      },
      {
        q: "Can I see it before I pay?",
        a: "Yes. Your characters, your movie poster and the story outline are free to preview. You only pay if you want the movie made.",
      },
      {
        q: "How do I give it to her?",
        a: "You get a private link to the movie, downloads to keep, and a printable stocking card with a QR code that opens the movie.",
      },
    ],
  },
  {
    slug: "for-kids",
    label: "For kids",
    title: "Personalized Christmas Video for Kids",
    description:
      "A personalized Christmas video for kids, starring your child as an animated hero, with their name, their toys and their pets. See the preview free.",
    h1: "A personalized Christmas movie starring your child",
    intro:
      "Children love seeing themselves on screen, and this movie is all theirs: their name, their favourite toy, their best friend and the dog, in a Christmas adventure written for them. You answer the questions and add a photo; we draw your child as an animated character and make the movie.",
    start: "My child",
    image: {
      src: "/examples/poster-child.webp",
      alt: "Movie poster: Mia's Christmas, Dragons, Fire Trucks, Christmas!",
    },
    tips: [
      {
        title: "Use what they're into right now",
        text: "Dinosaurs, fire trucks, ballet, a cartoon they quote all day. Whatever they love this year belongs in the story.",
      },
      {
        title: "Add brothers, sisters and pets",
        text: "Add other kids and the family dog or cat so everyone appears. Each extra child is $4.90.",
      },
      {
        title: "Choose the feel by age",
        text: "Younger children tend to love funny and heartwarming; older kids often pick adventurous.",
      },
    ],
    settings: {
      length: "90s",
      tone: "Funny or heartwarming",
      addons: ["bedtime_story"],
      why: "Ninety seconds holds a young child's attention and is easy to watch again and again. The bedtime audio story lets the adventure carry on at night.",
    },
    faqs: [
      {
        q: "What ages is it for?",
        a: "Any age. The questions ask your child's age, from toddlers to teenagers, and the story is written to suit it.",
      },
      {
        q: "Is my child's photo kept?",
        a: "No. Photos are deleted as soon as you approve the characters. You can also describe your child instead of uploading a photo.",
      },
      {
        q: "Can it be for a birthday instead of Christmas?",
        a: 'Yes. The occasions include Christmas, birthday, "proud of you", "to say I love you" and "just because".',
      },
    ],
  },
  {
    slug: "from-grandparents",
    label: "From grandparents",
    title: "Christmas Movie from Grandparents",
    description:
      "A Christmas gift from grandma and grandpa: an animated movie starring your grandchildren, with your names in the credits. Free preview, ready in 24 hours.",
    h1: "A Christmas movie from grandma and grandpa",
    intro:
      "For grandparents who live far away, or just want to give something the grandchildren will remember. Tell us about them, add a photo of each, and we make an animated Christmas movie that stars your grandchildren and ends with a message from you.",
    start: "My grandchild",
    image: {
      src: "/examples/scene-rink.webp",
      alt: "Animated family skating on an outdoor rink at Christmas",
    },
    tips: [
      {
        title: "Include every grandchild",
        text: "Tell us how many grandchildren to include and each one gets their own character, so nobody is left out.",
      },
      {
        title: "Borrow photos from the parents",
        text: "A recent, clear photo of each child's face works best. Ask the parents to send their favourites.",
      },
      {
        title: "Sign it from both of you",
        text: 'Choose "From Grandma and Grandpa" and add a letter. The narrator reads it at the end.',
      },
    ],
    settings: {
      length: "120s",
      tone: "Heartwarming",
      addons: ["letter"],
      why: "Two minutes gives every grandchild a moment on screen. The letter makes it a message from you, in your words.",
    },
    faqs: [
      {
        q: "Can I include several grandchildren?",
        a: "Yes. You choose how many grandchildren are in the movie and each gets their own animated character.",
      },
      {
        q: "We're not good with technology. Is it hard?",
        a: "No. It's a series of simple questions, one per screen, and takes about seven minutes. You need a photo of each grandchild, or you can describe them.",
      },
      {
        q: "How do the grandchildren watch it?",
        a: "You get a private link that works on any phone, tablet or computer, plus a printable stocking card with a QR code that opens the movie.",
      },
    ],
  },
  {
    slug: "for-couples",
    label: "For couples",
    title: "Christmas Movie for Couples",
    description:
      "An animated Christmas movie about the two of you: how you met, your traditions, your inside jokes. A gift for your partner you can watch together.",
    h1: "A personalized Christmas movie for couples",
    intro:
      "Your relationship has a story, and it deserves better than a photo slideshow. Tell us where you met, how it started and what sums you up today, and we animate it as a short Christmas movie starring the two of you.",
    start: "My boyfriend or husband, or My girlfriend or wife",
    image: {
      src: "/examples/poster-couple.webp",
      alt: "Movie poster: Matt & Jess, Love Glides Home for Christmas",
    },
    tips: [
      {
        title: "Start at the beginning",
        text: "Where you met and how it started are the opening scenes. The odder the story, the better the movie.",
      },
      {
        title: "Use your own words",
        text: "Inside jokes, nicknames and sayings work best written exactly as you say them.",
      },
      {
        title: "Plan a viewing",
        text: "Watch it together on Christmas Eve, or send the link from across the world if you're apart this year.",
      },
    ],
    settings: {
      length: "180s",
      tone: "Romantic",
      addons: ["bundle"],
      why: "Three minutes tells the whole story, from the day you met to today. The bundle adds an original song, a picture book and your letter.",
    },
    faqs: [
      {
        q: "Can we make it together?",
        a: "One of you answers the questions, but you can sit down and do it together. You'll both appear as characters.",
      },
      {
        q: "We're spending Christmas apart. Does that work?",
        a: "Yes. The movie arrives on a private link that plays on any phone or computer, so you can watch at the same time from different places.",
      },
    ],
  },
  {
    slug: "anniversary-gift",
    label: "Anniversary gift",
    title: "Animated Movie Anniversary Gift",
    description:
      "An anniversary gift that tells your love story as a short animated movie, written from your memories. Preview your poster free, then approve the script.",
    h1: "An animated movie of your love story, for your anniversary",
    intro:
      "Anniversaries are for looking back. This gift does it for you: from the place you met to the life you've built, told as a short animated movie with the two of you as the stars. It works for a first anniversary or a fortieth.",
    start: "My boyfriend or husband, or My girlfriend or wife",
    image: {
      src: "/examples/scene-fireplace.webp",
      alt: "Animated couple dancing by the fireplace next to a Christmas tree",
    },
    tips: [
      {
        title: "Choose the anniversary occasion",
        text: 'On the occasion screen, pick "Our anniversary" or "Wedding anniversary" so the story is written around the milestone.',
      },
      {
        title: "Mark the years",
        text: "Tell us how long you've been together. The story fits a new couple differently from one with decades behind them.",
      },
      {
        title: "Add your song",
        text: "The song add-on writes an original song about the two of you, played under the credits.",
      },
    ],
    settings: {
      length: "180s",
      tone: "Romantic",
      addons: ["song", "letter"],
      why: "Three minutes covers the years properly. The song and a letter make the ending feel like a celebration.",
    },
    faqs: [
      {
        q: "Is it only for Christmas?",
        a: 'No. Christmas is one occasion; others include your anniversary, wedding anniversary, a birthday, "to say I love you" and "just because".',
      },
      {
        q: "Can the song use our real wedding song?",
        a: "The song add-on is an original song written about you. You can mention your wedding song as a must-have and the story will reference it.",
      },
    ],
  },
  {
    slug: "with-your-dog",
    label: "With your dog or cat",
    title: "Christmas Movie with Your Dog or Cat",
    description:
      "Put your dog or cat in a personalized Christmas movie: we draw your pet as an animated character next to your family. Free preview, no card needed.",
    h1: "A Christmas movie starring you and your dog or cat",
    intro:
      "Pets are family, so they belong in the movie. Add your dog or cat, choose the breed and coat colour, and they appear as an animated character alongside the people you love. Pets can join any movie: for your partner, your child or your grandchildren.",
    start: 'Anyone, then pick "A dog" or "A cat" when asked who else is in the movie',
    image: {
      src: "/examples/scene-fireplace.webp",
      alt: "Animated couple by the fireplace with their black Labrador in a red scarf",
    },
    tips: [
      {
        title: "Pick the closest breed",
        text: "Choose from the list of common breeds, or mixed breed, and the coat colour. That's what we use to draw your pet.",
      },
      {
        title: "Use their real name",
        text: "Your pet's name appears in the story and in the credits, so use the one you actually call them.",
      },
      {
        title: "Give them a scene",
        text: "Mention their habits as a must-have: stealing socks, guarding the tree, refusing the Christmas jumper.",
      },
    ],
    settings: {
      length: "120s",
      tone: "Funny",
      addons: [],
      why: "Two minutes leaves room for your pet to get a moment of their own. Funny suits most pet stories.",
    },
    faqs: [
      {
        q: "Can I add both a dog and a cat?",
        a: "Yes. When asked who else is in the movie, pick as many as you like: a dog, a cat, and kids.",
      },
      {
        q: "Do I need a photo of my pet?",
        a: "No. Pets are drawn from the breed and coat colour you choose, plus their name.",
      },
    ],
  },
  {
    slug: "last-minute-gift",
    label: "Last-minute gift",
    title: "Last-Minute Christmas Gift Idea",
    description:
      "A last-minute personalized Christmas gift: no shipping, made from your story, delivered online within 24 hours of approving the script.",
    h1: "A last-minute Christmas gift that doesn't feel last-minute",
    intro:
      "No shipping, no queues, no gift card. You spend about seven minutes answering questions about someone you love, approve the script, and their animated Christmas movie arrives on a private link within 24 hours. It feels like you planned it for months.",
    start: "Whoever the movie is for",
    image: {
      src: "/examples/poster-child.webp",
      alt: "Movie poster: Mia's Christmas, Dragons, Fire Trucks, Christmas!",
    },
    tips: [
      {
        title: "Check the order deadline",
        text: "The order deadline for delivery before Christmas is shown on the home page. Order before it and approve your script promptly.",
      },
      {
        title: "Approve the script quickly",
        text: "The 24 hours start when you approve the script, so read it as soon as it's ready, usually within a few hours of paying.",
      },
      {
        title: "Print the stocking card",
        text: "Every movie comes with a printable card with a QR code that opens the movie, so there's something to put under the tree.",
      },
    ],
    settings: {
      length: "90s",
      tone: "Whatever suits them",
      addons: ["letter"],
      why: "Ninety seconds is the quickest to make and still tells a full story. A letter adds a personal note without extra waiting.",
    },
    faqs: [
      {
        q: "How fast can I get it?",
        a: "The preview takes a few minutes. After you pay, the script is usually ready within a few hours, and the movie arrives within 24 hours of you approving it.",
      },
      {
        q: "Is there anything to ship?",
        a: "No. The movie is delivered online, with downloads to keep and a printable stocking card.",
      },
      {
        q: "What if it isn't ready in time?",
        a: "If we can't deliver, we refund you. And if you're not happy with the movie, tell us within 14 days of delivery for a full refund.",
      },
    ],
  },
];

export const landingBySlug = (slug: string) => LANDINGS.find((l) => l.slug === slug);
export const landingPath = (l: Landing) => `${LANDING_BASE}/${l.slug}`;
