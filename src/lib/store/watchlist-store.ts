"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { DEFAULT_WATCHLIST } from "@/lib/constants";

interface WatchlistState {
  symbols: string[];
  addSymbol: (symbol: string) => void;
  removeSymbol: (symbol: string) => void;
  hasSymbol: (symbol: string) => boolean;
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set, get) => ({
      symbols: DEFAULT_WATCHLIST,
      addSymbol: (symbol) =>
        set((state) => ({
          symbols: state.symbols.includes(symbol.toUpperCase())
            ? state.symbols
            : [...state.symbols, symbol.toUpperCase()],
        })),
      removeSymbol: (symbol) =>
        set((state) => ({
          symbols: state.symbols.filter((item) => item !== symbol.toUpperCase()),
        })),
      hasSymbol: (symbol) => get().symbols.includes(symbol.toUpperCase()),
    }),
    {
      name: "marketpulse-watchlist",
    },
  ),
);
