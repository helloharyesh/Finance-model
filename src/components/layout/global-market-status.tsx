"use client";

import { useQuery } from "@tanstack/react-query";

import { apiClient } from "@/lib/api/client";
import { formatRelativeTime, sentimentClasses } from "@/lib/format";

export function GlobalMarketStatus() {
  const { data } = useQuery({
    queryKey: ["market-overview"],
    queryFn: apiClient.getMarketOverview,
    staleTime: 5_000,
    refetchInterval: 15_000,
    refetchIntervalInBackground: true,
  });

  if (!data) {
    return null;
  }

  return (
    <div className="hidden items-center gap-3 lg:flex">
      <div className={`rounded-full border px-3 py-1 text-xs font-medium tracking-[0.14em] uppercase ${sentimentClasses(data.sentiment.tone)}`}>
        {data.sentiment.label}
      </div>
      <div className="text-right">
        <p className="text-[11px] text-zinc-500">Live update</p>
        <p className="font-mono text-xs text-zinc-200">{formatRelativeTime(data.lastUpdated)}</p>
      </div>
    </div>
  );
}
