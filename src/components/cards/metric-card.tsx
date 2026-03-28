import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import type { MarketIndex } from "@/lib/types";
import { formatCurrency, formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";
import { SurfaceCard } from "@/components/cards/surface-card";
import { SparklineChart } from "@/components/charts/sparkline-chart";

export function MetricCard({ item }: { item: MarketIndex }) {
  const positive = item.changePercent >= 0;

  return (
    <SurfaceCard className="group p-4 transition duration-300 hover:-translate-y-0.5 hover:border-white/16 hover:bg-[linear-gradient(180deg,rgba(20,20,23,0.98),rgba(10,10,12,0.98))]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Link href={`/search?q=${encodeURIComponent(`${item.name} market outlook`)}`} className="text-sm font-semibold text-white transition hover:text-blue-200">
            {item.name}
          </Link>
          <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-zinc-100">{formatCurrency(item.price)}</p>
        </div>
        <div
          className={cn(
            "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-xs",
            positive ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-300" : "border-rose-500/25 bg-rose-500/10 text-rose-300",
          )}
        >
          {positive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
          {formatPercent(item.changePercent)}
        </div>
      </div>
      <div className="mt-4">
        <SparklineChart data={item.spark} positive={positive} />
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
        <span className="font-mono tabular-nums">{formatCurrency(item.change)}</span>
        <span>{item.marketState}</span>
      </div>
    </SurfaceCard>
  );
}
