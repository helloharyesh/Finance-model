import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { WatchlistRow } from "@/components/cards/watchlist-row";

describe("WatchlistRow", () => {
  it("renders pricing and allows remove action", () => {
    const onRemove = vi.fn();
    render(
      <WatchlistRow
        quote={{
          symbol: "AAPL",
          companyName: "Apple Inc.",
          exchange: "NASDAQ",
          currency: "USD",
          price: 214.5,
          change: -2.4,
          changePercent: -1.11,
          marketState: "REGULAR",
          lastUpdated: new Date().toISOString(),
          source: "Test",
        }}
        onRemove={onRemove}
      />,
    );

    expect(screen.getByText("AAPL")).toBeInTheDocument();
    expect(screen.getByText("Apple Inc.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /remove aapl/i }));
    expect(onRemove).toHaveBeenCalledWith("AAPL");
  });
});
