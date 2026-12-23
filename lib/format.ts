import type { Currency, Rates } from "@/lib/types";

export const CURRENCIES: Record<Currency, string> = { USD: "US dollar", EUR: "Euro", XOF: "CFA franc", NGN: "Nigerian naira" };

/** Shows an amount in dollars in the chosen currency. `short` gives $1.76T instead of every digit. */
export function money(dollars: number, currency: Currency, rates: Rates, short = false) {
  const value = dollars * rates[currency];
  const size = Math.abs(value);
  // A coin can be worth 0.0000041 dollar: small prices keep 4 significant digits.
  const digits: Intl.NumberFormatOptions = short
    ? { notation: "compact", minimumFractionDigits: 0, maximumFractionDigits: 2, useGrouping: true }
    : size > 0 && size < 0.9995
      ? { maximumSignificantDigits: 4 }
      : size >= 10_000 || currency === "XOF"
        ? { maximumFractionDigits: 0 }
        : { minimumFractionDigits: 2, maximumFractionDigits: 2 };
  return new Intl.NumberFormat("en-US", { style: "currency", currency, currencyDisplay: "narrowSymbol", ...digits }).format(value);
}

export const percent = (value: number, digits = 1) => `${Math.abs(value).toFixed(digits)}%`;
export const amount = (value: number, short = false) => new Intl.NumberFormat("en-US", short ? { notation: "compact", maximumFractionDigits: 2 } : { maximumFractionDigits: 8 }).format(value);

/** A change that would be shown as 0.0% counts as flat. */
export const direction = (change: number) => (Math.abs(change) < 0.05 ? "flat" : change > 0 ? "up" : "down");
