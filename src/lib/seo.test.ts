import { describe, expect, it } from "vitest";

import { PRODUCT, productWithReviews } from "@/lib/seo";

describe("productWithReviews", () => {
  it("adds no rating when there are no published reviews", () => {
    expect(productWithReviews([])).toBe(PRODUCT);
  });

  it("rates exactly the reviews given", () => {
    const p = productWithReviews([
      { author: "A", rating: 5, title: "Lovely", body: "We cried.", date: "2026-12-18T10:00:00Z" },
      { author: "B", rating: 4, title: "", body: "Great.", date: "2026-12-19T10:00:00Z" },
    ]);
    expect(p).toMatchObject({ aggregateRating: { ratingValue: "4.5", ratingCount: 2 } });
    const reviews = "review" in p ? p.review : [];
    expect(reviews).toHaveLength(2);
    expect(reviews[1]).not.toHaveProperty("name");
    expect(reviews[0]?.datePublished).toBe("2026-12-18");
  });
});
