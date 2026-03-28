import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { Headline } from "@/lib/types";
import { formatRelativeTime } from "@/lib/format";
import { SurfaceCard } from "@/components/cards/surface-card";

export function HeadlineListCard({
  title,
  items,
}: {
  title: string;
  items: Headline[];
}) {
  return (
    <SurfaceCard>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="text-xs text-zinc-500">{items.length} headlines</p>
      </div>
      <div className="mt-4 divide-y divide-white/8">
        {items.map((headline) => (
          <div key={headline.id} className="grid gap-3 py-4 md:grid-cols-[1fr_auto] md:items-start">
            <div>
              <p className="text-sm font-medium leading-6 text-white">{headline.title}</p>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{headline.summary}</p>
            </div>
            <div className="flex items-center gap-3 text-xs text-zinc-500">
              <span>{headline.source}</span>
              <span>{formatRelativeTime(headline.publishedAt)}</span>
              {headline.url ? (
                <Link href={headline.url} target="_blank" className="inline-flex items-center gap-1 text-zinc-200 hover:text-white">
                  Source
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </SurfaceCard>
  );
}
