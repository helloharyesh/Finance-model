"use client";

import { Area, AreaChart, ResponsiveContainer } from "recharts";

import { useIsClient } from "@/lib/hooks/use-is-client";
import type { SparkPoint } from "@/lib/types";

export function SparklineChart({
  data,
  positive,
}: {
  data: SparkPoint[];
  positive: boolean;
}) {
  const mounted = useIsClient();

  if (!mounted) {
    return <div className="h-14 w-full rounded-2xl bg-white/4" />;
  }

  return (
    <div className="h-14 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id={positive ? "spark-positive" : "spark-negative"} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={positive ? "#4ade80" : "#fb7185"} stopOpacity={0.34} />
              <stop offset="100%" stopColor={positive ? "#4ade80" : "#fb7185"} stopOpacity={0.03} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="value"
            stroke={positive ? "#4ade80" : "#fb7185"}
            fill={`url(#${positive ? "spark-positive" : "spark-negative"})`}
            strokeWidth={1.9}
            dot={false}
            isAnimationActive
            animationDuration={560}
            animationEasing="ease-out"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
