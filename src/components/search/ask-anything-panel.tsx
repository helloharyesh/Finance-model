"use client";

import { ArrowRight, Search } from "lucide-react";
import { useDeferredValue, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { SurfaceCard } from "@/components/cards/surface-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function AskAnythingPanel({
  placeholder = "Ask anything about markets, companies, or sectors",
  compact = false,
}: {
  placeholder?: string;
  compact?: boolean;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [isPending, startTransition] = useTransition();

  function submit() {
    if (!deferredQuery.trim()) {
      return;
    }

    startTransition(() => {
      router.push(`/search?q=${encodeURIComponent(deferredQuery.trim())}`);
    });
  }

  return (
    <SurfaceCard className={compact ? "p-4" : "p-5"}>
      <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-zinc-400 uppercase">
        <Search className="h-3.5 w-3.5" />
        Ask Anything
      </div>
      <div className="flex flex-col gap-3 md:flex-row">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              submit();
            }
          }}
          placeholder={placeholder}
          aria-label="Search the market intelligence platform"
          className="h-12 rounded-2xl border-white/12 bg-white/4 text-white placeholder:text-zinc-500"
        />
        <Button
          type="button"
          onClick={submit}
          disabled={isPending}
          className="h-12 rounded-2xl border border-blue-400/20 bg-[linear-gradient(180deg,#1c2f4d,#15253d)] px-5 text-zinc-100 hover:bg-[linear-gradient(180deg,#213658,#162b46)]"
        >
          Explore
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </SurfaceCard>
  );
}
