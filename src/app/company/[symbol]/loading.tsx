import { PageContainer } from "@/components/layout/page-container";
import { LoadingCard } from "@/components/states/loading-card";

export default function Loading() {
  return (
    <PageContainer className="space-y-6">
      <LoadingCard />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.8fr)_340px]">
        <LoadingCard className="min-h-[420px]" />
        <LoadingCard className="min-h-[420px]" />
      </div>
    </PageContainer>
  );
}
