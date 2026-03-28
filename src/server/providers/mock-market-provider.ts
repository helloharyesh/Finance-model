import "server-only";

import type { MarketDataProvider, NewsDataProvider } from "@/server/providers/base";
import {
  getMockCompanyNews,
  getMockHistory,
  getMockMarketNews,
  getMockMovers,
  getMockPeers,
  getMockProfile,
  getMockQuotes,
  getMockSearchMatches,
  getMockSectorPerformance,
} from "@/server/mocks/data";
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

export class MockMarketProvider implements MarketDataProvider, NewsDataProvider {
  async getQuotes(symbols: string[]): Promise<CompanyQuote[]> {
    return getMockQuotes(symbols);
  }

  async getHistory(symbol: string, range: MarketRange): Promise<CompanyHistoryPoint[]> {
    return getMockHistory(symbol, range);
  }

  async getMovers(direction: MoverDirection, count: number): Promise<Mover[]> {
    return getMockMovers(direction, count);
  }

  async getCompanyProfile(symbol: string): Promise<CompanyProfile | null> {
    return getMockProfile(symbol);
  }

  async getCompanyPeers(symbol: string): Promise<PeerCompany[]> {
    return getMockPeers(symbol);
  }

  async searchAssets(query: string): Promise<SearchAssetMatch[]> {
    return getMockSearchMatches(query);
  }

  async getSectorPerformance(): Promise<SectorPerformance[]> {
    return getMockSectorPerformance();
  }

  async getMarketNews(): Promise<Headline[]> {
    return getMockMarketNews();
  }

  async getCompanyNews(symbol: string, companyName?: string): Promise<Headline[]> {
    return getMockCompanyNews(symbol, companyName);
  }
}
