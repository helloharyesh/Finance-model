"use client";

import Link from "next/link";
import { useState } from "react";

import type { Mover } from "@/lib/types";
import { formatCompactNumber, formatCurrency, formatPercent } from "@/lib/format";
import { SurfaceCard } from "@/components/cards/surface-card";
import { Button } from "@/components/ui/button";

export function MoversCard({
  gainers,
  losers,
}: {
  gainers: Mover[];
  losers: Mover[];
}) {
  const [direction, setDirection] = useState<"gainers" | "losers">("gainers");
  const items = direction === "gainers" ? gainers : losers;

  return (
    <SurfaceCard className="p-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-white">Top Movers</h3>
        <div className="rounded-full border border-white/12 bg-white/4 p-1">
          <Button size="sm" variant={direction === "gainers" ? "secondary" : "ghost"} className="rounded-full" onClick={() => setDirection("gainers")}>
            Gainers
          </Button>
          <Button size="sm" variant={direction === "losers" ? "secondary" : "ghost"} className="rounded-full" onClick={() => setDirection("losers")}>
            Losers
          </Button>
        </div>
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.symbol} className="rounded-2xl border border-white/8 bg-white/3 px-3 py-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <Link href={`/company/${item.symbol}`} className="text-sm font-semibold text-white transition hover:text-blue-200">
                  {item.symbol}
                </Link>
                <p className="text-xs text-zinc-400">{item.name}</p>
              </div>
              <div className="text-right">
                <p className="font-mono text-sm text-zinc-100">{formatCurrency(item.price)}</p>
                <p className={item.changePercent >= 0 ? "font-mono text-xs text-emerald-300" : "font-mono text-xs text-rose-300"}>
                  {formatPercent(item.changePercent)}
                </p>
              </div>
            </div>
            <p className="mt-2 text-xs leading-5 text-zinc-400">{item.note}</p>
            <div className="mt-2 flex items-center justify-between text-[11px] text-zinc-500">
              <span>{item.exchange}</span>
              <span className="font-mono">Vol {formatCompactNumber(item.volume)}</span>
            </div>
          </div>
        ))}
      </div>
    </SurfaceCard>
  );
}
