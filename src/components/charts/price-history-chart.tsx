"use client";

import { useQuery } from "@tanstack/react-query";
import React from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { Button } from "@/components/ui/button";
import { apiClient } from "@/lib/api/client";
import { CHART_RANGES } from "@/lib/constants";
import { formatCurrency, formatRangeLabel } from "@/lib/format";
import { useIsClient } from "@/lib/hooks/use-is-client";
import type { CompanyHistoryPoint, MarketRange } from "@/lib/types";

export function PriceHistoryChart({
  symbol,
  initialData,
  initialRange,
}: {
  symbol: string;
  initialData: CompanyHistoryPoint[];
  initialRange: MarketRange;
}) {
  const [range, setRange] = React.useState<MarketRange>(initialRange);
  const mounted = useIsClient();
  const { data } = useQuery({
    queryKey: ["company-history", symbol, range],
    queryFn: () => apiClient.getCompanyHistory(symbol, range),
    initialData: range === initialRange ? initialData : undefined,
  });

  const chartData = data ?? initialData;
  const positive = chartData.at(-1)?.close && chartData[0]?.close ? chartData.at(-1)!.close >= chartData[0]!.close : true;

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {CHART_RANGES.map((item) => (
          <Button
            key={item.label}
            type="button"
            variant={range === item.label ? "secondary" : "ghost"}
            size="sm"
            className="rounded-full"
            onClick={() => setRange(item.label)}
          >
            {formatRangeLabel(item.label)}
          </Button>
        ))}
      </div>
      <div className="h-[320px] w-full">
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="history-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={positive ? "#22c55e" : "#f43f5e"} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={positive ? "#22c55e" : "#f43f5e"} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis hide dataKey="timestamp" />
              <YAxis
                tick={{ fill: "#a1a1aa", fontSize: 12 }}
                tickFormatter={(value) => formatCurrency(Number(value))}
                domain={["dataMin - 5", "dataMax + 5"]}
                width={78}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 16,
                  border: "1px solid rgba(255,255,255,0.12)",
                  background: "rgba(8,8,10,0.96)",
                  color: "#fff",
                }}
                formatter={(value) => formatCurrency(Number(value))}
              />
              <Area
                type="monotone"
                dataKey="close"
                stroke={positive ? "#4ade80" : "#fb7185"}
                fill="url(#history-fill)"
                strokeWidth={2.2}
                isAnimationActive
                animationDuration={680}
                animationEasing="ease-out"
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full w-full rounded-[24px] border border-white/8 bg-white/4" />
        )}
      </div>
    </div>
  );
}
