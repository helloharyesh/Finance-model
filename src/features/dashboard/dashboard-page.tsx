import { DashboardLiveView } from "@/features/dashboard/dashboard-live-view";
import { getMarketOverview } from "@/server/services/market-service";

export async function DashboardPage() {
  const overview = await getMarketOverview();

  return <DashboardLiveView initialOverview={overview} />;
}
