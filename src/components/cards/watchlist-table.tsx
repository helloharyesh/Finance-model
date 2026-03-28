"use client";

import Link from "next/link";
import { useQueries } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { useState } from "react";

import { apiClient } from "@/lib/api/client";
import { formatCompactNumber, formatCurrency, formatPercent } from "@/lib/format";
import type { CompanyQuote } from "@/lib/types";
import { useWatchlistStore } from "@/lib/store/watchlist-store";
import { watchlistNote } from "@/components/cards/watchlist-row";
import { SurfaceCard } from "@/components/cards/surface-card";
import { EmptyState } from "@/components/states/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function WatchlistTable() {
  const symbols = useWatchlistStore((state) => state.symbols);
  const addSymbol = useWatchlistStore((state) => state.addSymbol);
  const removeSymbol = useWatchlistStore((state) => state.removeSymbol);
  const [symbolInput, setSymbolInput] = useState("");
  const queries = useQueries({
    queries: symbols.map((symbol) => ({
      queryKey: ["watchlist-quote", symbol],
      queryFn: () => apiClient.getCompanyQuote(symbol),
      staleTime: 8_000,
      refetchInterval: 20_000,
      refetchIntervalInBackground: true,
    })),
  });

  const quotes = queries.map((query) => query.data).filter((quote): quote is CompanyQuote => Boolean(quote));

  return (
    <SurfaceCard>
      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">Saved Symbols</h3>
          <p className="text-sm text-zinc-400">Local-first watchlist persistence with quote refresh and concise notes.</p>
        </div>
        <div className="flex gap-2">
          <Input
            value={symbolInput}
            onChange={(event) => setSymbolInput(event.target.value.toUpperCase())}
            placeholder="Add ticker"
            className="h-11 w-[160px] rounded-2xl border-white/12 bg-white/4 text-white"
          />
          <Button
            type="button"
            className="h-11 rounded-2xl border border-blue-400/20 bg-[linear-gradient(180deg,#1c2f4d,#15253d)] text-zinc-100 hover:bg-[linear-gradient(180deg,#213658,#182e4b)]"
            onClick={() => {
              if (!symbolInput.trim()) {
                return;
              }

              addSymbol(symbolInput.trim().toUpperCase());
              setSymbolInput("");
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add
          </Button>
        </div>
      </div>

      {!quotes.length ? (
        <EmptyState title="Your watchlist is empty" description="Add a ticker above to start tracking live quotes, daily moves, and a quick narrative note." />
      ) : (
        <div className="overflow-hidden rounded-[22px] border border-white/10">
          <div className="hidden grid-cols-[140px_minmax(220px,1fr)_140px_120px_1fr_80px] gap-4 border-b border-white/10 bg-white/4 px-4 py-3 text-xs font-semibold tracking-[0.18em] text-zinc-500 uppercase lg:grid">
            <span>Symbol</span>
            <span>Company</span>
            <span>Price</span>
            <span>Daily</span>
            <span>AI Note</span>
            <span>Remove</span>
          </div>
          <div className="divide-y divide-white/10">
            {quotes.map((quote) => (
              <div key={quote.symbol} className="grid gap-3 px-4 py-4 lg:grid-cols-[140px_minmax(220px,1fr)_140px_120px_1fr_80px] lg:items-center">
                <div>
                  <Link href={`/company/${quote.symbol}`} className="text-sm font-semibold text-white transition hover:text-blue-200">
                    {quote.symbol}
                  </Link>
                  <p className="text-xs text-zinc-500 lg:hidden">{quote.companyName}</p>
                </div>
                <div className="hidden lg:block">
                  <p className="text-sm text-zinc-200">{quote.companyName}</p>
                  <p className="text-xs text-zinc-500">{quote.exchange} | Vol {formatCompactNumber(quote.volume)}</p>
                </div>
                <p className="font-mono text-sm text-zinc-100">{formatCurrency(quote.price, quote.currency)}</p>
                <p className={quote.changePercent >= 0 ? "font-mono text-sm text-emerald-300" : "font-mono text-sm text-rose-300"}>
                  {formatPercent(quote.changePercent)}
                </p>
                <p className="text-sm leading-6 text-zinc-400">{watchlistNote(quote)}</p>
                <div>
                  <Button type="button" variant="ghost" className="rounded-full" onClick={() => removeSymbol(quote.symbol)}>
                    Remove
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </SurfaceCard>
  );
}
