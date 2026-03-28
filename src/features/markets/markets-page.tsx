import { MarketsLiveView } from "@/features/markets/markets-live-view";
import { getMarketOverview } from "@/server/services/market-service";

export async function MarketsPage() {
  const overview = await getMarketOverview();
  return <MarketsLiveView initialOverview={overview} />;
}
