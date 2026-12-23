import { priceOf, type Plan } from "@/data/plans";
import { PATHS } from "@/lib/routes";
import { addInvoice, notify, record } from "./actions";
import type { Demo } from "./demo";
import type { Say } from "./say";

/** Changes the plan, pays for it and files the invoice. */
export function changePlan(demo: Demo, plan: Plan, yearly: boolean): Demo {
  const amount = priceOf(plan, yearly);
  const name: Say = { key: plan.id };
  const card = demo.cards.find(({ id }) => id === demo.plan.cardId) ?? demo.cards[0];
  let next: Demo = { ...demo, plan: { ...demo.plan, id: plan.id, yearly } };
  if (amount > 0) {
    const subject: Say = { key: yearly ? "planYear" : "planMonth", values: { plan: name } };
    next = record(next, {
      label: subject,
      category: "software",
      kind: "card",
      amount: -amount,
      method: card.id,
      cardId: card.id,
    });
    next = addInvoice(next, {
      client: "Tokena",
      way: "received",
      subject,
      amount,
      due: new Date().toISOString(),
      paid: true,
    });
  }
  return notify(next, { kind: "payments", note: "planChanged", values: { plan: name }, href: PATHS.billing });
}
