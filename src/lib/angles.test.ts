import { describe, expect, it } from "vitest";

import { ANGLES, ANGLE_SLUGS, isAngleSlug } from "@/lib/angles";
import { orderDeadline } from "@/lib/pricing";

describe("ad angles", () => {
  it("has a page for each of the six ad angles", () => {
    expect(Object.keys(ANGLES).sort()).toEqual([...ANGLE_SLUGS].sort());
    expect(ANGLE_SLUGS).toHaveLength(6);
  });

  it("rejects unknown slugs, including object prototype keys", () => {
    expect(isAngleSlug("for-parents")).toBe(true);
    expect(isAngleSlug("nope")).toBe(false);
    expect(isAngleSlug("toString")).toBe(false);
  });

  it("deadline headline follows the configured order deadline", () => {
    const d = orderDeadline("2026-12-24T23:59:00-08:00");
    expect(ANGLES["order-by-christmas-eve"].headline(d)).toBe(
      "Order by Dec 24. Ready for Christmas.",
    );
  });

  it("never promises a fixed number of hours, ratings or counts", () => {
    const d = orderDeadline(undefined);
    for (const a of Object.values(ANGLES)) {
      const text = [a.headline(d), a.subhead, a.title, a.description, a.kicker].join(" ");
      expect(text).not.toMatch(
        /24 hours|guarantee(d)? delivery|\d+ (reviews|families|customers)|★/i,
      );
    }
  });
});
