import { z } from "zod";

export const rangeSchema = z.enum(["1D", "5D", "1M", "6M", "1Y", "MAX"]);
export const moverDirectionSchema = z.enum(["gainers", "losers"]);
export const symbolSchema = z
  .string()
  .trim()
  .min(1)
  .max(12)
  .regex(/^[A-Za-z.^=\-]+$/);
export const searchQuerySchema = z.string().trim().min(1).max(120);

export const aiInsightSchema = z.object({
  summary: z.string().min(1),
  facts: z.array(z.string().min(1)).min(1).max(4),
  interpretation: z.array(z.string().min(1)).min(1).max(4),
  drivers: z
    .array(
      z.object({
        title: z.string().min(1),
        detail: z.string().min(1),
        tone: z.enum(["bullish", "bearish", "neutral"]),
      }),
    )
    .min(1)
    .max(4),
  confidence: z.enum(["high", "medium", "low"]),
  citations: z
    .array(
      z.object({
        label: z.string().min(1),
        source: z.string().min(1),
        url: z.string().url().optional(),
        timestamp: z.string().optional(),
        note: z.string().optional(),
      }),
    )
    .default([]),
  missingDataNotes: z.array(z.string()).default([]),
});
