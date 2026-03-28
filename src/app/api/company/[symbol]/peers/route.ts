import { NextResponse } from "next/server";

import { symbolSchema } from "@/lib/validations/schemas";
import { getCompanyPeers } from "@/server/services/company-service";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ symbol: string }> },
) {
  const { symbol } = await params;
  const parsed = symbolSchema.safeParse(symbol);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid symbol" }, { status: 400 });
  }

  try {
    const data = await getCompanyPeers(parsed.data.toUpperCase());
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to fetch peers" }, { status: 500 });
  }
}
