import { Skeleton } from "@/components/ui/skeleton";
import { SurfaceCard } from "@/components/cards/surface-card";

export function LoadingCard({ className }: { className?: string }) {
  return (
    <SurfaceCard className={className}>
      <div className="space-y-4">
        <Skeleton className="h-4 w-24 rounded-full bg-white/8" />
        <Skeleton className="h-8 w-3/4 rounded-full bg-white/8" />
        <Skeleton className="h-28 w-full rounded-[20px] bg-white/6" />
      </div>
    </SurfaceCard>
  );
}
