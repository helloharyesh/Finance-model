"use client";

import { useQuery } from "@tanstack/react-query";

import { AskAnythingPanel } from "@/components/search/ask-anything-panel";
import { MetricCard } from "@/components/cards/metric-card";
import { MoversCard } from "@/components/cards/movers-card";
import { RecentDevelopmentsGrid } from "@/components/cards/recent-developments-grid";
import { SectorPerformanceCard } from "@/components/cards/sector-performance-card";
import { WatchlistCard } from "@/components/cards/watchlist-card";
import { LiveNewsFeedCard } from "@/components/cards/live-news-feed-card";
import { InsightCard } from "@/components/cards/insight-card";
import { MarketIndicesChart } from "@/components/charts/market-indices-chart";
import { SectorTreemap } from "@/components/charts/sector-treemap";
import { PageContainer } from "@/components/layout/page-container";
import { SectionHeader } from "@/components/shell/section-header";
import { Reveal } from "@/components/shell/reveal";
import { apiClient } from "@/lib/api/client";
import type { MarketOverview } from "@/lib/types";

export function DashboardLiveView({ initialOverview }: { initialOverview: MarketOverview }) {
  const { data } = useQuery({
    queryKey: ["market-overview-live-dashboard"],
    queryFn: apiClient.getMarketOverview,
    initialData: initialOverview,
    staleTime: 5_000,
    refetchInterval: 15_000,
    refetchIntervalInBackground: true,
  });

  const overview = data ?? initialOverview;
  const usingFallback = overview.indices.every((item) => item.source.toLowerCase().includes("demo"));

  return (
    <PageContainer className="space-y-6">
      <Reveal>
        <SectionHeader
          eyebrow="Live Overview"
          title="U.S. market intelligence in one premium, readable surface"
          description="Track the tape, scan the flow, and move from macro context to company-level detail without losing the thread."
        />
      </Reveal>

      {usingFallback ? (
        <Reveal delay={0.02}>
          <div className="rounded-2xl border border-amber-500/25 bg-amber-500/8 px-4 py-3 text-sm text-amber-200">
            Live upstream providers are currently unavailable, so this page is showing high-quality fallback market data.
          </div>
        </Reveal>
      ) : null}

      <Reveal delay={0.04} className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {overview.indices.map((item) => (
          <MetricCard key={item.symbol} item={item} />
        ))}
      </Reveal>

      <Reveal delay={0.07}>
        <MarketIndicesChart indices={overview.indices} />
      </Reveal>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.75fr)_360px]">
        <div className="space-y-6">
          <Reveal delay={0.08}>
            <InsightCard title="Macro Market Summary" insight={overview.marketSummary} />
          </Reveal>
          <Reveal delay={0.12}>
            <LiveNewsFeedCard initialHeadlines={overview.headlines} limit={6} />
          </Reveal>
          <Reveal delay={0.16}>
            <RecentDevelopmentsGrid items={overview.developments.slice(0, 6)} />
          </Reveal>
          <Reveal delay={0.2}>
            <SectorTreemap sectors={overview.sectors} />
          </Reveal>
          <Reveal delay={0.24}>
            <AskAnythingPanel placeholder="Why is Tesla down? Compare Apple and Microsoft. What is happening in semiconductors?" />
          </Reveal>
        </div>

        <div className="space-y-6">
          <Reveal delay={0.1}>
            <WatchlistCard />
          </Reveal>
          <Reveal delay={0.14}>
            <MoversCard gainers={overview.gainers} losers={overview.losers} />
          </Reveal>
          <Reveal delay={0.18}>
            <SectorPerformanceCard sectors={overview.sectors.slice(0, 6)} />
          </Reveal>
        </div>
      </div>
    </PageContainer>
  );
}
