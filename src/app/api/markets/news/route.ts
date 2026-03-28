import { NextResponse } from "next/server";

import { getMarketNewsLive } from "@/server/services/market-service";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const data = await getMarketNewsLive();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to fetch market news" }, { status: 500 });
  }
}
