import { PageContainer } from "@/components/layout/page-container";
import { SectionHeader } from "@/components/shell/section-header";
import { WatchlistTable } from "@/components/cards/watchlist-table";

export function WatchlistPage() {
  return (
    <PageContainer className="space-y-6">
      <SectionHeader
        eyebrow="Watchlist"
        title="Saved symbols with live pricing and quick narrative cues"
        description="This watchlist is persisted in local storage today and shaped so it can evolve into an auth-backed synced experience later."
      />
      <WatchlistTable />
    </PageContainer>
  );
}
