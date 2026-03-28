import { PageContainer } from "@/components/layout/page-container";
import { LoadingCard } from "@/components/states/loading-card";

export default function Loading() {
  return (
    <PageContainer className="space-y-6">
      <LoadingCard />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <LoadingCard />
        <LoadingCard />
        <LoadingCard />
        <LoadingCard />
      </div>
    </PageContainer>
  );
}
