import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { MetricCard } from "@/components/cards/metric-card";

vi.mock("@/components/charts/sparkline-chart", () => ({
  SparklineChart: () => <div data-testid="sparkline" />,
}));

describe("MetricCard", () => {
  it("renders market metric content", () => {
    render(
      <MetricCard
        item={{
          symbol: "^GSPC",
          name: "S&P 500",
          price: 5298.44,
          change: 12.45,
          changePercent: 0.24,
          spark: [],
          marketState: "REGULAR",
          lastUpdated: new Date().toISOString(),
          source: "Test",
        }}
      />,
    );

    expect(screen.getByText("S&P 500")).toBeInTheDocument();
    expect(screen.getByTestId("sparkline")).toBeInTheDocument();
    expect(screen.getByText("+0.24%")).toBeInTheDocument();
  });
});
