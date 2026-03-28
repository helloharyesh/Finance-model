import { NextResponse } from "next/server";

import { symbolSchema } from "@/lib/validations/schemas";
import { getCompanyPageData } from "@/server/services/company-service";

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
    const data = await getCompanyPageData(parsed.data.toUpperCase(), "1M");
    return NextResponse.json(data.insight);
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to fetch company insight" }, { status: 500 });
  }
}
