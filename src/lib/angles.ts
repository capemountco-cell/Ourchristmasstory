// Ad landing pages: one per Meta ad angle, served at /for/$angle. Each headline matches its
// ad; everything below the hero is the homepage's own sections. Delivery is "usually within a
// day" here, never a fixed number of hours, and no page invents reviews, counts or timers.

export const ANGLE_SLUGS = [
  "order-by-christmas-eve",
  "too-late-to-ship",
  "not-another-candle",
  "apart-this-christmas",
  "for-parents",
  "your-names-in-the-credits",
] as const;

export type AngleSlug = (typeof ANGLE_SLUGS)[number];

export type Angle = {
  /** The ad's angle id, for reporting. */
  key: string;
  kicker: string;
  /** Hero headline; the deadline angle reads the configured order deadline. */
  headline: (deadline: Date) => string;
  subhead: string;
  /** <title>, og:title. */
  title: string;
  /** meta description, og:description. */
  description: string;
};

/** "Dec 24" in Pacific time, the zone the order deadline is set in. */
export const shortDeadline = (d: Date) =>
  d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "America/Los_Angeles",
  });

export const ANGLES: Record<AngleSlug, Angle> = {
  "order-by-christmas-eve": {
    key: "deadline",
    kicker: "Made and delivered online",
    headline: (d) => `Order by ${shortDeadline(d)}. Ready for Christmas.`,
    subhead:
      "Nothing to wrap, nothing to post. Tell us your story and your family's animated Christmas movie arrives as a private link, usually within a day of approving the script.",
    title: "Order by Christmas Eve, ready for Christmas",
    description:
      "A last-minute gift that needs no shipping: an animated Christmas movie starring your family. Free preview, you approve the script, usually ready within a day.",
  },
  "too-late-to-ship": {
    key: "no_shipping",
    kicker: "A gift that arrives by link",
    headline: () => "Too late to ship? This doesn't ship.",
    subhead:
      "It's a movie, not a parcel. Your family's own animated Christmas film is delivered online, usually within a day of approving the script, with no couriers involved.",
    title: "Too late to ship? This doesn't ship",
    description:
      "Skip the shipping cut-off: an animated Christmas movie starring your family, delivered online. Free preview first, usually ready within a day of approving the script.",
  },
  "not-another-candle": {
    key: "instead_of",
    kicker: "A gift they'll actually keep",
    headline: () => "Not another candle this year",
    subhead:
      "Give them something to press play on every December: a short animated movie starring the people they love, written from your own memories.",
    title: "Not another candle this year",
    description:
      "Swap the usual gift for an animated Christmas movie starring the people they love, made from your memories and a photo or two. Free preview, no card needed.",
  },
  "apart-this-christmas": {
    key: "far_apart",
    kicker: "Together on screen",
    headline: () => "Apart this Christmas?",
    subhead:
      "Put everyone in the same story, wherever they are. Your family's Christmas, animated and narrated, shared with one private link.",
    title: "Apart this Christmas?",
    description:
      "Miles apart this year? Send an animated Christmas movie starring your whole family, shared with one private link. Free preview, you approve the script.",
  },
  "for-parents": {
    key: "want_nothing",
    kicker: "For Mom and Dad",
    headline: () => 'For parents who "don\'t want anything"',
    subhead:
      "They mean it, so give them a memory instead: an animated Christmas movie about your family, made from your stories and a photo or two.",
    title: 'For parents who "don\'t want anything"',
    description:
      "The gift for parents who say they want nothing: an animated Christmas movie about your family, made from your stories. Free preview, no card needed.",
  },
  "your-names-in-the-credits": {
    key: "names",
    kicker: "Starring your family",
    headline: () => "Your names in the end credits",
    subhead:
      "Every movie closes with your family's names on screen and a dedication you write. Add a letter and the narrator reads it aloud.",
    title: "Your names in the end credits",
    description:
      "An animated Christmas movie that ends with your family's names in the credits and a dedication from you. Free preview, you approve the script.",
  },
};

export const isAngleSlug = (v: string): v is AngleSlug =>
  (ANGLE_SLUGS as readonly string[]).includes(v);
