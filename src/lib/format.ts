import type { MarketRange, SentimentTone } from "@/lib/types";

const currencyFormatters = new Map<string, Intl.NumberFormat>();

export function formatCurrency(value: number | null | undefined, currency = "USD") {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "N/A";
  }

  if (!currencyFormatters.has(currency)) {
    currencyFormatters.set(
      currency,
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency,
        maximumFractionDigits: value >= 1000 ? 0 : 2,
      }),
    );
  }

  return currencyFormatters.get(currency)!.format(value);
}

export function formatNumber(value: number | null | undefined, digits = 2) {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "N/A";
  }

  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits === 0 ? 0 : Math.min(2, digits),
  }).format(value);
}

export function formatCompactNumber(value: number | null | undefined) {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "N/A";
  }

  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: value >= 1_000_000_000 ? 1 : 2,
  }).format(value);
}

export function formatPercent(value: number | null | undefined, digits = 2) {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "N/A";
  }

  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(digits)}%`;
}

export function formatRangeLabel(range: MarketRange) {
  return range === "MAX" ? "Max" : range;
}

export function formatRelativeTime(timestamp: string) {
  const diff = Date.now() - new Date(timestamp).getTime();
  const minutes = Math.round(diff / 60_000);

  if (minutes < 1) {
    return "Just now";
  }

  if (minutes < 60) {
    return `${minutes}m ago`;
  }

  const hours = Math.round(minutes / 60);
  if (hours < 24) {
    return `${hours}h ago`;
  }

  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

export function sentimentClasses(tone: SentimentTone) {
  switch (tone) {
    case "bullish":
      return "border-emerald-500/30 bg-emerald-500/12 text-emerald-300";
    case "bearish":
      return "border-rose-500/30 bg-rose-500/12 text-rose-300";
    default:
      return "border-blue-400/20 bg-blue-500/8 text-zinc-200";
  }
}

export function changeTone(value: number): SentimentTone {
  if (value > 0.15) {
    return "bullish";
  }

  if (value < -0.15) {
    return "bearish";
  }

  return "neutral";
}

export function formatTimestamp(timestamp: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(timestamp));
}
