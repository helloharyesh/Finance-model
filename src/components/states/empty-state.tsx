import { Inbox } from "lucide-react";

import { SurfaceCard } from "@/components/cards/surface-card";

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <SurfaceCard className="flex min-h-[220px] flex-col items-center justify-center text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/12 bg-white/4">
        <Inbox className="h-6 w-6 text-zinc-300" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-zinc-400">{description}</p>
    </SurfaceCard>
  );
}
