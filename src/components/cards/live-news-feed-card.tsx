"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, Radio } from "lucide-react";

import type { Headline } from "@/lib/types";
import { apiClient } from "@/lib/api/client";
import { SurfaceCard } from "@/components/cards/surface-card";

function formatUtcClock(timestamp: string) {
  return `${new Date(timestamp).toISOString().slice(11, 16)} UTC`;
}

export function LiveNewsFeedCard({
  initialHeadlines,
  limit = 8,
}: {
  initialHeadlines: Headline[];
  limit?: number;
}) {
  const { data, isFetching } = useQuery({
    queryKey: ["market-news-live-wire"],
    queryFn: apiClient.getMarketNews,
    initialData: initialHeadlines,
    staleTime: 10_000,
    refetchInterval: 20_000,
    refetchIntervalInBackground: true,
  });

  const headlines = (data ?? initialHeadlines).slice(0, limit);

  return (
    <SurfaceCard>
      <div className="mb-4 flex items-center justify-between">
        <div className="inline-flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-blue-200 uppercase">
            <Radio className={`h-3.5 w-3.5 ${isFetching ? "animate-pulse" : ""}`} />
            Live Wire
          </span>
          <p className="text-xs text-zinc-500">Auto refresh 20s</p>
        </div>
        <p className="text-xs text-zinc-500">{headlines.length} stories</p>
      </div>

      <div className="max-h-[460px] space-y-2 overflow-y-auto pr-1">
        {headlines.map((headline) => (
          <article key={headline.id} className="rounded-2xl border border-white/8 bg-white/3 px-4 py-3 transition hover:border-white/16 hover:bg-white/6">
            <div className="mb-2 flex items-center gap-2 text-[11px] text-zinc-500">
              <span>{headline.source}</span>
              <span>{formatUtcClock(headline.publishedAt)}</span>
            </div>
            <p className="text-sm font-medium leading-6 text-zinc-100">{headline.title}</p>
            <p className="mt-1 text-sm leading-6 text-zinc-400">{headline.summary}</p>
            {headline.url ? (
              <Link
                href={headline.url}
                target="_blank"
                className="mt-2 inline-flex items-center gap-1 text-xs text-zinc-200 transition hover:text-white"
              >
                Open source
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ) : null}
          </article>
        ))}
      </div>
    </SurfaceCard>
  );
}
