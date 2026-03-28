import type {
  AiInsight,
  CompanyProfile,
  CompanyQuote,
  Headline,
  MarketIndex,
  SearchAssetMatch,
  SectorPerformance,
} from "@/lib/types";

export function buildMarketPrompt(input: {
  indices: MarketIndex[];
  sectors: SectorPerformance[];
  headlines: Headline[];
}) {
  return {
    system:
      "You are a disciplined market analyst. Respond with concise, grounded JSON only. Separate facts from interpretation, avoid hype, and do not invent missing information.",
    user: JSON.stringify({
      task: "Summarize the current U.S. market setup for a premium market intelligence dashboard.",
      outputShape: {
        summary: "string",
        facts: ["string"],
        interpretation: ["string"],
        drivers: [{ title: "string", detail: "string", tone: "bullish|bearish|neutral" }],
        confidence: "high|medium|low",
        citations: [{ label: "string", source: "string", url: "string?", timestamp: "string?" }],
        missingDataNotes: ["string"],
      },
      context: input,
    }),
  };
}

export function buildCompanyPrompt(input: {
  quote: CompanyQuote;
  profile: CompanyProfile;
  headlines: Headline[];
  peers: SearchAssetMatch[] | string[];
  mode: "company" | "marketing";
}) {
  return {
    system:
      "You are a disciplined equity analyst. Output JSON only, stay factual, avoid certainty language, and clearly distinguish observable facts from interpretation.",
    user: JSON.stringify({
      task:
        input.mode === "company"
          ? "Explain what is happening with this stock and why it matters."
          : "Explain the company's current public narrative, product perception, competitive positioning, and messaging implications.",
      outputShape: {
        summary: "string",
        facts: ["string"],
        interpretation: ["string"],
        drivers: [{ title: "string", detail: "string", tone: "bullish|bearish|neutral" }],
        confidence: "high|medium|low",
        citations: [{ label: "string", source: "string", url: "string?", timestamp: "string?" }],
        missingDataNotes: ["string"],
      },
      context: input,
    }),
  };
}

export function buildSearchPrompt(input: {
  query: string;
  matches: SearchAssetMatch[];
  headlines: Headline[];
  marketSummary: AiInsight;
}) {
  return {
    system:
      "You are a market research assistant. Answer in concise analyst-style JSON only, cite inputs, and never fabricate unsupported conclusions.",
    user: JSON.stringify({
      task: "Answer the user's market question in a structured, concise way.",
      outputShape: {
        title: "string",
        summary: "string",
        bullets: ["string"],
        relatedSymbols: ["string"],
      },
      context: input,
    }),
  };
}
