import Link from "next/link";

import type { SectorPerformance } from "@/lib/types";
import { formatPercent } from "@/lib/format";
import { SurfaceCard } from "@/components/cards/surface-card";

export function SectorPerformanceCard({ sectors }: { sectors: SectorPerformance[] }) {
  return (
    <SurfaceCard className="p-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-white">Sector Performance</h3>
        <p className="text-xs text-zinc-500">ETF proxies</p>
      </div>
      <div className="space-y-3">
        {sectors.map((sector) => (
          <div key={sector.symbol} className="rounded-2xl border border-white/8 bg-white/3 px-3 py-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <Link href={`/search?q=${encodeURIComponent(`What is happening in ${sector.name}?`)}`} className="text-sm font-medium text-white transition hover:text-blue-200">
                  {sector.name}
                </Link>
                <p className="text-xs text-zinc-500">{sector.symbol}</p>
              </div>
              <p className={sector.changePercent >= 0 ? "font-mono text-sm text-emerald-300" : "font-mono text-sm text-rose-300"}>
                {formatPercent(sector.changePercent)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SurfaceCard>
  );
}
