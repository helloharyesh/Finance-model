import type {
  CompanyHistoryPoint,
  CompanyProfile,
  CompanyQuote,
  Headline,
  MarketRange,
  Mover,
  MoverDirection,
  PeerCompany,
  SearchAssetMatch,
  SectorPerformance,
} from "@/lib/types";

export interface MarketDataProvider {
  getQuotes(symbols: string[]): Promise<CompanyQuote[]>;
  getHistory(symbol: string, range: MarketRange): Promise<CompanyHistoryPoint[]>;
  getMovers(direction: MoverDirection, count: number): Promise<Mover[]>;
  getCompanyProfile(symbol: string): Promise<CompanyProfile | null>;
  getCompanyPeers(symbol: string): Promise<PeerCompany[]>;
  searchAssets(query: string): Promise<SearchAssetMatch[]>;
  getSectorPerformance(): Promise<SectorPerformance[]>;
}

export interface NewsDataProvider {
  getMarketNews(): Promise<Headline[]>;
  getCompanyNews(symbol: string, companyName?: string): Promise<Headline[]>;
}
