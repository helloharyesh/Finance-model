import "server-only";

import { formatCompactNumber, formatCurrency } from "@/lib/format";
import type { CompanyPageData, CompanySnapshotMetric, MarketRange } from "@/lib/types";
import { createCachedFn } from "@/server/cache";
import { buildBullBearNarrative, generateCompanyInsight } from "@/server/ai/generator";
import { MockMarketProvider } from "@/server/providers/mock-market-provider";
import { HybridNewsProvider } from "@/server/providers/news-provider";
import { SecondaryMarketProvider } from "@/server/providers/secondary-market-provider";
import { YahooFinanceProvider } from "@/server/providers/yahoo-finance-provider";
import { mapPeerSymbolsToPeers } from "@/server/transforms/yahoo";

const yahooProvider = new YahooFinanceProvider();
const newsProvider = new HybridNewsProvider();
const secondaryProvider = new SecondaryMarketProvider();
const mockProvider = new MockMarketProvider();

async function resolveWithFallback<T>(primary: () => Promise<T>, fallback: () => Promise<T> | T) {
  try {
    const value = await primary();
    if (Array.isArray(value) && value.length === 0) {
      return await fallback();
    }
    if (value === null || value === undefined) {
      return await fallback();
    }
    return value;
  } catch {
    return await fallback();
  }
}

function buildSnapshot(data: {
  marketCap?: number;
  peRatio?: number;
  volume?: number;
  averageVolume?: number;
  week52Range?: string;
  sector?: string;
  industry?: string;
}): CompanySnapshotMetric[] {
  return [
    { label: "Market Cap", value: formatCompactNumber(data.marketCap) },
    { label: "P/E Ratio", value: data.peRatio ? data.peRatio.toFixed(1) : "N/A" },
    { label: "Volume", value: formatCompactNumber(data.volume) },
    { label: "Average Volume", value: formatCompactNumber(data.averageVolume) },
    { label: "52-Week Range", value: data.week52Range ?? "N/A" },
    { label: "Sector", value: data.sector ?? "N/A" },
    { label: "Industry", value: data.industry ?? "N/A" },
  ];
}

async function fetchCompanyQuote(symbol: string) {
  const [quote] = await resolveWithFallback(
    () => yahooProvider.getQuotes([symbol.toUpperCase()]),
    () => mockProvider.getQuotes([symbol.toUpperCase()]),
  );
  return quote;
}

export async function getCompanyQuoteLive(symbol: string) {
  return fetchCompanyQuote(symbol);
}

export const getCompanyQuote = createCachedFn(["company-quote"], 60, async (symbol: string) => fetchCompanyQuote(symbol));

export const getCompanyHistory = createCachedFn(["company-history"], 60, async (symbol: string, range: MarketRange) => {
  return resolveWithFallback(
    () => yahooProvider.getHistory(symbol.toUpperCase(), range),
    () => mockProvider.getHistory(symbol.toUpperCase(), range),
  );
});

export const getCompanyProfile = createCachedFn(["company-profile"], 300, async (symbol: string) => {
  const profile = await resolveWithFallback(
    () => yahooProvider.getCompanyProfile(symbol.toUpperCase()),
    () => mockProvider.getCompanyProfile(symbol.toUpperCase()),
  );
  if (profile) {
    return profile;
  }

  const fallbackProfile = await mockProvider.getCompanyProfile(symbol.toUpperCase());
  if (!fallbackProfile) {
    throw new Error(`No company profile available for ${symbol.toUpperCase()}`);
  }

  return fallbackProfile;
});

export const getCompanyNews = createCachedFn(["company-news"], 300, async (symbol: string, companyName?: string) => {
  return resolveWithFallback(
    () => newsProvider.getCompanyNews(symbol.toUpperCase(), companyName),
    () => mockProvider.getCompanyNews(symbol.toUpperCase(), companyName),
  );
});

export const getCompanyPeers = createCachedFn(["company-peers"], 1800, async (symbol: string) => {
  const upper = symbol.toUpperCase();
  const peerSymbols = await secondaryProvider.getPeerSymbols(upper);
  if (peerSymbols.length) {
    const quotes = await resolveWithFallback(
      () => yahooProvider.getQuotes(peerSymbols),
      () => mockProvider.getQuotes(peerSymbols),
    );
    const peers = mapPeerSymbolsToPeers(peerSymbols, quotes);
    if (peers.length) {
      return peers;
    }
  }

  return resolveWithFallback(
    () => yahooProvider.getCompanyPeers(upper),
    () => mockProvider.getCompanyPeers(upper),
  );
});

export const getCompanyPageData = createCachedFn(
  ["company-page-data"],
  120,
  async (symbol: string, range: MarketRange = "1M"): Promise<CompanyPageData> => {
    const upper = symbol.toUpperCase();
    const [quote, profile, history, peers] = await Promise.all([
      getCompanyQuote(upper),
      getCompanyProfile(upper),
      getCompanyHistory(upper, range),
      getCompanyPeers(upper),
    ]);
    const news = await getCompanyNews(upper, profile.companyName);
    const insight = await generateCompanyInsight({
      quote,
      profile,
      headlines: news,
      peers: peers.map((peer) => peer.symbol),
    });
    const marketingInsight = await generateCompanyInsight({
      quote,
      profile,
      headlines: news,
      peers: peers.map((peer) => peer.symbol),
      mode: "marketing",
    });
    const bullBear = buildBullBearNarrative(quote, profile, news);

    return {
      quote,
      profile,
      history,
      historyRange: range,
      insight,
      marketingInsight,
      keyDrivers: insight.drivers,
      bullCase: bullBear.bullCase,
      bearCase: bullBear.bearCase,
      news,
      peers,
      snapshot: buildSnapshot({
        marketCap: profile.marketCap,
        peRatio: profile.peRatio,
        volume: quote.volume,
        averageVolume: profile.averageVolume,
        week52Range: profile.week52Range,
        sector: profile.sector,
        industry: profile.industry,
      }),
      sourceNotes: [
        quote.source.includes("Demo") || profile.source.includes("Demo")
          ? "Some company data is currently being served from the built-in demo fallback."
          : `Primary quote source: ${quote.source}.`,
        news.every((item) => item.source === "MarketPulse Research")
          ? "News coverage is using the curated demo feed. Add a news API key for live coverage."
          : "News headlines are coming from live or semi-live upstream sources.",
        `Current price: ${formatCurrency(quote.price, quote.currency)}.`,
      ],
    };
  },
);
