import "server-only";

import { SECTOR_ETFS } from "@/lib/constants";
import { parseSearchIntent } from "@/lib/search-intent";
import type { SearchPageData } from "@/lib/types";
import { generateSearchAnswer } from "@/server/ai/generator";
import { MockMarketProvider } from "@/server/providers/mock-market-provider";
import { YahooFinanceProvider } from "@/server/providers/yahoo-finance-provider";
import { getCompanyNews } from "@/server/services/company-service";
import { getMarketOverview } from "@/server/services/market-service";
import { createCachedFn } from "@/server/cache";

const yahooProvider = new YahooFinanceProvider();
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

function isTickerLike(symbol: string) {
  return /^[A-Z][A-Z.\-]{0,5}$/.test(symbol);
}

function detectRedirectSymbol(query: string, matches: SearchPageData["matches"]) {
  const normalized = query.trim().toUpperCase();
  const exactSymbol = matches.find((item) => item.symbol === normalized);
  if (exactSymbol) {
    return exactSymbol.symbol;
  }

  const exactName = matches.find((item) => item.name.toLowerCase() === query.trim().toLowerCase());
  return exactName?.symbol;
}

export const getSearchPageData = createCachedFn(["search-page-data"], 180, async (query: string): Promise<SearchPageData> => {
  const intent = parseSearchIntent(query);
  const matches = await resolveWithFallback(
    () => yahooProvider.searchAssets(query),
    () => mockProvider.searchAssets(query),
  );
  const normalizedMatches =
    matches.length > 0
      ? matches
      : intent.symbols
          .filter((symbol) => isTickerLike(symbol))
          .map((symbol) => ({
            symbol,
            name: symbol,
            exchange: "N/A",
            type: "Equity",
            score: 0.5,
            source: "Intent parser fallback",
          }));
  const redirectSymbol =
    intent.kind === "question" || intent.kind === "compare" || intent.kind === "sector"
      ? undefined
      : detectRedirectSymbol(query, normalizedMatches);
  const relatedSymbols = [
    ...new Set([
      ...intent.symbols,
      ...normalizedMatches.slice(0, 4).map((item) => item.symbol),
      ...(intent.sector
        ? (SECTOR_ETFS.find((sector) => sector.name === intent.sector)?.leaders ?? [])
        : []),
    ]),
  ]
    .filter((symbol) => isTickerLike(symbol))
    .slice(0, 4);
  const marketOverview = await getMarketOverview();
  const headlines =
    relatedSymbols.length === 1
      ? await getCompanyNews(relatedSymbols[0], normalizedMatches.find((item) => item.symbol === relatedSymbols[0])?.name)
      : marketOverview.headlines;
  const answer = await generateSearchAnswer({
    query,
    matches: normalizedMatches,
    headlines,
    marketSummary: marketOverview.marketSummary,
  });

  if (intent.kind === "compare" && relatedSymbols.length >= 2) {
    answer.bullets.unshift(`Comparison focus: ${relatedSymbols[0]} versus ${relatedSymbols[1]}.`);
  }

  if (intent.kind === "sector" && intent.sector) {
    answer.bullets.unshift(`Sector lens: ${intent.sector}.`);
  }

  return {
    query,
    intent,
    matches: normalizedMatches,
    answer: {
      ...answer,
      relatedSymbols,
    },
    redirectSymbol,
  };
});
