import { describe, expect, it } from "vitest";

import { parseSearchIntent } from "@/lib/search-intent";

describe("parseSearchIntent", () => {
  it("detects direct ticker lookups", () => {
    const result = parseSearchIntent("NVDA");
    expect(result.kind).toBe("symbol");
    expect(result.symbols).toEqual(["NVDA"]);
  });

  it("detects comparison queries", () => {
    const result = parseSearchIntent("Compare Apple and Microsoft vs NVDA");
    expect(result.kind).toBe("compare");
    expect(result.symbols.length).toBeGreaterThanOrEqual(2);
  });

  it("detects sector questions", () => {
    const result = parseSearchIntent("What is happening in semiconductors?");
    expect(result.kind).toBe("sector");
    expect(result.sector).toBe("Technology");
  });

  it("maps company names in natural language questions to symbols", () => {
    const result = parseSearchIntent("Why is Tesla down?");
    expect(result.kind).toBe("question");
    expect(result.symbols).toEqual(["TSLA"]);
  });
});
