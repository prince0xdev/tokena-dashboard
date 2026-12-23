import { daysAgo } from "@/lib/demo/days";
import type { Say } from "@/lib/demo/say";
import type { Category, Method, Transaction, TransactionKind } from "@/lib/demo/types";

/** Payments that come back every 30 days: days ago, label, category, kind, amount, method, card. */
const MONTHLY: [number, Say, Category, TransactionKind, number, Method, string?][] = [
  [0.2, { key: "lunch" }, "food", "card", -1_860, "main", "main"],
  [1.3, { key: "clientPayment", values: { client: "Atlas Studio" } }, "income", "deposit", 820_000, "bank"],
  [3.1, { key: "officeRent" }, "rent", "bill", -96_000, "bank"],
  [5.4, { key: "teamSalaries" }, "salaries", "bill", -248_000, "bank"],
  [8.2, { key: "clientPayment", values: { client: "Nova Retail" } }, "income", "deposit", 640_000, "bank"],
  [10.6, { key: "servers" }, "software", "card", -18_400, "main", "main"],
  [12.5, { key: "flight" }, "travel", "card", -6_240, "travel", "travel"],
  [14.3, { key: "furniture" }, "shopping", "card", -22_900, "main", "main"],
  [16.7, { key: "staking" }, "income", "deposit", 210_000, "crypto"],
  [18.4, { key: "boughtBitcoin" }, "crypto", "trade", -36_204, "balance"],
  [20.8, { key: "taxi" }, "transport", "card", -420, "travel", "travel"],
  [22.2, { key: "clientPayment", values: { client: "Kora Foods" } }, "income", "deposit", 310_000, "mobile"],
  [25.5, { key: "advertising" }, "marketing", "bill", -41_200, "bank"],
  [27.9, { key: "insurance" }, "insurance", "bill", -35_500, "bank"],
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
