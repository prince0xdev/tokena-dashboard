import { PLANS, priceOf, type Plan } from "@/data/plans";
import { PATHS } from "@/lib/routes";
import { addInvoice, notify, record } from "./actions";
import type { Demo, PlanWay } from "./demo";
import type { Say } from "./say";

/** One month or one year later. The 31st of January goes to the last day of February. */
function later(from: number, yearly: boolean) {
  const date = new Date(from);
  const day = date.getUTCDate();
  date.setUTCMonth(date.getUTCMonth() + (yearly ? 12 : 1));
  if (date.getUTCDate() !== day) date.setUTCDate(0);
  return date.toISOString();
}
const isOver = ({ until }: Demo["plan"]) => until !== null && Date.parse(until) <= Date.now();
const note = (demo: Demo, name: "planChanged" | "planExtended" | "planStopped" | "planEnded"): Demo =>
  notify(demo, {
    kind: "payments",
    note: name,
    values: { plan: { key: demo.plan.id } },
    href: PATHS.billing,
  });

/** Pays for one period and files the invoice. The same plan is made longer, another one starts today. */
export function subscribe(demo: Demo, plan: Plan, yearly: boolean, way: PlanWay): Demo {
  const { plan: old } = demo;
  const isSame = old.id === plan.id && old.yearly === yearly && old.until !== null && !isOver(old);
  const amount = priceOf(plan, yearly);
  const subject: Say = { key: yearly ? "planYear" : "planMonth", values: { plan: { key: plan.id } } };
  const until = later(isSame ? Date.parse(old.until!) : Date.now(), yearly);
  const changed: Demo = {
    ...demo,
    plan: { id: plan.id, yearly, until, way, renews: way === "balance" },
  };
  const paid = record(changed, {
    label: subject,
    category: "software",
    kind: "bill",
    amount: -amount,
    method: way,
  });
  const filed = addInvoice(paid, {
    client: "Tokena",
    way: "received",
    subject,
    amount,
    due: new Date().toISOString(),
    paid: true,
  });
  return note(filed, isSame ? "planExtended" : "planChanged");
}

/** A payment at FedaPay arrives on the balance, then pays the plan. The same payment never counts twice. */
export function subscribeWithFedapay(
  demo: Demo,
  payment: string,
  amount: number,
  { id, yearly }: { id: string; yearly: boolean },
): Demo {
  const known = `fedapay-${payment}`;
  const plan = PLANS.find((other) => other.id === id);
  if (!plan || demo.transactions.some((other) => other.id === known)) return demo;
  const arrived = record(demo, {
    id: known,
    label: { key: "deposit" },
    category: "transfer",
    kind: "deposit",
    amount,
    method: "fedapay",
  });
  return subscribe(arrived, plan, yearly, "fedapay");
}

/** Nothing more is paid. The plan stays until the end of the time that is paid. */
export const stopPlan = (demo: Demo): Demo =>
  demo.plan.renews || demo.plan.way === "fedapay"
    ? note({ ...demo, plan: { ...demo.plan, renews: false, way: "balance" } }, "planStopped")
    : demo;

/** Done when an account is opened: a plan that is over is paid again, or gives way to the free one. */
export function renewPlan(demo: Demo): Demo {
  const { id, yearly, way, renews } = demo.plan;
  if (!isOver(demo.plan)) return demo;
  const plan = PLANS.find((other) => other.id === id)!;
  if (renews && way === "balance" && priceOf(plan, yearly) <= demo.balance)
    return subscribe(demo, plan, yearly, way);
  const ended = note(demo, "planEnded");
  return { ...ended, plan: { id: "free", yearly: false, until: null, way: "balance", renews: false } };
}
