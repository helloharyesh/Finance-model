import { NextResponse } from "next/server";

import { symbolSchema } from "@/lib/validations/schemas";
import { getCompanyQuoteLive } from "@/server/services/company-service";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ symbol: string }> },
) {
  try {
    const { symbol } = await params;
    const parsed = symbolSchema.safeParse(symbol);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid symbol" }, { status: 400 });
    }

    const data = await getCompanyQuoteLive(parsed.data.toUpperCase());
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch company quote" },
      { status: 500 },
    );
  }
}
