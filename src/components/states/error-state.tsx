"use client";

import { AlertTriangle } from "lucide-react";

import { SurfaceCard } from "@/components/cards/surface-card";
import { Button } from "@/components/ui/button";

export function ErrorState({
  title,
  description,
  onRetry,
}: {
  title: string;
  description: string;
  onRetry?: () => void;
}) {
  return (
    <SurfaceCard className="flex min-h-[220px] flex-col items-center justify-center text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/10">
        <AlertTriangle className="h-6 w-6 text-rose-300" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-zinc-400">{description}</p>
      {onRetry ? (
        <Button type="button" onClick={onRetry} className="mt-5 rounded-full">
          Try again
        </Button>
      ) : null}
    </SurfaceCard>
  );
}
