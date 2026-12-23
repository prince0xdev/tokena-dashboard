"use client";

import { useMoney } from "@/lib/currency";

/** An amount with its sign. Money received is green. */
export function Money({ amount }: { amount: number }) {
  const write = useMoney();
  return (
    <span className={`font-semibold whitespace-nowrap ${amount > 0 ? "text-up" : "text-foreground"}`}>
      {amount > 0 ? "+" : "−"}
      {write(Math.abs(amount))}
    </span>
  );
}
