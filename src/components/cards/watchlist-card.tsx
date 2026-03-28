"use client";

import { useQueries } from "@tanstack/react-query";

import { apiClient } from "@/lib/api/client";
import type { CompanyQuote } from "@/lib/types";
import { useWatchlistStore } from "@/lib/store/watchlist-store";
import { SurfaceCard } from "@/components/cards/surface-card";
import { WatchlistRow } from "@/components/cards/watchlist-row";
import { EmptyState } from "@/components/states/empty-state";
import { LoadingCard } from "@/components/states/loading-card";

export function WatchlistCard() {
  const symbols = useWatchlistStore((state) => state.symbols);
  const removeSymbol = useWatchlistStore((state) => state.removeSymbol);
  const queries = useQueries({
    queries: symbols.map((symbol) => ({
      queryKey: ["watchlist-quote", symbol],
      queryFn: () => apiClient.getCompanyQuote(symbol),
      staleTime: 8_000,
      refetchInterval: 20_000,
      refetchIntervalInBackground: true,
    })),
  });

  if (!symbols.length) {
    return <EmptyState title="No saved symbols yet" description="Add a few names to your watchlist to keep live pricing and AI notes close by." />;
  }

  if (queries.every((query) => query.isLoading)) {
    return <LoadingCard />;
  }

  const quotes = queries.map((query) => query.data).filter((quote): quote is CompanyQuote => Boolean(quote));

  return (
    <SurfaceCard className="p-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-white">Watchlist</h3>
        <p className="text-xs text-zinc-500">{quotes.length} tracked</p>
      </div>
      <div className="space-y-3">
        {quotes.map((quote) => (
          <WatchlistRow key={quote.symbol} quote={quote} onRemove={removeSymbol} />
        ))}
      </div>
    </SurfaceCard>
  );
}
