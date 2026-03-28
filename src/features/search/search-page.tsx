import Link from "next/link";

import { AskAnythingPanel } from "@/components/search/ask-anything-panel";
import { HeadlineListCard } from "@/components/cards/headline-list-card";
import { EmptyState } from "@/components/states/empty-state";
import { InsightCard } from "@/components/cards/insight-card";
import { PageContainer } from "@/components/layout/page-container";
import { SectionHeader } from "@/components/shell/section-header";
import { SurfaceCard } from "@/components/cards/surface-card";
import type { SearchPageData } from "@/lib/types";

export function SearchLandingPage({ mode }: { mode?: string }) {
  return (
    <PageContainer className="space-y-6">
      <SectionHeader
        eyebrow={mode === "companies" ? "Companies" : "Search"}
        title={mode === "companies" ? "Search companies, tickers, and themes" : "Ask the market a direct question"}
        description="Search by ticker, company name, or a natural language question and MarketPulse will route you to the right answer surface."
      />
      <AskAnythingPanel />
      <EmptyState
        title="Search is ready"
        description='Try prompts like "Why is Tesla down?", "Compare Apple and Microsoft", or "What is happening in semiconductors?"'
      />
    </PageContainer>
  );
}

export function SearchResultsPage({ data }: { data: SearchPageData }) {
  const bullets =
    data.answer.bullets.length > 0
      ? data.answer.bullets
      : [
          "Direct asset matching was limited, so this answer is using market context plus available headlines.",
          "Try using a ticker symbol like TSLA, AAPL, NVDA, AMZN, META, or MSFT for a deeper company-level response.",
        ];

  return (
    <PageContainer className="space-y-6">
      <SectionHeader
        eyebrow="Search Answer"
        title={data.answer.title}
        description={data.answer.summary}
      />
      <AskAnythingPanel compact placeholder={data.query} />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_1fr]">
        <InsightCard title="Structured Answer" insight={data.answer.insight} />
        <SurfaceCard>
          <h3 className="text-lg font-semibold text-white">Direct Takeaways</h3>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-zinc-300">
            {bullets.map((bullet) => (
              <li key={bullet} className="rounded-[20px] border border-white/10 bg-white/3 px-4 py-3">
                {bullet}
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-zinc-500 uppercase">Related Symbols</p>
            <div className="flex flex-wrap gap-2">
              {data.answer.relatedSymbols.map((symbol) => (
                <Link
                  key={symbol}
                  href={`/company/${symbol}`}
                  className="rounded-full border border-white/10 bg-white/4 px-3 py-2 text-sm text-zinc-200 transition hover:bg-white/10 hover:text-white"
                >
                  {symbol}
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-5">
            <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-zinc-500 uppercase">Asset Matches</p>
            <div className="space-y-2">
              {data.matches.slice(0, 5).map((match) => (
                <Link
                  key={match.symbol}
                  href={`/company/${match.symbol}`}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/3 px-4 py-3 transition hover:border-white/16 hover:bg-white/8"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">{match.symbol}</p>
                    <p className="text-xs text-zinc-400">{match.name}</p>
                  </div>
                  <p className="text-xs text-zinc-500">{match.exchange}</p>
                </Link>
              ))}
              {data.matches.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-white/3 px-4 py-3 text-sm text-zinc-400">
                  No direct symbol matches found for this query yet.
                </div>
              ) : null}
            </div>
          </div>
        </SurfaceCard>
      </div>
      <HeadlineListCard title="Relevant Headlines" items={data.answer.headlines} />
    </PageContainer>
  );
}
