import Link from "next/link";

import type { SectorPerformance } from "@/lib/types";
import { formatPercent } from "@/lib/format";
import { SurfaceCard } from "@/components/cards/surface-card";
import { cn } from "@/lib/utils";

function tileClasses(changePercent: number) {
  if (changePercent > 0.5) {
    return "border-emerald-500/24 bg-emerald-500/10";
  }

  if (changePercent < -0.3) {
    return "border-rose-500/24 bg-rose-500/10";
  }

  return "border-white/10 bg-white/3";
}

export function SectorTreemap({ sectors }: { sectors: SectorPerformance[] }) {
  return (
    <SurfaceCard>
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Sector Heatmap</h3>
        <p className="text-xs text-zinc-500">Proxy tiles</p>
      </div>
      <div className="grid auto-rows-[112px] gap-3 md:grid-cols-4">
        {sectors.map((sector) => (
          <Link
            key={sector.symbol}
            href={`/search?q=${encodeURIComponent(`What is happening in ${sector.name}?`)}`}
            className={cn(
              "block rounded-[22px] border p-4 transition hover:border-white/16",
              tileClasses(sector.changePercent),
              sector.value >= 9 ? "md:col-span-2" : "md:col-span-1",
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-white">{sector.name}</p>
                <p className="mt-1 text-xs text-zinc-400">{sector.leaders.join(" | ")}</p>
              </div>
              <p className={sector.changePercent >= 0 ? "font-mono text-sm text-emerald-300" : "font-mono text-sm text-rose-300"}>
                {formatPercent(sector.changePercent)}
              </p>
            </div>
            <p className="mt-4 text-xs leading-6 text-zinc-400">{sector.description}</p>
          </Link>
        ))}
      </div>
    </SurfaceCard>
  );
}
