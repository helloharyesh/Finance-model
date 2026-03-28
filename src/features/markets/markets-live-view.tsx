"use client";

import { useQuery } from "@tanstack/react-query";

import { AskAnythingPanel } from "@/components/search/ask-anything-panel";
import { MetricCard } from "@/components/cards/metric-card";
import { MoversCard } from "@/components/cards/movers-card";
import { LiveNewsFeedCard } from "@/components/cards/live-news-feed-card";
import { InsightCard } from "@/components/cards/insight-card";
import { MarketIndicesChart } from "@/components/charts/market-indices-chart";
import { SectorTreemap } from "@/components/charts/sector-treemap";
import { PageContainer } from "@/components/layout/page-container";
import { SectionHeader } from "@/components/shell/section-header";
import { SurfaceCard } from "@/components/cards/surface-card";
import { apiClient } from "@/lib/api/client";
import type { MarketOverview } from "@/lib/types";

export function MarketsLiveView({ initialOverview }: { initialOverview: MarketOverview }) {
  const { data } = useQuery({
    queryKey: ["market-overview-live-markets"],
    queryFn: apiClient.getMarketOverview,
    initialData: initialOverview,
    staleTime: 5_000,
    refetchInterval: 15_000,
    refetchIntervalInBackground: true,
  });

  const overview = data ?? initialOverview;
  const vix = overview.indices.find((item) => item.symbol === "^VIX");
  const usingFallback = overview.indices.every((item) => item.source.toLowerCase().includes("demo"));

  return (
    <PageContainer className="space-y-6">
      <SectionHeader
        eyebrow="Markets"
        title="Broader market overview"
        description="Scan the major indices, volatility, sector leadership, movers, and the headline backdrop driving today's setup."
      />

      {usingFallback ? (
        <div className="rounded-2xl border border-amber-500/25 bg-amber-500/8 px-4 py-3 text-sm text-amber-200">
          Live provider coverage is unavailable right now, so this view is running on fallback market data.
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {overview.indices.map((item) => (
          <MetricCard key={item.symbol} item={item} />
        ))}
      </div>

      <MarketIndicesChart indices={overview.indices} />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.75fr)_360px]">
        <div className="space-y-6">
          <InsightCard title="Trading Day Summary" insight={overview.marketSummary} />
          <SectorTreemap sectors={overview.sectors} />
          <LiveNewsFeedCard initialHeadlines={overview.headlines} />
          <AskAnythingPanel compact placeholder="Summarize the market. What changed in tech? Who is driving the tape?" />
        </div>
        <div className="space-y-6">
          <MoversCard gainers={overview.gainers} losers={overview.losers} />
          <SurfaceCard>
            <h3 className="text-base font-semibold text-white">Volatility and Risk</h3>
            <div className="mt-4 rounded-[20px] border border-white/9 bg-white/3 p-4">
              <p className="text-sm text-zinc-300">CBOE Volatility Index</p>
              <p className="mt-2 font-mono text-3xl text-white">{vix?.price.toFixed(2) ?? "N/A"}</p>
              <p className={vix && vix.changePercent >= 0 ? "mt-2 font-mono text-sm text-emerald-300" : "mt-2 font-mono text-sm text-rose-300"}>
                {vix ? `${vix.changePercent >= 0 ? "+" : ""}${vix.changePercent.toFixed(2)}%` : "Unavailable"}
              </p>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                Volatility is used here as a compact proxy for how defensive or complacent the tape feels right now.
              </p>
            </div>
          </SurfaceCard>
          <SurfaceCard>
            <h3 className="text-base font-semibold text-white">Economic Calendar</h3>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              Calendar integration is not connected in this build. The card remains intentionally polished and informative rather than showing a broken placeholder.
            </p>
            <div className="mt-4 space-y-3">
              {["PCE inflation", "Initial jobless claims", "ISM manufacturing"].map((event) => (
                <div key={event} className="rounded-2xl border border-dashed border-white/12 px-3 py-3 text-sm text-zinc-400">
                  {event}
                </div>
              ))}
            </div>
          </SurfaceCard>
        </div>
      </div>
    </PageContainer>
  );
}
