"use client";

import { Button, ScrollShadow } from "@heroui/react";
import { Change } from "@/components/coin/Change";
import { CoinIcon } from "@/components/coin/CoinIcon";
import { useMoney } from "@/lib/currency";
import type { Market } from "@/lib/types";

/** The coins people search for most on CoinGecko today. */
export function Trending({ market, onOpen }: { market: Market; onOpen: (id: string) => void }) {
  const write = useMoney(market.rates);
  return (
    <section aria-labelledby="trending" className="mt-16">
      <h2 id="trending" className="wide text-2xl font-bold md:text-3xl">
        Most searched today
      </h2>
      <ScrollShadow orientation="horizontal" hideScrollBar className="-mx-1 mt-5 px-1">
        <ul className="flex gap-2 py-1">
          {market.trending.map((coin) => (
            <li key={coin.id} className="shrink-0">
              <Button variant="tertiary" className="h-auto gap-3 rounded-xl bg-surface py-3 pr-5 pl-3 text-left hover:bg-default" onPress={() => onOpen(coin.id)}>
                <CoinIcon coin={coin} className="size-9" />
                <span className="flex flex-col items-start leading-tight">
                  <span className="max-w-40 truncate font-semibold">{coin.name}</span>
                  <span className="mt-0.5 flex gap-2 text-sm font-normal">
                    <span className="text-muted">{write(coin.price)}</span>
                    <Change value={coin.change24h} />
                  </span>
                </span>
              </Button>
            </li>
          ))}
        </ul>
      </ScrollShadow>
    </section>
  );
}
