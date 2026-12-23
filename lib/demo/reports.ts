import type { Demo } from "./demo";
import type { Category, Transaction } from "./types";

const DAY = 86_400_000;
const sum = (list: Transaction[]) => list.reduce((total, { amount }) => total + amount, 0);
const since = (list: Transaction[], from: number) => list.filter(({ date }) => Date.parse(date) >= from);

export const moneyIn = (list: Transaction[]) => sum(list.filter(({ amount }) => amount > 0));
export const moneyOut = (list: Transaction[]) => 0 - sum(list.filter(({ amount }) => amount < 0));
export const lastDays = (list: Transaction[], days: number) => since(list, Date.now() - days * DAY);

/** How much the balance changed in 30 days, in percent. Null when there was nothing 30 days ago. */
export function monthChange({ balance, transactions }: Demo) {
  const gained = sum(lastDays(transactions, 30));
  const before = balance - gained;
  return before < 0.01 ? null : (gained / before) * 100;
}

/** Money in and out, in equal periods from the oldest to the newest. */
export function flow(list: Transaction[], days: number, periods: number) {
  const length = (days / periods) * DAY;
  const start = Date.now() - days * DAY;
  return Array.from({ length: periods }, (_, i) => {
    const from = start + i * length;
    const part = since(list, from).filter(
      ({ date }) => Date.parse(date) < from + length || i === periods - 1,
    );
    return { from, in: moneyIn(part), out: moneyOut(part) };
  });
}

/** Spending by category, largest first. */
export function categories(list: Transaction[]) {
  const totals = new Map<Category, number>();
  for (const { category, amount } of list)
    if (amount < 0) totals.set(category, (totals.get(category) ?? 0) - amount);
  return [...totals].map(([category, total]) => ({ category, total })).sort((a, b) => b.total - a.total);
}

/** The balance over time, found by going back from today. */
export function balanceHistory({ balance, transactions }: Demo, days: number): [number, number][] {
  const points: [number, number][] = [[Date.now(), balance]];
  let value = balance;
  for (const { date, amount } of lastDays(transactions, days)) {
    points.push([Date.parse(date), value]);
    value -= amount;
    points.push([Date.parse(date) - 1, value]);
  }
  return [...points, [Date.now() - days * DAY, value] as [number, number]].reverse();
}
