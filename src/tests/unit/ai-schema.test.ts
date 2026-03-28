import { describe, expect, it } from "vitest";

import { aiInsightSchema } from "@/lib/validations/schemas";

describe("aiInsightSchema", () => {
  it("accepts grounded insight payloads", () => {
    const result = aiInsightSchema.safeParse({
      summary: "Markets are steady with leadership concentrated in technology.",
      facts: ["The Nasdaq is outperforming the Dow."],
      interpretation: ["Leadership remains narrow rather than broad-based."],
      drivers: [{ title: "Tech leadership", detail: "Mega-cap strength is carrying the tape.", tone: "bullish" }],
      confidence: "medium",
      citations: [{ label: "Yahoo Finance", source: "Yahoo Finance" }],
      missingDataNotes: [],
    });

    expect(result.success).toBe(true);
  });
});
