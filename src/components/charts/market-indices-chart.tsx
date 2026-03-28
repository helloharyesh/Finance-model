"use client";

import { useMemo } from "react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { SurfaceCard } from "@/components/cards/surface-card";
import { useIsClient } from "@/lib/hooks/use-is-client";
import type { MarketIndex } from "@/lib/types";

const SERIES_COLORS = ["#f5f5f5", "#6b87b3", "#22c55e", "#ef4444", "#a1a1aa"];

export function MarketIndicesChart({ indices }: { indices: MarketIndex[] }) {
  const mounted = useIsClient();

  const { data, series } = useMemo(() => {
    const prepared = indices.map((index, indexPos) => {
      const base = index.spark[0]?.value || index.price || 1;
      const values = index.spark.map((point) => ((point.value - base) / base) * 100);

      return {
        key: `index_${indexPos}`,
        label: index.name,
        values,
        color: SERIES_COLORS[indexPos] ?? SERIES_COLORS[SERIES_COLORS.length - 1],
      };
    });

    const points = Math.max(...prepared.map((item) => item.values.length), 0);
    const rows = Array.from({ length: points }, (_, pointIndex) => {
      const row: Record<string, number | null> & { point: number } = { point: pointIndex };
      prepared.forEach((item) => {
        row[item.key] = item.values[pointIndex] ?? null;
      });
      return row;
    });

    return {
      data: rows,
      series: prepared,
    };
  }, [indices]);

  return (
    <SurfaceCard>
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">Live Index Trend</h3>
          <p className="text-sm text-zinc-400">Relative intraday movement from session open.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {series.map((item) => (
            <div key={item.key} className="inline-flex items-center gap-2 text-xs text-zinc-400">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              {item.label}
            </div>
          ))}
        </div>
      </div>
      <div className="h-[280px] w-full">
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis hide dataKey="point" />
              <YAxis
                width={60}
                tick={{ fill: "#9ca3af", fontSize: 12 }}
                tickFormatter={(value) => `${value > 0 ? "+" : ""}${Number(value).toFixed(1)}%`}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 14,
                  border: "1px solid rgba(255,255,255,0.14)",
                  background: "rgba(8,8,9,0.97)",
                }}
                formatter={(value) => {
                  const numeric = Number(value ?? 0);
                  return `${numeric > 0 ? "+" : ""}${numeric.toFixed(2)}%`;
                }}
              />
              {series.map((item, index) => (
                <Line
                  key={item.key}
                  type="monotone"
                  dataKey={item.key}
                  stroke={item.color}
                  strokeWidth={index === 0 ? 2.3 : 1.8}
                  dot={false}
                  connectNulls
                  isAnimationActive
                  animationDuration={680}
                  animationEasing="ease-out"
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full w-full rounded-[18px] border border-white/10 bg-white/3" />
        )}
      </div>
    </SurfaceCard>
  );
}
