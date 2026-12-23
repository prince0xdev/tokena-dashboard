import type { PlanId } from "@/lib/demo/types";

export interface Plan {
  /** Its name and what it holds are in messages/. */
  id: PlanId;
  /** US dollars for one month. */
  price: number;
}

export const PLANS: Plan[] = [
  { id: "free", price: 0 },
  { id: "plus", price: 12 },
  { id: "pro", price: 39 },
];

/** Paying for a year costs ten months. */
export const priceOf = ({ price }: Plan, yearly: boolean) => (yearly ? price * 10 : price);
