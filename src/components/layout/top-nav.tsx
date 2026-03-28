"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Search } from "lucide-react";

import { APP_NAME, NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { GlobalMarketStatus } from "@/components/layout/global-market-status";
import { Button } from "@/components/ui/button";

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/82 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="mr-2 flex items-center gap-3 text-white">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/12 bg-[linear-gradient(140deg,rgba(255,255,255,0.07),rgba(24,44,74,0.5))] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
            <BarChart3 className="h-5 w-5 text-zinc-100" />
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-zinc-400 uppercase">Market Intelligence</p>
            <p className="text-lg font-semibold text-white">{APP_NAME}</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href.split("?")[0]);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full border border-transparent px-4 py-2 text-sm font-medium text-zinc-400 transition hover:border-white/10 hover:bg-white/6 hover:text-white",
                  isActive && "border-white/12 bg-white/10 text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <GlobalMarketStatus />
          <Button
            asChild
            variant="ghost"
            className="hidden rounded-full border border-white/10 bg-white/5 px-3 text-zinc-200 hover:bg-white/10 md:inline-flex"
          >
            <Link href="/search">
              <Search className="mr-2 h-4 w-4" />
              Search
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
