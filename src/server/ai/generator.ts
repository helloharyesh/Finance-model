import "server-only";

import { createHash } from "node:crypto";

import OpenAI from "openai";

import { aiInsightSchema } from "@/lib/validations/schemas";
import type {
  AiInsight,
  CompanyProfile,
  CompanyQuote,
  Headline,
  MarketIndex,
  SearchAnswer,
  SearchAssetMatch,
  SectorPerformance,
  SentimentTone,
} from "@/lib/types";
import { changeTone } from "@/lib/format";
import { createCachedFn } from "@/server/cache";
import { buildCompanyPrompt, buildMarketPrompt, buildSearchPrompt } from "@/server/ai/prompts";

let openAiClient: OpenAI | null = null;

function getOpenAiClient() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return null;
  }

  if (!openAiClient) {
    openAiClient = new OpenAI({
      apiKey,
      baseURL: process.env.OPENAI_BASE_URL || undefined,
    });
  }

  return openAiClient;
}

function buildCitations(headlines: Headline[]) {
  return headlines.slice(0, 3).map((headline) => ({
    label: headline.title,
    source: headline.source,
    url: headline.url,
    timestamp: headline.publishedAt,
  }));
}

function summarizeTone(value: number): SentimentTone {
  return changeTone(value);
}

function fallbackMarketInsight(input: {
  indices: MarketIndex[];
  sectors: SectorPerformance[];
  headlines: Headline[];
}): AiInsight {
  const leader = [...input.indices].sort((a, b) => b.changePercent - a.changePercent)[0];
  const laggard = [...input.indices].sort((a, b) => a.changePercent - b.changePercent)[0];
  const strongestSector = [...input.sectors].sort((a, b) => b.changePercent - a.changePercent)[0];
  const weakestSector = [...input.sectors].sort((a, b) => a.changePercent - b.changePercent)[0];

  return {
    summary: `${leader.name} is setting the stronger tone while ${laggard.name} lags, suggesting a market that still favors selective leadership over broad-based participation. Sector leadership is led by ${strongestSector.name}, while ${weakestSector.name} is acting as the main drag.`,
    facts: [
      `${leader.name} is ${leader.changePercent >= 0 ? "higher" : "lower"} by ${leader.changePercent.toFixed(2)}%.`,
      `${laggard.name} is ${laggard.changePercent >= 0 ? "higher" : "lower"} by ${laggard.changePercent.toFixed(2)}%.`,
      `${strongestSector.name} is the strongest major sector at ${strongestSector.changePercent.toFixed(2)}%.`,
    ],
    interpretation: [
      "Leadership appears concentrated rather than indiscriminate, which usually signals a market still looking for confirmation from breadth.",
      "Macro headlines and sector rotation are doing as much work as company-specific earnings narratives in shaping the tape.",
    ],
    drivers: [
      {
        title: `${strongestSector.name} leadership`,
        detail: `${strongestSector.description}`,
        tone: summarizeTone(strongestSector.changePercent),
      },
      {
        title: `${weakestSector.name} lag`,
        detail: `${weakestSector.description}`,
        tone: summarizeTone(weakestSector.changePercent),
      },
      {
        title: "Headline backdrop",
        detail: input.headlines[0]?.summary ?? "Market headlines are reinforcing a selective, macro-aware tone.",
        tone: "neutral",
      },
    ],
    confidence: "medium",
    citations: buildCitations(input.headlines),
    missingDataNotes: [],
  };
}

function fallbackCompanyInsight(input: {
  quote: CompanyQuote;
  profile: CompanyProfile;
  headlines: Headline[];
  mode: "company" | "marketing";
}): AiInsight {
  const directionWord = input.quote.changePercent >= 0 ? "firmer" : "weaker";
  const narrative =
    input.mode === "company"
      ? `${input.profile.companyName} is ${directionWord} today as investors weigh ${input.profile.sector?.toLowerCase() ?? "sector"} execution against valuation expectations.`
      : `${input.profile.companyName}'s public narrative is being shaped by execution credibility, category leadership, and whether current messaging supports a premium multiple.`;

  return {
    summary: `${narrative} Recent coverage suggests attention remains on ${input.profile.industry?.toLowerCase() ?? "industry"} demand visibility, margin durability, and management's ability to keep the core story intact.`,
    facts: [
      `${input.profile.companyName} is trading at ${input.quote.price.toFixed(2)} ${input.quote.currency}.`,
      `The stock is ${input.quote.changePercent >= 0 ? "up" : "down"} ${Math.abs(input.quote.changePercent).toFixed(2)}% on the session.`,
      input.headlines[0]?.title ?? "Recent headline coverage is mixed but still focused on the core company narrative.",
    ],
    interpretation: [
      input.mode === "company"
        ? "The stock move appears tied more to narrative quality and expectation calibration than to a single isolated data point."
        : "Marketing perception currently hinges on whether the company is seen as category-defining, execution-reliable, and strategically differentiated.",
      "In the near term, sentiment is likely to remain sensitive to management commentary, demand reads, and changes in peer positioning.",
    ],
    drivers: [
      {
        title: "Price action",
        detail: `The market is reacting to a ${Math.abs(input.quote.changePercent).toFixed(2)}% move, which keeps the name on the short-term radar.`,
        tone: summarizeTone(input.quote.changePercent),
      },
      {
        title: "Headline flow",
        detail: input.headlines[0]?.summary ?? "News flow is reinforcing attention on execution and positioning.",
        tone: "neutral",
      },
      {
        title: "Sector framing",
        detail: `${input.profile.sector ?? "The sector"} remains the lens through which investors are judging durability and upside.`,
        tone: "neutral",
      },
    ],
    confidence: "medium",
    citations: buildCitations(input.headlines),
    missingDataNotes: [],
  };
}

async function completeJson(prompt: { system: string; user: string }) {
  const client = getOpenAiClient();
  const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";

  if (!client) {
    return null;
  }

  const completion = await client.chat.completions.create({
    model,
    temperature: 0.2,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: prompt.system },
      { role: "user", content: prompt.user },
    ],
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    return null;
  }

  return JSON.parse(content) as unknown;
}

const cachedMarketInsight = createCachedFn(["ai-market-summary"], 600, async (_hash: string, payload: string) => {
  const context = JSON.parse(payload) as { indices: MarketIndex[]; sectors: SectorPerformance[]; headlines: Headline[] };
  const parsed = await completeJson(buildMarketPrompt(context));
  const result = aiInsightSchema.safeParse(parsed);

  return result.success ? result.data : fallbackMarketInsight(context);
});

const cachedCompanyInsight = createCachedFn(
  ["ai-company-summary"],
  600,
  async (_hash: string, payload: string) => {
    const context = JSON.parse(payload) as {
      quote: CompanyQuote;
      profile: CompanyProfile;
      headlines: Headline[];
      peers: SearchAssetMatch[] | string[];
      mode: "company" | "marketing";
    };
    const parsed = await completeJson(buildCompanyPrompt(context));
    const result = aiInsightSchema.safeParse(parsed);

    return result.success ? result.data : fallbackCompanyInsight(context);
  },
);

const cachedSearchAnswer = createCachedFn(["ai-search-answer"], 600, async (_hash: string, payload: string) => {
  const context = JSON.parse(payload) as {
    query: string;
    matches: SearchAssetMatch[];
    headlines: Headline[];
    marketSummary: AiInsight;
  };

  const parsed = await completeJson(buildSearchPrompt(context));
  const safe =
    typeof parsed === "object" &&
    parsed !== null &&
    "title" in parsed &&
    "summary" in parsed &&
    "bullets" in parsed &&
    "relatedSymbols" in parsed;

  return safe
    ? (parsed as { title: string; summary: string; bullets: string[]; relatedSymbols: string[] })
    : {
        title: `Answer: ${context.query}`,
        summary: context.marketSummary.summary,
        bullets: context.marketSummary.interpretation.slice(0, 3),
        relatedSymbols: context.matches.slice(0, 4).map((item) => item.symbol),
      };
});

function hashPayload(payload: string) {
  return createHash("sha1").update(payload).digest("hex");
}

export async function generateMarketSummary(input: {
  indices: MarketIndex[];
  sectors: SectorPerformance[];
  headlines: Headline[];
}) {
  const payload = JSON.stringify(input);
  return cachedMarketInsight(hashPayload(payload), payload);
}

export async function generateCompanyInsight(input: {
  quote: CompanyQuote;
  profile: CompanyProfile;
  headlines: Headline[];
  peers: SearchAssetMatch[] | string[];
  mode?: "company" | "marketing";
}) {
  const payload = JSON.stringify({
    ...input,
    mode: input.mode ?? "company",
  });
  return cachedCompanyInsight(hashPayload(payload), payload);
}

export async function generateSearchAnswer(input: {
  query: string;
  matches: SearchAssetMatch[];
  headlines: Headline[];
  marketSummary: AiInsight;
}): Promise<SearchAnswer> {
  const payload = JSON.stringify(input);
  const result = await cachedSearchAnswer(hashPayload(payload), payload);

  return {
    title: result.title,
    summary: result.summary,
    bullets: result.bullets,
    relatedSymbols: result.relatedSymbols,
    headlines: input.headlines,
    citations: buildCitations(input.headlines),
    insight: input.marketSummary,
  };
}

export function buildBullBearNarrative(quote: CompanyQuote, profile: CompanyProfile, headlines: Headline[]) {
  return {
    bullCase: [
      `${profile.companyName} retains strategic relevance within ${profile.sector ?? "its sector"}.`,
      "If execution holds and demand visibility improves, the current narrative can sustain investor attention.",
      headlines[0]?.title ?? "Recent coverage still supports a live upside debate.",
    ],
    bearCase: [
      "Valuation and expectations can compress quickly if guidance quality slips.",
      "The stock remains vulnerable to peer rotation and macro repricing.",
      headlines[1]?.summary ?? "Headline momentum alone may not be enough to keep buyers engaged.",
    ],
  };
}
