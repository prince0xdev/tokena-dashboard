"use client";

import { createContext, useCallback, useContext } from "react";
import { money } from "@/lib/format";
import { useLang } from "@/lib/i18n/use-lang";
import { useCurrency } from "@/lib/stores/preferences";
import type { Rates } from "@/lib/types";

const RatesContext = createContext<Rates>({ USD: 1, EUR: 1, XOF: 1, NGN: 1 });

/** Gives today's exchange rates to every page. */
export const RatesProvider = (props: { value: Rates; children: React.ReactNode }) => (
  <RatesContext {...props} />
);

export const useRates = () => useContext(RatesContext);

/** Returns a function that writes an amount in dollars in the visitor's currency. */
export function useMoney() {
  const currency = useCurrency();
  const rates = useRates();
  const lang = useLang();
  return useCallback(
    (dollars: number, short = false) => money(dollars, currency, rates, lang, short),
    [currency, rates, lang],
  );
}
