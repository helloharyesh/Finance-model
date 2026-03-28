import { NextResponse } from "next/server";

import { getMarketOverview } from "@/server/services/market-service";

export async function GET() {
  try {
    const data = await getMarketOverview();
    return NextResponse.json(data.marketSummary);
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to fetch market insight" }, { status: 500 });
  }
}
