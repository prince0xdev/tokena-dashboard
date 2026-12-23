import { daysAgo } from "@/lib/demo/dates";
import type { Transaction, TransactionKind } from "@/lib/demo/types";

/** Payments that come back every 30 days: days ago, label, category, kind, amount, method, card. */
const MONTHLY: [number, string, string, TransactionKind, number, string, string?][] = [
  [0.2, "Team lunch", "Food", "card", -1_860, "Main card", "main"],
  [1.3, "Client payment, Atlas Studio", "Income", "deposit", 820_000, "Bank transfer"],
  [3.1, "Office rent", "Rent", "bill", -96_000, "Bank transfer"],
  [5.4, "Team salaries", "Salaries", "bill", -248_000, "Bank transfer"],
  [8.2, "Client payment, Nova Retail", "Income", "deposit", 640_000, "Bank transfer"],
  [10.6, "Cloud servers", "Software", "card", -18_400, "Main card", "main"],
  [12.5, "Flight to Paris", "Travel", "card", -6_240, "Travel card", "travel"],
  [14.3, "Office furniture", "Shopping", "card", -22_900, "Main card", "main"],
  [16.7, "Staking rewards", "Income", "deposit", 210_000, "Crypto wallet"],
  [18.4, "Bought Bitcoin", "Crypto", "trade", -36_204, "Tokena balance"],
  [20.8, "Taxi", "Transport", "card", -420, "Travel card", "travel"],
  [22.2, "Client payment, Kora Foods", "Income", "deposit", 310_000, "Mobile money"],
  [25.5, "Advertising", "Marketing", "bill", -41_200, "Bank transfer"],
  [27.9, "Insurance", "Insurance", "bill", -35_500, "Bank transfer"],
];
/** How each of the last six months compares with the current one. */
const MONTHS = [1, 0.93, 1.08, 0.86, 0.97, 0.79];

export const TRANSACTIONS: Transaction[] = MONTHS.flatMap((size, month) =>
  MONTHLY.map(([days, label, category, kind, amount, method, cardId], i) => {
    // Spending moves a little on its own, so that the months do not look the same.
    const change = amount < 0 && month > 0 ? size + ((i * 7 + month * 5) % 9) / 20 - 0.2 : size;
    return {
      id: `t${month}-${i}`,
      date: daysAgo(month * 30 + days),
      label,
      category,
      kind,
      amount: Math.round(amount * change),
      method,
      cardId,
    };
  }),
);
