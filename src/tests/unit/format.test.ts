import { describe, expect, it } from "vitest";

import { formatCompactNumber, formatCurrency, formatPercent } from "@/lib/format";

describe("format helpers", () => {
  it("formats currency values", () => {
    expect(formatCurrency(214.53)).toContain("$214.53");
  });

  it("formats compact numbers", () => {
    expect(formatCompactNumber(3_250_000_000)).toMatch(/3\.3B|3.2B/);
  });

  it("formats percentage values with sign", () => {
    expect(formatPercent(2.14)).toBe("+2.14%");
    expect(formatPercent(-1.2)).toBe("-1.20%");
  });
});
