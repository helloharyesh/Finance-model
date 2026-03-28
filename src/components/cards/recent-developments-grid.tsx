import { SurfaceCard } from "@/components/cards/surface-card";
import type { RecentDevelopment } from "@/lib/types";
import { formatRelativeTime } from "@/lib/format";

export function RecentDevelopmentsGrid({ items }: { items: RecentDevelopment[] }) {
  return (
    <div className="grid gap-4 xl:grid-cols-3">
      {items.map((item) => (
        <SurfaceCard key={item.id} className="min-h-[220px] bg-[linear-gradient(180deg,rgba(19,19,22,0.98),rgba(10,10,12,0.96))]">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <span className="rounded-full border border-white/12 bg-blue-500/10 px-2 py-1 tracking-[0.16em] text-blue-200 uppercase">{item.tag}</span>
            <span>{formatRelativeTime(item.publishedAt)}</span>
          </div>
          <h3 className="mt-4 text-lg font-semibold leading-7 text-white">{item.title}</h3>
          <p className="mt-3 text-sm leading-7 text-zinc-400">{item.summary}</p>
        </SurfaceCard>
      ))}
    </div>
  );
}
