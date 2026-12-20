import { describe, expect, it } from "vitest";

import { ANSWERS } from "@/lib/content/answers";
import { GENERAL_FAQ } from "@/lib/content/faq";
import { LANDINGS } from "@/lib/content/landings";
import { HOW_FAQ, WHY_FAQ } from "@/lib/content/pages";

const BRAND_SUFFIX = " | Our Christmas Story".length;

describe("SEO content", () => {
  it("landing pages are complete and within length limits", () => {
    const slugs = new Set<string>();
    for (const l of LANDINGS) {
      expect(slugs.has(l.slug), l.slug).toBe(false);
      slugs.add(l.slug);
      expect(l.slug).toMatch(/^[a-z0-9-]+$/);
      expect(l.title.length + BRAND_SUFFIX, l.title).toBeLessThan(60);
      expect(l.description.length, l.slug).toBeLessThan(155);
      expect(l.tips).toHaveLength(3);
      expect(l.faqs.length).toBeGreaterThanOrEqual(2);
      expect(l.faqs.length).toBeLessThanOrEqual(4);
    }
    expect(LANDINGS.length).toBeGreaterThanOrEqual(6);
    expect(LANDINGS.length).toBeLessThanOrEqual(10);
  });

  it("answer pages lead with a direct answer and fit search snippets", () => {
    for (const a of ANSWERS) {
      expect(a.title.length, a.title).toBeLessThan(60);
      expect(a.description.length, a.slug).toBeLessThan(155);
      expect(a.answer.length).toBeGreaterThan(20);
    }
  });

  it("FAQ answers are plain text", () => {
    for (const f of [...GENERAL_FAQ, ...HOW_FAQ, ...WHY_FAQ]) {
      expect(f.a).not.toMatch(/<[a-z]/i);
    }
  });
});
