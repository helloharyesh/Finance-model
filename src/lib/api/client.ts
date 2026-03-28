import type {
  CompanyHistoryPoint,
  CompanyPageData,
  CompanyQuote,
  Headline,
  MarketOverview,
  MarketRange,
  Mover,
  MoverDirection,
  PeerCompany,
  SearchPageData,
  SectorPerformance,
} from "@/lib/types";

async function fetchJson<T>(input: string) {
  const response = await fetch(input, {
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return (await response.json()) as T;
}

export const apiClient = {
  getMarketOverview: () => fetchJson<MarketOverview>("/api/markets/overview"),
  getMarketNews: () => fetchJson<Headline[]>("/api/markets/news"),
  getSectorPerformance: () => fetchJson<SectorPerformance[]>("/api/markets/sectors"),
  getMovers: (direction: MoverDirection) =>
    fetchJson<Mover[]>(`/api/markets/movers?direction=${direction}`),
  getCompany: (symbol: string) => fetchJson<CompanyPageData>(`/api/company/${symbol}`),
  getCompanyQuote: (symbol: string) => fetchJson<CompanyQuote>(`/api/company/${symbol}/quote`),
  getCompanyHistory: (symbol: string, range: MarketRange) =>
    fetchJson<CompanyHistoryPoint[]>(`/api/company/${symbol}/history?range=${range}`),
  getCompanyNews: (symbol: string) => fetchJson<Headline[]>(`/api/company/${symbol}/news`),
  getCompanyPeers: (symbol: string) => fetchJson<PeerCompany[]>(`/api/company/${symbol}/peers`),
  search: (query: string) => fetchJson<SearchPageData>(`/api/search?q=${encodeURIComponent(query)}`),
};
