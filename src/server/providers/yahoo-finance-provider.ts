import "server-only";

import YahooFinance from "yahoo-finance2";
import type { ChartResultArrayQuote } from "yahoo-finance2/modules/chart";

import { CHART_RANGES, SECTOR_ETFS } from "@/lib/constants";
import type {
  CompanyHistoryPoint,
  CompanyProfile,
  CompanyQuote,
  MarketRange,
  Mover,
  MoverDirection,
  PeerCompany,
  SearchAssetMatch,
  SectorPerformance,
} from "@/lib/types";
import type { MarketDataProvider } from "@/server/providers/base";
import {
  mapSectorQuotesToSectorPerformance,
  mapYahooChartToHistory,
  mapYahooQuoteSummaryToProfile,
  mapYahooQuoteToCompanyQuote,
  mapYahooScreenerQuoteToMover,
  mapYahooSearchQuoteToAssetMatch,
} from "@/server/transforms/yahoo";

let yahooClient: InstanceType<typeof YahooFinance> | null = null;

function getYahooClient() {
  if (!yahooClient) {
    yahooClient = new YahooFinance({ suppressNotices: ["yahooSurvey"] });
  }

  return yahooClient;
}

function extractChartQuotes(payload: unknown): ChartResultArrayQuote[] {
  if (!payload || typeof payload !== "object") {
    return [];
  }

  if ("quotes" in payload && Array.isArray(payload.quotes)) {
    return payload.quotes as ChartResultArrayQuote[];
  }

  return [];
}

export class YahooFinanceProvider implements MarketDataProvider {
  async getQuotes(symbols: string[]): Promise<CompanyQuote[]> {
    if (!symbols.length) {
      return [];
    }

    const quotes = await getYahooClient().quote(symbols, { return: "array" });
    return quotes.map((quote) => mapYahooQuoteToCompanyQuote(quote));
  }

  async getHistory(symbol: string, range: MarketRange): Promise<CompanyHistoryPoint[]> {
    const rangeConfig = CHART_RANGES.find((item) => item.label === range)!;
    const now = new Date();
    const period1 = rangeConfig.days ? new Date(now.getTime() - rangeConfig.days * 24 * 60 * 60 * 1000) : new Date("2000-01-01");
    const interval = rangeConfig.interval as "1m" | "5m" | "30m" | "1d" | "1wk" | "1mo";
    const baseOptions = {
      period1,
      period2: now,
      interval,
    };

    try {
      const firstAttempt = await getYahooClient().chart(
        symbol,
        {
          ...baseOptions,
          includePrePost: true,
        },
        { validateResult: false },
      );
      let quotes = extractChartQuotes(firstAttempt);

      if (!quotes.length) {
        const secondAttempt = await getYahooClient().chart(
          symbol,
          {
            ...baseOptions,
            includePrePost: false,
          },
          { validateResult: false },
        );
        quotes = extractChartQuotes(secondAttempt);
      }

      if (!quotes.length && range === "1D") {
        const thirdAttempt = await getYahooClient().chart(
          symbol,
          {
            period1,
            period2: now,
            interval: "1m",
            includePrePost: false,
          },
          { validateResult: false },
        );
        quotes = extractChartQuotes(thirdAttempt);
      }

      return mapYahooChartToHistory(quotes);
    } catch {
      return [];
    }
  }

  async getMovers(direction: MoverDirection, count: number): Promise<Mover[]> {
    const screener = await getYahooClient().screener({
      scrIds: direction === "gainers" ? "day_gainers" : "day_losers",
      count,
      region: "US",
      lang: "en-US",
    });

    return screener.quotes.map((quote) => mapYahooScreenerQuoteToMover(quote));
  }

  async getCompanyProfile(symbol: string): Promise<CompanyProfile | null> {
    const summary = await getYahooClient().quoteSummary(symbol, {
      modules: ["assetProfile", "price", "summaryDetail"],
    });

    return mapYahooQuoteSummaryToProfile(symbol, summary);
  }

  async getCompanyPeers(symbol: string): Promise<PeerCompany[]> {
    void symbol;
    return [];
  }

  async searchAssets(query: string): Promise<SearchAssetMatch[]> {
    const results = await getYahooClient().search(query, {
      quotesCount: 8,
      newsCount: 0,
      region: "US",
      lang: "en-US",
    });

    return results.quotes
      .filter((quote): quote is typeof quote & { isYahooFinance: true } => "isYahooFinance" in quote && quote.isYahooFinance)
      .map((quote) => mapYahooSearchQuoteToAssetMatch(quote));
  }

  async getSectorPerformance(): Promise<SectorPerformance[]> {
    const quotes = await this.getQuotes(SECTOR_ETFS.map((sector) => sector.symbol));
    return mapSectorQuotesToSectorPerformance(quotes);
  }
}
