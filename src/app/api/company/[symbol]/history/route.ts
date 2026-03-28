import { NextResponse } from "next/server";

import { rangeSchema, symbolSchema } from "@/lib/validations/schemas";
import { getCompanyHistory } from "@/server/services/company-service";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ symbol: string }> },
) {
  const { symbol } = await params;
  const parsedSymbol = symbolSchema.safeParse(symbol);
  const parsedRange = rangeSchema.safeParse(new URL(request.url).searchParams.get("range") ?? "1M");

  if (!parsedSymbol.success || !parsedRange.success) {
    return NextResponse.json({ error: "Invalid company history request" }, { status: 400 });
  }

  try {
    const data = await getCompanyHistory(parsedSymbol.data.toUpperCase(), parsedRange.data);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to fetch history" }, { status: 500 });
  }
}
