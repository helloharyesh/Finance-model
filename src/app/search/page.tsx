import { redirect } from "next/navigation";

import { SearchLandingPage, SearchResultsPage } from "@/features/search/search-page";
import { getSearchPageData } from "@/server/services/search-service";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; mode?: string }>;
}) {
  const { q, mode } = await searchParams;
  const query = q?.trim();

  if (!query) {
    return <SearchLandingPage mode={mode} />;
  }

  const data = await getSearchPageData(query);
  if (data.redirectSymbol) {
    redirect(`/company/${data.redirectSymbol}`);
  }

  return <SearchResultsPage data={data} />;
}
