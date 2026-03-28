"use client";

import { Bookmark, BookmarkCheck } from "lucide-react";

import { useWatchlistStore } from "@/lib/store/watchlist-store";
import { Button } from "@/components/ui/button";

export function WatchlistToggleButton({ symbol }: { symbol: string }) {
  const hasSymbol = useWatchlistStore((state) => state.hasSymbol(symbol));
  const addSymbol = useWatchlistStore((state) => state.addSymbol);
  const removeSymbol = useWatchlistStore((state) => state.removeSymbol);

  return (
    <Button
      type="button"
      variant="secondary"
      className="rounded-full border border-white/12 bg-white/5 hover:bg-white/10"
      onClick={() => (hasSymbol ? removeSymbol(symbol) : addSymbol(symbol))}
    >
      {hasSymbol ? <BookmarkCheck className="mr-2 h-4 w-4" /> : <Bookmark className="mr-2 h-4 w-4" />}
      {hasSymbol ? "Saved" : "Add to Watchlist"}
    </Button>
  );
}
