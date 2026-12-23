import { priceOf, type Plan } from "@/data/plans";
import { addInvoice, notify, record } from "./actions";
import type { Demo } from "./types";

/** Changes the plan, pays for it and files the invoice. */
export function changePlan(demo: Demo, plan: Plan, yearly: boolean): Demo {
  const amount = priceOf(plan, yearly);
  const card = demo.cards.find(({ id }) => id === demo.plan.cardId) ?? demo.cards[0];
  let next: Demo = { ...demo, plan: { ...demo.plan, id: plan.id, yearly } };
  if (amount > 0) {
    const subject = `Tokena ${plan.name}, ${yearly ? "one year" : "one month"}`;
    next = record(next, {
      label: subject,
      category: "Software",
      kind: "card",
      amount: -amount,
      method: card.name,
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
  return notify(next, {
    kind: "payments",
    title: "Plan changed",
    text: `You are now on the ${plan.name} plan.`,
    href: "/Billing",
  });
}
