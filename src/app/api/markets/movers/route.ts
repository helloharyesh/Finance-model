import { NextResponse } from "next/server";

import { moverDirectionSchema } from "@/lib/validations/schemas";
import { getTopMoversLive } from "@/server/services/market-service";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = moverDirectionSchema.safeParse(searchParams.get("direction") ?? "gainers");

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid mover direction" }, { status: 400 });
  }

  try {
    const data = await getTopMoversLive(parsed.data);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to fetch movers" }, { status: 500 });
  }
}
