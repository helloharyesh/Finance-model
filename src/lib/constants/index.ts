import type { MarketRange } from "@/lib/types";

export const APP_NAME = "MarketPulse AI";

export const NAV_ITEMS = [
  { href: "/", label: "Dashboard" },
  { href: "/markets", label: "Markets" },
  { href: "/search?mode=companies", label: "Companies" },
  { href: "/watchlist", label: "Watchlist" },
  { href: "/search", label: "Search" },
] as const;

export const TOP_INDEX_SYMBOLS = [
  { symbol: "^GSPC", name: "S&P 500" },
  { symbol: "^IXIC", name: "Nasdaq" },
  { symbol: "^DJI", name: "Dow" },
  { symbol: "^VIX", name: "VIX" },
] as const;

export const SECTOR_ETFS = [
  {
    symbol: "XLK",
    name: "Technology",
    value: 16,
    leaders: ["NVDA", "MSFT", "AAPL"],
    description: "Semis and mega-cap software remain the main risk appetite barometer.",
  },
  {
    symbol: "XLC",
    name: "Communication Services",
    value: 11,
    leaders: ["META", "GOOGL", "NFLX"],
    description: "Platform ad demand and AI product monetization frame the group narrative.",
  },
  {
    symbol: "XLY",
    name: "Consumer Cyclical",
    value: 12,
    leaders: ["AMZN", "TSLA", "HD"],
    description: "Discretionary spending and pricing power are driving the cycle-sensitive tape.",
  },
  {
    symbol: "XLF",
    name: "Financials",
    value: 13,
    leaders: ["JPM", "BRK-B", "BAC"],
    description: "Rates expectations and capital markets activity remain the main swing factors.",
  },
  {
    symbol: "XLV",
    name: "Healthcare",
    value: 10,
    leaders: ["LLY", "UNH", "JNJ"],
    description: "Defensive demand is competing with biotech event-driven upside.",
  },
  {
    symbol: "XLE",
    name: "Energy",
    value: 8,
    leaders: ["XOM", "CVX", "COP"],
    description: "Crude, refining margins, and geopolitical risk set the tone here.",
  },
  {
    symbol: "XLI",
    name: "Industrials",
    value: 9,
    leaders: ["GE", "RTX", "CAT"],
    description: "Cyclicals are tracking PMIs, capex confidence, and transport demand.",
  },
  {
    symbol: "XLP",
    name: "Consumer Defensive",
    value: 7,
    leaders: ["WMT", "COST", "PG"],
    description: "Staples are acting as ballast when growth leadership fades.",
  },
  {
    symbol: "XLU",
    name: "Utilities",
    value: 6,
    leaders: ["NEE", "SO", "DUK"],
    description: "Yield sensitivity and defensiveness define the group.",
  },
  {
    symbol: "XLB",
    name: "Materials",
    value: 4,
    leaders: ["LIN", "APD", "ECL"],
    description: "Commodity pricing and global manufacturing demand drive the setup.",
  },
  {
    symbol: "XLRE",
    name: "Real Estate",
    value: 4,
    leaders: ["PLD", "AMT", "EQIX"],
    description: "Rate expectations continue to dominate REIT positioning.",
  },
] as const;

export const DEFAULT_WATCHLIST = ["AAPL", "MSFT", "NVDA", "AMZN", "META"];

export const CHART_RANGES: { label: MarketRange; days: number | null; interval: string }[] = [
  { label: "1D", days: 1, interval: "1m" },
  { label: "5D", days: 5, interval: "30m" },
  { label: "1M", days: 30, interval: "1d" },
  { label: "6M", days: 180, interval: "1d" },
  { label: "1Y", days: 365, interval: "1wk" },
  { label: "MAX", days: null, interval: "1mo" },
];

export const MARKET_QUERY_SYMBOLS = ["AAPL", "MSFT", "NVDA", "AMZN", "META", "TSLA", "GOOGL"];

export const SECTOR_KEYWORDS: Record<string, string> = {
  semiconductors: "Technology",
  tech: "Technology",
  software: "Technology",
  energy: "Energy",
  banks: "Financials",
  financials: "Financials",
  industrials: "Industrials",
  healthcare: "Healthcare",
  biotech: "Healthcare",
  consumer: "Consumer Cyclical",
  retail: "Consumer Cyclical",
  communications: "Communication Services",
  media: "Communication Services",
  utilities: "Utilities",
  realestate: "Real Estate",
  "real estate": "Real Estate",
};
