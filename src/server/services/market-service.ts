import "server-only";

import { TOP_INDEX_SYMBOLS } from "@/lib/constants";
import type { Headline, MarketIndex, MarketOverview, MarketSentiment, MoverDirection, RecentDevelopment } from "@/lib/types";
import { changeTone } from "@/lib/format";
import { createCachedFn } from "@/server/cache";
import { generateMarketSummary } from "@/server/ai/generator";
import { getMockIndices, getMockRecentDevelopments } from "@/server/mocks/data";
import { HybridNewsProvider } from "@/server/providers/news-provider";
import { MockMarketProvider } from "@/server/providers/mock-market-provider";
import { YahooFinanceProvider } from "@/server/providers/yahoo-finance-provider";

const yahooProvider = new YahooFinanceProvider();
const newsProvider = new HybridNewsProvider();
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

function toSpark(history: { timestamp: string; close: number }[]) {
  return history.slice(-20).map((point) => ({
    timestamp: point.timestamp,
    value: point.close,
  }));
}

function deriveDevelopments(headlines: Headline[]): RecentDevelopment[] {
  if (!headlines.length) {
    return getMockRecentDevelopments();
  }

  const tags = ["Macro", "Rates", "Rotation", "Breadth", "Volatility", "Earnings"];
  return headlines.slice(0, 6).map((headline, index) => ({
    ...headline,
    tag: tags[index] ?? "Markets",
  }));
}

function deriveSentiment(indices: MarketIndex[]): MarketSentiment {
  const averageChange = indices.reduce((sum, index) => sum + index.changePercent, 0) / indices.length;
  const tone = changeTone(averageChange);
  const label = tone === "bullish" ? "Constructive" : tone === "bearish" ? "Risk-Off" : "Balanced";

  return {
    label,
    tone,
    detail:
      tone === "bullish"
        ? "Leadership is favoring risk appetite and cyclical follow-through."
        : tone === "bearish"
          ? "Defensiveness and macro caution are carrying more weight."
          : "Cross-currents are offsetting each other and keeping the tape selective.",
  };
}

async function fetchTopIndices() {
  const symbols = TOP_INDEX_SYMBOLS.map((item) => item.symbol);
  const quotes = await resolveWithFallback(
    () => yahooProvider.getQuotes(symbols),
    () => mockProvider.getQuotes(symbols),
  );
  const histories = await Promise.all(
    symbols.map((symbol) =>
      resolveWithFallback(
        () => yahooProvider.getHistory(symbol, "1D"),
        () => mockProvider.getHistory(symbol, "1D"),
      ),
    ),
  );

  return TOP_INDEX_SYMBOLS.map(({ symbol, name }, index) => {
    const quote = quotes.find((item) => item.symbol === symbol);
    const fallback = getMockIndices().find((item) => item.symbol === symbol)!;
    const history = histories[index];

    return {
      symbol,
      name,
      price: quote?.price ?? fallback.price,
      change: quote?.change ?? fallback.change,
      changePercent: quote?.changePercent ?? fallback.changePercent,
      spark: history.length ? toSpark(history) : fallback.spark,
      marketState: quote?.marketState ?? fallback.marketState,
      lastUpdated: quote?.lastUpdated ?? fallback.lastUpdated,
      source: quote?.source ?? fallback.source,
    };
  });
}

async function fetchTopMovers(direction: MoverDirection) {
  return resolveWithFallback(
    () => yahooProvider.getMovers(direction, 5),
    () => mockProvider.getMovers(direction, 5),
  );
}

async function fetchSectorPerformance() {
  return resolveWithFallback(
    () => yahooProvider.getSectorPerformance(),
    () => mockProvider.getSectorPerformance(),
  );
}

async function fetchMarketNews() {
  return resolveWithFallback(
    () => newsProvider.getMarketNews(),
    () => mockProvider.getMarketNews(),
  );
}

async function buildMarketOverview(input: {
  getIndices: () => Promise<MarketIndex[]>;
  getHeadlines: () => Promise<Headline[]>;
  getGainers: () => Promise<Awaited<ReturnType<typeof fetchTopMovers>>>;
  getLosers: () => Promise<Awaited<ReturnType<typeof fetchTopMovers>>>;
  getSectors: () => Promise<Awaited<ReturnType<typeof fetchSectorPerformance>>>;
}): Promise<MarketOverview> {
  const [indices, headlines, gainers, losers, sectors] = await Promise.all([
    input.getIndices(),
    input.getHeadlines(),
    input.getGainers(),
    input.getLosers(),
    input.getSectors(),
  ]);

  const sentiment = deriveSentiment(indices);
  const developments = deriveDevelopments(headlines);
  const marketSummary = await generateMarketSummary({ indices, sectors, headlines });
  const lastUpdated =
    indices.map((item) => item.lastUpdated).sort().at(-1) ??
    headlines.map((item) => item.publishedAt).sort().at(-1) ??
    new Date().toISOString();

  return {
    indices,
    marketSummary,
    headlines,
    developments,
    sectors,
    gainers,
    losers,
    sentiment,
    lastUpdated,
  };
}

export async function getTopIndicesLive() {
  return fetchTopIndices();
}

export async function getTopMoversLive(direction: MoverDirection) {
  return fetchTopMovers(direction);
}

export async function getSectorPerformanceLive() {
  return fetchSectorPerformance();
}

export async function getMarketNewsLive() {
  return fetchMarketNews();
}

export async function getMarketOverviewLive() {
  return buildMarketOverview({
    getIndices: getTopIndicesLive,
    getHeadlines: getMarketNewsLive,
    getGainers: () => getTopMoversLive("gainers"),
    getLosers: () => getTopMoversLive("losers"),
    getSectors: getSectorPerformanceLive,
  });
}

export const getTopIndices = createCachedFn(["market-top-indices"], 60, fetchTopIndices);

export const getTopMovers = createCachedFn(["market-top-movers"], 180, async (direction: MoverDirection) => {
  return fetchTopMovers(direction);
});

export const getSectorPerformance = createCachedFn(["market-sectors"], 300, async () => {
  return fetchSectorPerformance();
});

export const getMarketNews = createCachedFn(["market-news"], 300, async () => {
  return fetchMarketNews();
});

export const getMarketOverview = createCachedFn(["market-overview"], 120, async (): Promise<MarketOverview> =>
  buildMarketOverview({
    getIndices: getTopIndices,
    getHeadlines: getMarketNews,
    getGainers: () => getTopMovers("gainers"),
    getLosers: () => getTopMovers("losers"),
    getSectors: getSectorPerformance,
  }),
);
