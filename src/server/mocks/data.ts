import { CHART_RANGES, DEFAULT_WATCHLIST, SECTOR_ETFS, TOP_INDEX_SYMBOLS } from "@/lib/constants";
import type {
  CompanyHistoryPoint,
  CompanyProfile,
  CompanyQuote,
  Headline,
  MarketIndex,
  MarketRange,
  Mover,
  PeerCompany,
  RecentDevelopment,
  SearchAssetMatch,
  SectorPerformance,
  SparkPoint,
} from "@/lib/types";

type CompanySeed = {
  symbol: string;
  companyName: string;
  exchange: string;
  sector: string;
  industry: string;
  ceo: string;
  country: string;
  employees: number;
  description: string;
  website: string;
  basePrice: number;
  marketCap: number;
  averageVolume: number;
  peRatio: number;
  peers: string[];
};

const companySeeds: Record<string, CompanySeed> = {
  AAPL: {
    symbol: "AAPL",
    companyName: "Apple Inc.",
    exchange: "NASDAQ",
    sector: "Technology",
    industry: "Consumer Electronics",
    ceo: "Tim Cook",
    country: "United States",
    employees: 161_000,
    description:
      "Apple designs premium consumer hardware, software, and services, with investor attention centered on ecosystem monetization, services durability, and AI-enabled device upgrades.",
    website: "https://www.apple.com",
    basePrice: 214.2,
    marketCap: 3_250_000_000_000,
    averageVolume: 58_000_000,
    peRatio: 32.6,
    peers: ["MSFT", "GOOGL", "META"],
  },
  MSFT: {
    symbol: "MSFT",
    companyName: "Microsoft Corporation",
    exchange: "NASDAQ",
    sector: "Technology",
    industry: "Software Infrastructure",
    ceo: "Satya Nadella",
    country: "United States",
    employees: 221_000,
    description:
      "Microsoft blends enterprise software, cloud infrastructure, productivity, and AI platforms, making Azure growth and margin durability the core investor debate.",
    website: "https://www.microsoft.com",
    basePrice: 428.5,
    marketCap: 3_180_000_000_000,
    averageVolume: 24_500_000,
    peRatio: 35.4,
    peers: ["AAPL", "GOOGL", "AMZN"],
  },
  NVDA: {
    symbol: "NVDA",
    companyName: "NVIDIA Corporation",
    exchange: "NASDAQ",
    sector: "Technology",
    industry: "Semiconductors",
    ceo: "Jensen Huang",
    country: "United States",
    employees: 29_600,
    description:
      "NVIDIA remains the defining AI infrastructure trade, with hyperscaler capex, GPU supply visibility, and competitive positioning driving sentiment.",
    website: "https://www.nvidia.com",
    basePrice: 917.8,
    marketCap: 2_250_000_000_000,
    averageVolume: 49_500_000,
    peRatio: 52.1,
    peers: ["AMD", "AVGO", "TSM"],
  },
  AMZN: {
    symbol: "AMZN",
    companyName: "Amazon.com, Inc.",
    exchange: "NASDAQ",
    sector: "Consumer Cyclical",
    industry: "Internet Retail",
    ceo: "Andy Jassy",
    country: "United States",
    employees: 1_525_000,
    description:
      "Amazon sits at the intersection of consumer demand, logistics efficiency, advertising, and cloud spending, keeping investors focused on operating leverage.",
    website: "https://www.amazon.com",
    basePrice: 188.4,
    marketCap: 1_980_000_000_000,
    averageVolume: 40_200_000,
    peRatio: 44.2,
    peers: ["WMT", "BABA", "SHOP"],
  },
  META: {
    symbol: "META",
    companyName: "Meta Platforms, Inc.",
    exchange: "NASDAQ",
    sector: "Communication Services",
    industry: "Internet Content & Information",
    ceo: "Mark Zuckerberg",
    country: "United States",
    employees: 69_300,
    description:
      "Meta's stock narrative is anchored by ad monetization, engagement resilience, and whether AI spending can expand the platform moat without eroding margins.",
    website: "https://about.meta.com",
    basePrice: 508.9,
    marketCap: 1_300_000_000_000,
    averageVolume: 16_500_000,
    peRatio: 29.1,
    peers: ["GOOGL", "SNAP", "PINS"],
  },
  TSLA: {
    symbol: "TSLA",
    companyName: "Tesla, Inc.",
    exchange: "NASDAQ",
    sector: "Consumer Cyclical",
    industry: "Auto Manufacturers",
    ceo: "Elon Musk",
    country: "United States",
    employees: 140_400,
    description:
      "Tesla trades on demand durability, EV pricing pressure, autonomy optionality, and the market's willingness to underwrite future margin recovery.",
    website: "https://www.tesla.com",
    basePrice: 177.7,
    marketCap: 565_000_000_000,
    averageVolume: 103_000_000,
    peRatio: 51.8,
    peers: ["GM", "RIVN", "F"],
  },
  GOOGL: {
    symbol: "GOOGL",
    companyName: "Alphabet Inc.",
    exchange: "NASDAQ",
    sector: "Communication Services",
    industry: "Internet Content & Information",
    ceo: "Sundar Pichai",
    country: "United States",
    employees: 182_500,
    description:
      "Alphabet combines search, YouTube, cloud, and AI model distribution, with investor focus shifting between ad cyclicality and cloud profitability.",
    website: "https://abc.xyz",
    basePrice: 161.4,
    marketCap: 2_020_000_000_000,
    averageVolume: 26_000_000,
    peRatio: 24.7,
    peers: ["META", "MSFT", "AMZN"],
  },
  AMD: {
    symbol: "AMD",
    companyName: "Advanced Micro Devices, Inc.",
    exchange: "NASDAQ",
    sector: "Technology",
    industry: "Semiconductors",
    ceo: "Lisa Su",
    country: "United States",
    employees: 28_000,
    description:
      "AMD is increasingly evaluated through its AI accelerator roadmap and the durability of PC and server recovery.",
    website: "https://www.amd.com",
    basePrice: 174.6,
    marketCap: 282_000_000_000,
    averageVolume: 52_000_000,
    peRatio: 48.2,
    peers: ["NVDA", "INTC", "AVGO"],
  },
};

const indexSeeds = {
  "^GSPC": { name: "S&P 500", exchange: "INDEX", basePrice: 5298.4, changePercent: 0.38 },
  "^IXIC": { name: "Nasdaq", exchange: "INDEX", basePrice: 16672.2, changePercent: 0.58 },
  "^DJI": { name: "Dow", exchange: "INDEX", basePrice: 39445.6, changePercent: -0.11 },
  "^VIX": { name: "VIX", exchange: "INDEX", basePrice: 14.62, changePercent: -1.85 },
};

function nowIso() {
  return new Date().toISOString();
}

function hoursAgo(hours: number) {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

function seedFromString(input: string) {
  return Array.from(input).reduce((sum, char) => sum + char.charCodeAt(0), 0);
}

function makeSpark(base: number, seed: number, points = 20): SparkPoint[] {
  return Array.from({ length: points }, (_, index) => {
    const drift = Math.sin((index + seed) / 3.4) * base * 0.008;
    const noise = Math.cos((index + seed) / 2.7) * base * 0.004;

    return {
      timestamp: new Date(Date.now() - (points - index) * 15 * 60_000).toISOString(),
      value: Number((base + drift + noise).toFixed(2)),
    };
  });
}

function buildQuote(symbol: string, basePrice: number, changePercent: number, name: string, exchange: string) {
  const previousClose = basePrice / (1 + changePercent / 100);
  const change = basePrice - previousClose;
  const seed = seedFromString(symbol);

  return {
    symbol,
    companyName: name,
    exchange,
    currency: "USD",
    price: Number(basePrice.toFixed(2)),
    change: Number(change.toFixed(2)),
    changePercent: Number(changePercent.toFixed(2)),
    open: Number((previousClose * 1.003).toFixed(2)),
    high: Number((basePrice * 1.012).toFixed(2)),
    low: Number((basePrice * 0.988).toFixed(2)),
    previousClose: Number(previousClose.toFixed(2)),
    volume: 2_500_000 + seed * 1000,
    averageVolume: 4_100_000 + seed * 1200,
    marketCap: 30_000_000_000 + seed * 10_000_000,
    peRatio: Number((15 + (seed % 30)).toFixed(1)),
    dayRange: `${(basePrice * 0.988).toFixed(2)} - ${(basePrice * 1.012).toFixed(2)}`,
    week52Range: `${(basePrice * 0.72).toFixed(2)} - ${(basePrice * 1.3).toFixed(2)}`,
    marketState: "REGULAR",
    afterHoursPrice: Number((basePrice * (1 + changePercent / 900)).toFixed(2)),
    afterHoursChange: Number((change / 7).toFixed(2)),
    afterHoursChangePercent: Number((changePercent / 7).toFixed(2)),
    lastUpdated: nowIso(),
    source: "MarketPulse Demo Feed",
  } satisfies CompanyQuote;
}

function buildHistory(symbol: string, basePrice: number, range: MarketRange): CompanyHistoryPoint[] {
  const rangeConfig = CHART_RANGES.find((item) => item.label === range)!;
  const points =
    range === "1D" ? 48 : range === "5D" ? 40 : range === "1M" ? 30 : range === "6M" ? 26 : range === "1Y" ? 52 : 72;
  const seed = seedFromString(symbol);

  return Array.from({ length: points }, (_, index) => {
    const step = points - index;
    const wave = Math.sin((index + seed) / 3.5) * basePrice * 0.025;
    const trend = ((index / points) * basePrice * ((seed % 7) - 3)) / 250;
    const close = basePrice + wave + trend;
    const open = close * (1 - 0.004);
    const high = close * 1.009;
    const low = close * 0.991;
    const minutes = range === "1D" ? step * 10 : step * (rangeConfig.days ?? 730);

    return {
      timestamp: new Date(Date.now() - minutes * 60_000).toISOString(),
      open: Number(open.toFixed(2)),
      high: Number(high.toFixed(2)),
      low: Number(low.toFixed(2)),
      close: Number(close.toFixed(2)),
      volume: 1_500_000 + ((seed + index * 77) % 9_000_000),
    };
  });
}

function buildHeadline(id: string, title: string, summary: string, publishedAt: string, relatedSymbols?: string[]): Headline {
  return {
    id,
    title,
    summary,
    source: "MarketPulse Research",
    publishedAt,
    relatedSymbols,
    url: "https://finance.yahoo.com",
  };
}

export function getMockQuote(symbol: string): CompanyQuote {
  const upper = symbol.toUpperCase();
  const company = companySeeds[upper];

  if (company) {
    const seed = seedFromString(upper);
    const changePercent = Number((((seed % 11) - 5) * 0.63).toFixed(2));
    return {
      ...buildQuote(upper, company.basePrice, changePercent, company.companyName, company.exchange),
      volume: company.averageVolume * 0.92,
      averageVolume: company.averageVolume,
      marketCap: company.marketCap,
      peRatio: company.peRatio,
      week52Range: `${(company.basePrice * 0.64).toFixed(2)} - ${(company.basePrice * 1.44).toFixed(2)}`,
    };
  }

  const index = indexSeeds[upper as keyof typeof indexSeeds];
  if (index) {
    return buildQuote(upper, index.basePrice, index.changePercent, index.name, index.exchange);
  }

  return buildQuote(upper, 120 + (seedFromString(upper) % 80), ((seedFromString(upper) % 9) - 4) * 0.7, upper, "NASDAQ");
}

export function getMockQuotes(symbols: string[]) {
  return symbols.map((symbol) => getMockQuote(symbol));
}

export function getMockHistory(symbol: string, range: MarketRange) {
  const quote = getMockQuote(symbol);
  return buildHistory(symbol.toUpperCase(), quote.price, range);
}

export function getMockProfile(symbol: string): CompanyProfile {
  const upper = symbol.toUpperCase();
  const company = companySeeds[upper];
  const quote = getMockQuote(upper);

  if (company) {
    return {
      symbol: upper,
      companyName: company.companyName,
      exchange: company.exchange,
      sector: company.sector,
      industry: company.industry,
      country: company.country,
      website: company.website,
      employees: company.employees,
      ceo: company.ceo,
      description: company.description,
      marketCap: company.marketCap,
      peRatio: company.peRatio,
      averageVolume: company.averageVolume,
      week52Range: quote.week52Range,
      volume: quote.volume,
      source: "MarketPulse Demo Feed",
    };
  }

  return {
    symbol: upper,
    companyName: upper,
    exchange: "NASDAQ",
    sector: "Technology",
    industry: "Software",
    country: "United States",
    description:
      "Fallback company profile generated from seeded demo data. Add provider credentials for live business metadata.",
    marketCap: quote.marketCap,
    peRatio: quote.peRatio,
    averageVolume: quote.averageVolume,
    week52Range: quote.week52Range,
    volume: quote.volume,
    source: "MarketPulse Demo Feed",
  };
}

export function getMockPeers(symbol: string): PeerCompany[] {
  const peers =
    companySeeds[symbol.toUpperCase()]?.peers ?? DEFAULT_WATCHLIST.filter((item) => item !== symbol.toUpperCase()).slice(0, 3);

  return peers.map((peer) => {
    const peerQuote = getMockQuote(peer);
    return {
      symbol: peer,
      name: getMockProfile(peer).companyName,
      price: peerQuote.price,
      changePercent: peerQuote.changePercent,
      marketCap: peerQuote.marketCap,
      source: "MarketPulse Demo Feed",
    };
  });
}

export function getMockMarketNews(): Headline[] {
  return [
    buildHeadline(
      "headline-market-1",
      "Mega-cap leadership steadies the tape as investors look for follow-through in AI spending.",
      "Large-cap technology is carrying index resilience, while traders continue to test whether earnings breadth can extend beyond the usual leaders.",
      hoursAgo(1),
      ["AAPL", "MSFT", "NVDA"],
    ),
    buildHeadline(
      "headline-market-2",
      "Treasury yields and the dollar remain the main cross-asset pressure points for equities.",
      "Macro desks are focused on whether rate expectations stay restrictive enough to limit multiple expansion outside the highest-quality names.",
      hoursAgo(3),
      ["^GSPC", "^DJI"],
    ),
    buildHeadline(
      "headline-market-3",
      "Energy and industrials are seeing selective interest as traders rotate toward cash-flow stability.",
      "Sector flows suggest investors still want cyclical exposure, but in businesses with visible pricing power and better balance-sheet resilience.",
      hoursAgo(5),
      ["XLE", "XLI"],
    ),
    buildHeadline(
      "headline-market-4",
      "Semiconductor demand commentary continues to set the tone for broader growth sentiment.",
      "Chip supply chains remain one of the clearest windows into AI infrastructure demand and enterprise spending conviction.",
      hoursAgo(7),
      ["NVDA", "AMD"],
    ),
    buildHeadline(
      "headline-market-5",
      "Defensive sectors are firming slightly as traders balance upside participation with valuation discipline.",
      "Healthcare and staples are catching incremental bids, reflecting a market that still wants quality alongside momentum.",
      hoursAgo(9),
      ["XLV", "XLP"],
    ),
  ];
}

export function getMockRecentDevelopments(): RecentDevelopment[] {
  return getMockMarketNews().slice(0, 3).map((headline, index) => ({
    ...headline,
    tag: ["Macro", "Rates", "Rotation"][index] ?? "Markets",
  }));
}

export function getMockCompanyNews(symbol: string, companyName?: string): Headline[] {
  const profile = getMockProfile(symbol);
  const name = companyName ?? profile.companyName;

  return [
    buildHeadline(
      `${symbol}-news-1`,
      `${name} stays in focus as investors weigh execution against valuation expectations.`,
      `${name} remains a high-attention name because the market is balancing near-term execution data with a longer-duration growth narrative.`,
      hoursAgo(2),
      [symbol.toUpperCase()],
    ),
    buildHeadline(
      `${symbol}-news-2`,
      `${profile.sector} peers are being repriced around demand visibility and margin durability.`,
      `Recent coverage suggests investors are increasingly focused on which companies can sustain pricing power and operating discipline as expectations reset.`,
      hoursAgo(6),
      [symbol.toUpperCase()],
    ),
    buildHeadline(
      `${symbol}-news-3`,
      `Analysts continue to debate whether ${name}'s current narrative is cyclical or structural.`,
      `The tone of recent commentary is less about headline revenue and more about whether management can prove the business model is improving in quality.`,
      hoursAgo(10),
      [symbol.toUpperCase()],
    ),
  ];
}

export function getMockMovers(direction: "gainers" | "losers", count = 5): Mover[] {
  const templates: [string, string, number][] =
    direction === "gainers"
      ? [
          ["SMCI", "Super Micro Computer, Inc.", 8.4],
          ["PLTR", "Palantir Technologies Inc.", 6.1],
          ["ARM", "Arm Holdings plc", 5.8],
          ["CRWD", "CrowdStrike Holdings, Inc.", 5.3],
          ["AVGO", "Broadcom Inc.", 4.9],
        ]
      : [
          ["TSLA", "Tesla, Inc.", -4.8],
          ["SNOW", "Snowflake Inc.", -3.7],
          ["ROKU", "Roku, Inc.", -3.4],
          ["FSLR", "First Solar, Inc.", -2.9],
          ["BABA", "Alibaba Group Holding Limited", -2.6],
        ];

  return templates.slice(0, count).map(([symbol, name, changePercent]) => {
    const quote = getMockQuote(symbol);
    return {
      symbol,
      name,
      exchange: "NASDAQ",
      price: Number((quote.price * (1 + changePercent / 100)).toFixed(2)),
      change: Number(((quote.price * changePercent) / 100).toFixed(2)),
      changePercent,
      volume: quote.averageVolume,
      marketCap: quote.marketCap,
      spark: makeSpark(quote.price, seedFromString(symbol)),
      note:
        direction === "gainers"
          ? "Momentum names are attracting flow after strong revenue and AI demand reads."
          : "The pullback reflects a mix of profit-taking, valuation compression, and guidance caution.",
      source: "MarketPulse Demo Feed",
    };
  });
}

export function getMockSectorPerformance(): SectorPerformance[] {
  const changes = [1.42, 0.88, 0.53, 0.32, -0.11, 1.18, -0.48, 0.14, -0.06, -0.55, -0.72];

  return SECTOR_ETFS.map((sector, index) => ({
    name: sector.name,
    symbol: sector.symbol,
    price: Number((32 + index * 9.4).toFixed(2)),
    changePercent: changes[index] ?? 0,
    value: sector.value,
    leaders: [...sector.leaders],
    description: sector.description,
    source: "MarketPulse Demo Feed",
  }));
}

export function getMockIndices(): MarketIndex[] {
  return TOP_INDEX_SYMBOLS.map(({ symbol, name }) => {
    const quote = getMockQuote(symbol);
    return {
      symbol,
      name,
      price: quote.price,
      change: quote.change,
      changePercent: quote.changePercent,
      spark: makeSpark(quote.price, seedFromString(symbol)),
      marketState: quote.marketState,
      lastUpdated: quote.lastUpdated,
      source: quote.source,
    };
  });
}

export function getMockSearchMatches(query: string): SearchAssetMatch[] {
  const normalized = query.trim().toLowerCase();

  return Object.values(companySeeds)
    .filter(
      (company) =>
        company.symbol.toLowerCase().includes(normalized) ||
        company.companyName.toLowerCase().includes(normalized) ||
        company.sector.toLowerCase().includes(normalized),
    )
    .slice(0, 6)
    .map((company, index) => ({
      symbol: company.symbol,
      name: company.companyName,
      exchange: company.exchange,
      type: "EQUITY",
      score: Number((1 - index * 0.08).toFixed(2)),
      sector: company.sector,
      industry: company.industry,
      source: "MarketPulse Demo Feed",
    }));
}
