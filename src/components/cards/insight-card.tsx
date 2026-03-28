import { Info, Sparkles } from "lucide-react";

import type { AiInsight } from "@/lib/types";
import { SurfaceCard } from "@/components/cards/surface-card";

export function InsightCard({
  title,
  insight,
  compact = false,
}: {
  title: string;
  insight: AiInsight;
  compact?: boolean;
}) {
  return (
    <SurfaceCard className={compact ? "p-4" : ""}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] uppercase text-blue-200">
            <Sparkles className="h-3.5 w-3.5" />
            AI Insight
          </div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-white/12 px-3 py-1 text-xs text-zinc-300">
          <Info className="h-3.5 w-3.5" />
          {insight.confidence} confidence
        </div>
      </div>

      <p className="mt-4 text-sm leading-7 text-zinc-200">{insight.summary}</p>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-zinc-500 uppercase">Facts</p>
          <ul className="space-y-2 text-sm text-zinc-300">
            {insight.facts.map((fact) => (
              <li key={fact} className="rounded-2xl border border-white/10 bg-white/3 px-3 py-2 leading-6">
                {fact}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-zinc-500 uppercase">Interpretation</p>
          <ul className="space-y-2 text-sm text-zinc-300">
            {insight.interpretation.map((item) => (
              <li key={item} className="rounded-2xl border border-white/10 bg-white/3 px-3 py-2 leading-6">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-zinc-500 uppercase">Key Drivers</p>
          <ul className="space-y-2 text-sm text-zinc-300">
            {insight.drivers.map((driver) => (
              <li key={driver.title} className="rounded-2xl border border-white/10 bg-white/3 px-3 py-2 leading-6">
                <p className="font-medium text-white">{driver.title}</p>
                <p className="mt-1 text-zinc-400">{driver.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SurfaceCard>
  );
}
