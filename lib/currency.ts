"use client";

import { useCallback } from "react";
import { money } from "@/lib/format";
import { useStored } from "@/lib/storage";
import type { Currency, Rates } from "@/lib/types";

const DEFAULT: Currency = "USD";

export function useCurrency() {
  const [currency, set] = useStored<Currency>("tokena:currency", DEFAULT);
  return [currency, useCallback((next: Currency) => set(() => next), [set])] as const;
}

/** Returns a function that writes an amount in dollars in the visitor's currency. */
export function useMoney(rates: Rates) {
  const [currency] = useCurrency();
  return useCallback((dollars: number, short = false) => money(dollars, currency, rates, short), [currency, rates]);
}
