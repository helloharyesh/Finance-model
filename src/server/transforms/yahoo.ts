import type { ChartResultArrayQuote } from "yahoo-finance2/modules/chart";
import type { Quote } from "yahoo-finance2/modules/quote";
import type { QuoteSummaryResult } from "yahoo-finance2/modules/quoteSummary";
import type { ScreenerQuote } from "yahoo-finance2/modules/screener";
import type { SearchNews, SearchQuoteYahoo } from "yahoo-finance2/modules/search";

import { SECTOR_ETFS } from "@/lib/constants";
import type {
  CompanyHistoryPoint,
  CompanyProfile,
  CompanyQuote,
  Headline,
  Mover,
  PeerCompany,
  SearchAssetMatch,
  SectorPerformance,
} from "@/lib/types";

function toIso(date: Date | undefined | null) {
  return date ? new Date(date).toISOString() : new Date().toISOString();
}

export function mapYahooQuoteToCompanyQuote(quote: Quote): CompanyQuote {
  const marketState = (quote.marketState ?? "REGULAR").toUpperCase();
  let price = quote.regularMarketPrice ?? 0;
  let change = quote.regularMarketChange ?? 0;
  let changePercent = quote.regularMarketChangePercent ?? 0;
  let effectiveTime = quote.regularMarketTime ?? quote.extendedMarketTime;

  if (marketState.startsWith("PRE") && quote.preMarketPrice !== undefined) {
    price = quote.preMarketPrice;
    change = quote.preMarketChange ?? change;
    changePercent = quote.preMarketChangePercent ?? changePercent;
    effectiveTime = quote.preMarketTime ?? effectiveTime;
  } else if (marketState.startsWith("POST") && quote.postMarketPrice !== undefined) {
    price = quote.postMarketPrice;
    change = quote.postMarketChange ?? change;
    changePercent = quote.postMarketChangePercent ?? changePercent;
    effectiveTime = quote.postMarketTime ?? effectiveTime;
  }

  return {
    symbol: quote.symbol,
    companyName: quote.longName ?? quote.shortName ?? quote.symbol,
    exchange: quote.fullExchangeName ?? quote.exchange,
    currency: quote.currency ?? "USD",
    price,
    change,
    changePercent,
    open: quote.regularMarketOpen,
    high: quote.regularMarketDayHigh,
    low: quote.regularMarketDayLow,
    previousClose: quote.regularMarketPreviousClose,
    volume: quote.regularMarketVolume,
    averageVolume: quote.averageDailyVolume3Month ?? quote.averageDailyVolume10Day,
    marketCap: quote.marketCap,
    peRatio: quote.trailingPE ?? quote.forwardPE,
    dayRange:
      quote.regularMarketDayRange?.toString() ??
      (quote.regularMarketDayLow !== undefined && quote.regularMarketDayHigh !== undefined
        ? `${quote.regularMarketDayLow} - ${quote.regularMarketDayHigh}`
        : undefined),
    week52Range:
      quote.fiftyTwoWeekRange?.toString() ??
      (quote.fiftyTwoWeekLow !== undefined && quote.fiftyTwoWeekHigh !== undefined
        ? `${quote.fiftyTwoWeekLow} - ${quote.fiftyTwoWeekHigh}`
        : undefined),
    marketState: quote.marketState ?? "REGULAR",
    afterHoursPrice: quote.extendedMarketPrice ?? quote.postMarketPrice ?? quote.preMarketPrice,
    afterHoursChange: quote.extendedMarketChange ?? quote.postMarketChange ?? quote.preMarketChange,
    afterHoursChangePercent:
      quote.extendedMarketChangePercent ?? quote.postMarketChangePercent ?? quote.preMarketChangePercent,
    lastUpdated: toIso(effectiveTime),
    source: "Yahoo Finance",
  };
}

export function mapYahooChartToHistory(quotes: ChartResultArrayQuote[]): CompanyHistoryPoint[] {
  return quotes
    .filter((item) => item.close !== null)
    .map((item) => ({
      timestamp: item.date.toISOString(),
      open: item.open ?? item.close ?? 0,
      high: item.high ?? item.close ?? 0,
      low: item.low ?? item.close ?? 0,
      close: item.close ?? 0,
      volume: item.volume ?? 0,
    }));
}

export function mapYahooScreenerQuoteToMover(quote: ScreenerQuote): Mover {
  return {
    symbol: quote.symbol,
    name: quote.displayName ?? quote.shortName ?? quote.symbol,
    exchange: quote.fullExchangeName ?? quote.exchange,
    price: quote.regularMarketPrice,
    change: quote.regularMarketChange,
    changePercent: quote.regularMarketChangePercent,
    volume: quote.regularMarketVolume,
    marketCap: quote.marketCap,
    source: "Yahoo Finance",
  };
}

export function mapYahooSearchQuoteToAssetMatch(quote: SearchQuoteYahoo): SearchAssetMatch {
  return {
    symbol: quote.symbol,
    name: quote.longname ?? quote.shortname ?? quote.symbol,
    exchange: String(quote.exchDisp ?? quote.exchange),
    type: String(quote.quoteType),
    score: quote.score,
    sector: "sectorDisp" in quote ? String(quote.sectorDisp ?? "") || undefined : quote.sector,
    industry: "industryDisp" in quote ? String(quote.industryDisp ?? "") || undefined : quote.industry,
    source: "Yahoo Finance",
  };
}

export function mapYahooNewsToHeadline(item: SearchNews): Headline {
  return {
    id: item.uuid,
    title: item.title,
    summary: `${item.publisher} coverage tied to ${item.relatedTickers?.join(", ") ?? "the market"} remains one of the active threads shaping sentiment.`,
    source: item.publisher,
    url: item.link,
    publishedAt: item.providerPublishTime.toISOString(),
    relatedSymbols: item.relatedTickers,
    imageUrl: item.thumbnail?.resolutions?.[0]?.url,
  };
}

export function mapYahooQuoteSummaryToProfile(symbol: string, result: QuoteSummaryResult): CompanyProfile {
  const assetProfile = result.assetProfile;
  const summaryDetail = result.summaryDetail;
  const price = result.price;

  return {
    symbol,
    companyName: price?.longName ?? price?.shortName ?? symbol,
    exchange: price?.exchangeName ?? price?.exchange ?? "Yahoo Finance",
    sector: assetProfile?.sector,
    industry: assetProfile?.industry,
    country: assetProfile?.country,
    website: assetProfile?.website,
    employees: assetProfile?.fullTimeEmployees,
    ceo: assetProfile?.companyOfficers?.[0]?.name,
    description: assetProfile?.longBusinessSummary,
    marketCap: summaryDetail?.marketCap,
    peRatio: summaryDetail?.trailingPE ?? summaryDetail?.forwardPE,
    averageVolume: summaryDetail?.averageVolume,
    week52Range:
      summaryDetail?.fiftyTwoWeekLow !== undefined && summaryDetail?.fiftyTwoWeekHigh !== undefined
        ? `${summaryDetail.fiftyTwoWeekLow} - ${summaryDetail.fiftyTwoWeekHigh}`
        : undefined,
    volume: summaryDetail?.volume,
    source: "Yahoo Finance",
  };
}

export function mapSectorQuotesToSectorPerformance(quotes: CompanyQuote[]): SectorPerformance[] {
  return SECTOR_ETFS.map((sector) => {
    const quote = quotes.find((item) => item.symbol === sector.symbol);

    return {
      name: sector.name,
      symbol: sector.symbol,
      price: quote?.price ?? 0,
      changePercent: quote?.changePercent ?? 0,
      value: sector.value,
      leaders: [...sector.leaders],
      description: sector.description,
      source: quote?.source ?? "Yahoo Finance",
    };
  });
}

export function mapPeerSymbolsToPeers(symbols: string[], quotes: CompanyQuote[]): PeerCompany[] {
  return symbols.reduce<PeerCompany[]>((items, symbol) => {
      const quote = quotes.find((item) => item.symbol === symbol);
      if (!quote) {
        return items;
      }

      items.push({
        symbol,
        name: quote.companyName,
        price: quote.price,
        changePercent: quote.changePercent,
        marketCap: quote.marketCap,
        source: quote.source,
      });

      return items;
    }, []);
}
