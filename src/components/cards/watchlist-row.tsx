"use client";

import Link from "next/link";
import { StarOff } from "lucide-react";

import type { CompanyQuote } from "@/lib/types";
import { formatCurrency, formatPercent } from "@/lib/format";
import { Button } from "@/components/ui/button";

export function watchlistNote(quote: CompanyQuote) {
  if (quote.changePercent >= 1) {
    return "Leadership is constructive and tape participation is improving.";
  }

  if (quote.changePercent <= -1) {
    return "Short-term pressure is dominating the current narrative.";
  }

  return "Price action is mixed, with investors waiting for stronger confirmation.";
}

export function WatchlistRow({
  quote,
  onRemove,
  showNote = true,
}: {
  quote: CompanyQuote;
  onRemove?: (symbol: string) => void;
  showNote?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/3 px-3 py-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Link href={`/company/${quote.symbol}`} className="text-sm font-semibold text-white transition hover:text-blue-200">
            {quote.symbol}
          </Link>
          <p className="text-xs text-zinc-400">{quote.companyName}</p>
        </div>
        <div className="flex items-start gap-3">
          <div className="text-right">
            <p className="font-mono text-sm text-zinc-100">{formatCurrency(quote.price, quote.currency)}</p>
            <p className={quote.changePercent >= 0 ? "font-mono text-xs text-emerald-300" : "font-mono text-xs text-rose-300"}>
              {formatPercent(quote.changePercent)}
            </p>
          </div>
          {onRemove ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full text-zinc-500 hover:bg-white/8 hover:text-white"
              aria-label={`Remove ${quote.symbol} from watchlist`}
              onClick={() => onRemove(quote.symbol)}
            >
              <StarOff className="h-4 w-4" />
            </Button>
          ) : null}
        </div>
      </div>
      {showNote ? <p className="mt-2 text-xs leading-5 text-zinc-400">{watchlistNote(quote)}</p> : null}
    </div>
  );
}
