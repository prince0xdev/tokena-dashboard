"use client";

import { useMoney } from "@/lib/currency";
import { direction, percent } from "@/lib/format";
import type { Market } from "@/lib/types";

const COLORS = { up: "text-up", down: "text-down", flat: "" };

/** The state of the market in one sentence, then the three numbers behind it. */
export function Summary({ market: { totals, rates } }: { market: Market }) {
  const write = useMoney(rates);
  const way = direction(totals.change24h);
  const facts = [
    ["Total value", write(totals.marketCap, true)],
    ["Traded in 24 h", write(totals.volume, true)],
    ["Bitcoin's share", percent(totals.bitcoinShare)],
  ];
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
      <h1 className="wide max-w-3xl text-4xl leading-[1.02] font-bold text-balance md:text-6xl">
        {way === "flat" ? (
          "The crypto market is flat today"
        ) : (
          <>
            The crypto market is <span className={COLORS[way]}>{way} {percent(totals.change24h)}</span> today
          </>
        )}
      </h1>
      <dl className="flex flex-wrap gap-x-8 gap-y-3">
        {facts.map(([name, value]) => (
          <div key={name} className="flex flex-col-reverse">
            <dt className="text-sm text-muted">{name}</dt>
            <dd className="text-xl font-semibold md:text-2xl">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
