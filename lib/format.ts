import type { TFunction } from "i18next";
import { NUMBERS, type Lang } from "@/lib/i18n/lang";
import type { Currency, Rates } from "@/lib/types";
import type { Messages } from "@/messages";

export const CURRENCIES: Currency[] = ["USD", "EUR", "XOF", "NGN"];

/** "USD, US dollar", in the visitor's language. */
export const currencyNames = (t: TFunction) =>
  Object.fromEntries(CURRENCIES.map((id) => [id, `${id}, ${t(`common.currencies.${id}`)}`])) as Record<
    Currency,
    string
  >;

/** Shows an amount in dollars in the chosen currency. `short` gives $1.76T instead of every digit. */
export function money(dollars: number, currency: Currency, rates: Rates, lang: Lang, short = false) {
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
  return new Intl.NumberFormat(NUMBERS[lang], {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    ...digits,
  }).format(value);
}

export const amount = (value: number, lang: Lang, short = false) =>
  new Intl.NumberFormat(
    NUMBERS[lang],
    short ? { notation: "compact", maximumFractionDigits: 2 } : { maximumFractionDigits: 8 },
  ).format(value);

/** 12.5 gives "12.5%", or "12,5 %" in French. */
export const percent = (value: number, lang: Lang, digits = 0) =>
  new Intl.NumberFormat(NUMBERS[lang], {
    style: "percent",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value / 100);

/** A change that would be shown as 0.0% counts as flat. */
export const direction = (change: number) => (Math.abs(change) < 0.05 ? "flat" : change > 0 ? "up" : "down");
