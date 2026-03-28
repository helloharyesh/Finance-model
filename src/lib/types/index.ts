export type MarketRange = "1D" | "5D" | "1M" | "6M" | "1Y" | "MAX";
export type MoverDirection = "gainers" | "losers";
export type SentimentTone = "bullish" | "bearish" | "neutral";
export type InsightConfidence = "high" | "medium" | "low";

export interface SourceCitation {
  label: string;
  source: string;
  url?: string;
  timestamp?: string;
  note?: string;
}

export interface SparkPoint {
  timestamp: string;
  value: number;
}

export interface MarketIndex {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  spark: SparkPoint[];
  marketState: string;
  lastUpdated: string;
  source: string;
}

export interface Headline {
  id: string;
  title: string;
  summary: string;
  source: string;
  url?: string;
  publishedAt: string;
  relatedSymbols?: string[];
  imageUrl?: string;
  sentiment?: SentimentTone;
}

export interface RecentDevelopment extends Headline {
  tag: string;
}

export interface Mover {
  symbol: string;
  name: string;
  exchange: string;
  price: number;
  change: number;
  changePercent: number;
  volume?: number;
  marketCap?: number;
  spark?: SparkPoint[];
  note?: string;
  source: string;
}

export interface SectorPerformance {
  name: string;
  symbol: string;
  price: number;
  changePercent: number;
  value: number;
  leaders: string[];
  description: string;
  source: string;
}

export interface CompanyQuote {
  symbol: string;
  companyName: string;
  exchange: string;
  currency: string;
  price: number;
  change: number;
  changePercent: number;
  open?: number;
  high?: number;
  low?: number;
  previousClose?: number;
  volume?: number;
  averageVolume?: number;
  marketCap?: number;
  peRatio?: number;
  dayRange?: string;
  week52Range?: string;
  marketState: string;
  afterHoursPrice?: number;
  afterHoursChange?: number;
  afterHoursChangePercent?: number;
  lastUpdated: string;
  source: string;
}

export interface CompanyHistoryPoint {
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface CompanyProfile {
  symbol: string;
  companyName: string;
  exchange: string;
  sector?: string;
  industry?: string;
  country?: string;
  website?: string;
  employees?: number;
  ceo?: string;
  description?: string;
  marketCap?: number;
  peRatio?: number;
  averageVolume?: number;
  week52Range?: string;
  volume?: number;
  source: string;
}

export interface CompanySnapshotMetric {
  label: string;
  value: string;
}

export interface PeerCompany {
  symbol: string;
  name: string;
  price?: number;
  changePercent?: number;
  marketCap?: number;
  source: string;
}

export interface InsightDriver {
  title: string;
  detail: string;
  tone: SentimentTone;
}

export interface AiInsight {
  summary: string;
  facts: string[];
  interpretation: string[];
  drivers: InsightDriver[];
  confidence: InsightConfidence;
  citations: SourceCitation[];
  missingDataNotes: string[];
}

export interface SearchAssetMatch {
  symbol: string;
  name: string;
  exchange: string;
  type: string;
  score: number;
  sector?: string;
  industry?: string;
  source: string;
}

export interface SearchIntent {
  kind: "symbol" | "company" | "compare" | "sector" | "question";
  query: string;
  normalizedQuery: string;
  symbols: string[];
  sector?: string;
}

export interface SearchAnswer {
  title: string;
  summary: string;
  bullets: string[];
  relatedSymbols: string[];
  headlines: Headline[];
  citations: SourceCitation[];
  insight: AiInsight;
}

export interface MarketSentiment {
  label: string;
  tone: SentimentTone;
  detail: string;
}

export interface MarketOverview {
  indices: MarketIndex[];
  marketSummary: AiInsight;
  headlines: Headline[];
  developments: RecentDevelopment[];
  sectors: SectorPerformance[];
  gainers: Mover[];
  losers: Mover[];
  sentiment: MarketSentiment;
  lastUpdated: string;
}

export interface CompanyPageData {
  quote: CompanyQuote;
  profile: CompanyProfile;
  history: CompanyHistoryPoint[];
  historyRange: MarketRange;
  insight: AiInsight;
  marketingInsight: AiInsight;
  keyDrivers: InsightDriver[];
  bullCase: string[];
  bearCase: string[];
  news: Headline[];
  peers: PeerCompany[];
  snapshot: CompanySnapshotMetric[];
  sourceNotes: string[];
}

export interface SearchPageData {
  query: string;
  intent: SearchIntent;
  matches: SearchAssetMatch[];
  answer: SearchAnswer;
  redirectSymbol?: string;
}
