import { NextResponse } from "next/server";

import { searchQuerySchema } from "@/lib/validations/schemas";
import { getSearchPageData } from "@/server/services/search-service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = searchQuerySchema.safeParse(searchParams.get("q"));

  if (!parsed.success) {
    return NextResponse.json({ error: "Missing or invalid search query" }, { status: 400 });
  }

  try {
    const data = await getSearchPageData(parsed.data);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to search assets" }, { status: 500 });
  }
}
