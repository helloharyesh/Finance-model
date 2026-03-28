import { SECTOR_KEYWORDS } from "@/lib/constants";
import type { SearchIntent } from "@/lib/types";

const SYMBOL_PATTERN = /\b[A-Z][A-Z.\-]{0,5}\b/g;
const STOP_SYMBOL_WORDS = new Set([
  "A",
  "AN",
  "AND",
  "ARE",
  "COMPARE",
  "DOWN",
  "FOR",
  "HAPPENING",
  "HOW",
  "IN",
  "IS",
  "ME",
  "MOVING",
  "NOW",
  "OF",
  "ON",
  "OR",
  "PLEASE",
  "THE",
  "TO",
  "TODAY",
  "UP",
  "VS",
  "VERSUS",
  "WHAT",
  "WHY",
  "WITH",
]);

const COMPANY_ALIASES: Record<string, string> = {
  apple: "AAPL",
  amazon: "AMZN",
  alphabet: "GOOGL",
  google: "GOOGL",
  meta: "META",
  microsoft: "MSFT",
  nvidia: "NVDA",
  tesla: "TSLA",
};

export function normalizeQuery(query: string) {
  return query.trim().replace(/\s+/g, " ");
}

export function parseSearchIntent(query: string): SearchIntent {
  const normalizedQuery = normalizeQuery(query);
  const lower = normalizedQuery.toLowerCase();
  const sector = Object.entries(SECTOR_KEYWORDS).find(([keyword]) => lower.includes(keyword))?.[1];
  const tokenMatches = normalizedQuery.toUpperCase().match(SYMBOL_PATTERN) ?? [];
  const symbolMatches = Array.from(
    new Set(
      tokenMatches
        .map((token) => token.replace(/\.$/, ""))
        .filter((token) => !STOP_SYMBOL_WORDS.has(token))
        .slice(0, 4),
    ),
  );
  const aliasSymbols = Object.entries(COMPANY_ALIASES)
    .filter(([name]) => lower.includes(name))
    .map(([, symbol]) => symbol);
  const resolvedSymbols = Array.from(new Set([...symbolMatches, ...aliasSymbols])).slice(0, 4);

  if (/compare|vs\.?|versus/.test(lower) && resolvedSymbols.length >= 2) {
    return {
      kind: "compare",
      query,
      normalizedQuery,
      symbols: resolvedSymbols.slice(0, 2),
    };
  }

  if (sector && /what is happening|what's happening|why|outlook|sector|in /.test(lower)) {
    return {
      kind: "sector",
      query,
      normalizedQuery,
      symbols: [],
      sector,
    };
  }

  if (resolvedSymbols.length === 1 && normalizedQuery.length <= 7) {
    return {
      kind: "symbol",
      query,
      normalizedQuery,
      symbols: resolvedSymbols,
    };
  }

  if (resolvedSymbols.length >= 1 && /why|down|up|moving|happening/.test(lower)) {
    return {
      kind: "question",
      query,
      normalizedQuery,
      symbols: resolvedSymbols.slice(0, 1),
    };
  }

  if (/inc|corp|corporation|company|holdings|group|technologies|systems/.test(lower)) {
    return {
      kind: "company",
      query,
      normalizedQuery,
      symbols: resolvedSymbols,
    };
  }

  return {
    kind: sector ? "sector" : "question",
    query,
    normalizedQuery,
    symbols: resolvedSymbols,
    sector,
  };
}

export function isLikelyTicker(query: string) {
  const normalized = normalizeQuery(query).toUpperCase();
  return /^[A-Z.\-]{1,6}$/.test(normalized);
}
