import Link from "next/link";

import { AskAnythingPanel } from "@/components/search/ask-anything-panel";
import { WatchlistToggleButton } from "@/components/cards/watchlist-toggle-button";
import { HeadlineListCard } from "@/components/cards/headline-list-card";
import { InsightCard } from "@/components/cards/insight-card";
import { PageContainer } from "@/components/layout/page-container";
import { SurfaceCard } from "@/components/cards/surface-card";
import { PriceHistoryChart } from "@/components/charts/price-history-chart";
import { formatCurrency, formatPercent } from "@/lib/format";
import { getCompanyPageData } from "@/server/services/company-service";

export async function CompanyPage({ symbol }: { symbol: string }) {
  const data = await getCompanyPageData(symbol, "1M");
  const positive = data.quote.changePercent >= 0;
  const afterHoursChangePercent = data.quote.afterHoursChangePercent ?? null;
  const hasAfterHours = afterHoursChangePercent !== null;

  return (
    <PageContainer className="space-y-6">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-zinc-400 uppercase">{data.quote.exchange}</p>
          <h1 className="mt-2 text-4xl font-semibold text-white">{data.profile.companyName}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-zinc-400">
            <span className="rounded-full border border-white/12 bg-white/3 px-3 py-1">{data.quote.symbol}</span>
            <span>{data.profile.sector}</span>
            <span>{data.profile.industry}</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <WatchlistToggleButton symbol={data.quote.symbol} />
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.8fr)_340px]">
        <SurfaceCard>
          <div className="flex flex-col gap-4 border-b border-white/10 pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-4xl font-semibold text-white">{formatCurrency(data.quote.price, data.quote.currency)}</p>
              <p className={positive ? "mt-2 font-mono text-sm text-emerald-300" : "mt-2 font-mono text-sm text-rose-300"}>
                {formatCurrency(data.quote.change, data.quote.currency)} | {formatPercent(data.quote.changePercent)}
              </p>
            </div>
            <div className="rounded-[22px] border border-white/10 bg-white/3 px-4 py-3 text-sm">
              <p className="text-zinc-400">Extended session</p>
              <p className="mt-1 font-mono text-white">{data.quote.afterHoursPrice ? formatCurrency(data.quote.afterHoursPrice, data.quote.currency) : "N/A"}</p>
              <p className={hasAfterHours && afterHoursChangePercent >= 0 ? "mt-1 font-mono text-xs text-emerald-300" : "mt-1 font-mono text-xs text-rose-300"}>
                {hasAfterHours ? formatPercent(afterHoursChangePercent) : "No extended data"}
              </p>
            </div>
          </div>
          <div className="mt-5">
            <PriceHistoryChart symbol={data.quote.symbol} initialData={data.history} initialRange={data.historyRange} />
          </div>
        </SurfaceCard>

        <SurfaceCard>
          <h3 className="text-base font-semibold text-white">Company Snapshot</h3>
          <div className="mt-4 divide-y divide-white/8">
            {data.snapshot.map((metric) => (
              <div key={metric.label} className="flex items-center justify-between gap-4 py-3">
                <span className="text-sm text-zinc-400">{metric.label}</span>
                <span className="text-right text-sm text-white">{metric.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-[22px] border border-white/10 bg-white/3 p-4">
            <p className="text-sm leading-7 text-zinc-300">{data.profile.description}</p>
          </div>
        </SurfaceCard>
      </div>

      <InsightCard title="What is happening and why it matters" insight={data.insight} />

      <div className="grid gap-6 xl:grid-cols-2">
        <SurfaceCard>
          <h3 className="text-lg font-semibold text-white">Bull vs Bear Narrative</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-[22px] border border-emerald-500/24 bg-emerald-500/10 p-4">
              <p className="text-xs font-semibold tracking-[0.18em] text-emerald-300 uppercase">Bull Case</p>
              <ul className="mt-3 space-y-3 text-sm leading-6 text-zinc-200">
                {data.bullCase.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[22px] border border-rose-500/24 bg-rose-500/10 p-4">
              <p className="text-xs font-semibold tracking-[0.18em] text-rose-300 uppercase">Bear Case</p>
              <ul className="mt-3 space-y-3 text-sm leading-6 text-zinc-200">
                {data.bearCase.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </SurfaceCard>

        <SurfaceCard>
          <h3 className="text-lg font-semibold text-white">Key Drivers</h3>
          <div className="mt-4 space-y-3">
            {data.keyDrivers.map((driver) => (
              <div key={driver.title} className="rounded-[22px] border border-white/10 bg-white/3 p-4">
                <p className="text-sm font-semibold text-white">{driver.title}</p>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{driver.detail}</p>
              </div>
            ))}
          </div>
        </SurfaceCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_1fr]">
        <HeadlineListCard title="Recent News" items={data.news} />
        <SurfaceCard>
          <h3 className="text-lg font-semibold text-white">Related Companies</h3>
          <div className="mt-4 space-y-3">
            {data.peers.map((peer) => (
              <Link
                key={peer.symbol}
                href={`/company/${peer.symbol}`}
                className="block rounded-[22px] border border-white/10 bg-white/3 px-4 py-4 transition hover:border-white/16 hover:bg-white/6"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-white">{peer.symbol}</p>
                    <p className="text-xs text-zinc-400">{peer.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-sm text-white">{peer.price ? formatCurrency(peer.price) : "N/A"}</p>
                    <p className={peer.changePercent !== undefined && peer.changePercent >= 0 ? "font-mono text-xs text-emerald-300" : "font-mono text-xs text-rose-300"}>
                      {peer.changePercent !== undefined ? formatPercent(peer.changePercent) : "N/A"}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </SurfaceCard>
      </div>

      <InsightCard title="Marketing and positioning insight" insight={data.marketingInsight} />
      <AskAnythingPanel placeholder={`Ask a follow-up about ${data.profile.companyName}`} />
    </PageContainer>
  );
}
