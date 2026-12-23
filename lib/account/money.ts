import { PLANS, priceOf } from "@/data/plans";
import { notify, record, settleInvoice } from "@/lib/demo/actions";
import type { Demo } from "@/lib/demo/demo";
import { stopPlan, subscribe } from "@/lib/demo/plan";
import { lastDays, moneyOut } from "@/lib/demo/reports";
import { PATHS } from "@/lib/routes";
import { dollars, find, flag, oneOf, refuseIf } from "./check";

export const SHOPS = {
  shop: { category: "shopping", online: true },
  subscription: { category: "software", online: true },
  restaurant: { category: "food", online: false },
  fuel: { category: "transport", online: false },
} as const;
export type Shop = keyof typeof SHOPS;
export const WAYS = ["bank", "card", "mobile"] as const;

/** Why a card cannot pay, as the name of a text in messages/, or null when it can. */
export function refusalOf(demo: Demo, id: string, shop: Shop, amount: number) {
  const card = find(demo.cards, id);
  const payments = demo.transactions.filter(({ cardId }) => cardId === id);
  if (card.frozen) return "frozen";
  if (SHOPS[shop].online && !card.online) return "offline";
  if (moneyOut(lastDays(payments, 30)) + amount > card.limit) return "overLimit";
  return amount > demo.balance ? "lowBalance" : null;
}

export const money = {
  withdraw(demo: Demo, input: { amount: number; method: (typeof WAYS)[number] }): Demo {
    const amount = dollars(input.amount);
    const method = oneOf(input.method, WAYS);
    refuseIf(amount > demo.balance, "lowBalance");
    const sent = record(demo, {
      label: { key: "withdrawal" },
      category: "transfer",
      kind: "withdrawal",
      amount: -amount,
      method,
    });
    return notify(sent, { kind: "payments", note: "withdrawn", values: { amount }, href: PATHS.activities });
  },

  /** A refused payment is not an error: it adds a notification and nothing is paid. */
  payByCard(demo: Demo, input: { id: string; shop: Shop; amount: number }): Demo {
    const amount = dollars(input.amount);
    const shop = oneOf(input.shop, Object.keys(SHOPS) as Shop[]);
    const { id } = find(demo.cards, input.id);
    const refusal = refusalOf(demo, id, shop, amount);
    const href = PATHS.card;
    if (refusal) {
      const values = { shop: { key: shop }, reason: { key: refusal } } as const;
      return notify(demo, { kind: "security", note: "refused", values, href });
    }
    const paid = record(demo, {
      label: { key: shop },
      category: SHOPS[shop].category,
      kind: "card",
      amount: -amount,
      method: id,
      cardId: id,
    });
    const values = { amount, shop: { key: shop } } as const;
    return notify(paid, { kind: "payments", note: "cardPayment", values, href });
  },

  settleInvoice(demo: Demo, input: { id: string }): Demo {
    const invoice = find(demo.invoices, input.id);
    refuseIf(invoice.paid, "alreadyPaid", 409);
    refuseIf(invoice.way === "received" && invoice.amount > demo.balance, "lowBalance");
    return settleInvoice(demo, invoice);
  },

  /** Paid with the balance. The free plan stops the one that is paid, at its end. */
  changePlan(demo: Demo, input: { id: string; yearly: boolean }): Demo {
    const plan = find(PLANS, input.id);
    const yearly = flag(input.yearly);
    if (plan.price === 0) return stopPlan(demo);
    refuseIf(priceOf(plan, yearly) > demo.balance, "lowBalance");
    return subscribe(demo, plan, yearly, "balance");
  },
};
