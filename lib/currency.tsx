"use client";

import { createContext, useCallback, useContext } from "react";
import { money } from "@/lib/format";
import { useText } from "@/lib/i18n/text";
import { useStored } from "@/lib/storage";
import type { Currency, Rates } from "@/lib/types";

const DEFAULT: Currency = "USD";
const RatesContext = createContext<Rates>({ USD: 1, EUR: 1, XOF: 1, NGN: 1 });

/** Gives today's exchange rates to every page. */
export const RatesProvider = (props: { value: Rates; children: React.ReactNode }) => (
  <RatesContext {...props} />
);

export const useRates = () => useContext(RatesContext);

export function useCurrency() {
  const [currency, set] = useStored<Currency>("tokena:currency", DEFAULT);
  return [currency, useCallback((next: Currency) => set(() => next), [set])] as const;
}

/** Returns a function that writes an amount in dollars in the visitor's currency. */
export function useMoney() {
  const [currency] = useCurrency();
  const rates = useRates();
  const { lang } = useText();
  return useCallback(
    (dollars: number, short = false) => money(dollars, currency, rates, lang, short),
    [currency, rates, lang],
  );
}
