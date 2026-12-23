"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { useMoney } from "@/lib/currency";
import type { Market } from "@/lib/types";
import { Change } from "./Change";
import { CoinIcon } from "./CoinIcon";

const SHOWN = 4;

/** The coins people search for most on CoinGecko today. */
export function Trending({ market, onOpen }: { market: Market; onOpen: (id: string) => void }) {
  const write = useMoney();
  const [all, setAll] = useState(false);
  return (
    <section aria-labelledby="trending" className="min-w-0 flex-1">
      <div className="flex items-center justify-between">
        <h2 id="trending" className="text-xl font-bold">
          Trending
        </h2>
        <Button
          size="sm"
          variant="ghost"
          className="-mr-3 text-base font-normal"
          onPress={() => setAll(!all)}
        >
          {all ? "View less" : "View more"}
        </Button>
      </div>
      <ul className="mt-2 grid grid-cols-2 gap-3 md:grid-cols-4">
        {market.trending.slice(0, all ? undefined : SHOWN).map((coin) => (
          <li key={coin.id} className="min-w-0">
            <Button
              variant="outline"
              className="flex h-auto w-full flex-col items-stretch gap-2 p-2 text-left text-base font-normal whitespace-normal"
              onPress={() => onOpen(coin.id)}
            >
              <span className="flex items-center gap-2">
                <CoinIcon coin={coin} className="size-6" />
                <span className="min-w-0 flex-1 text-sm">
                  <span className="block truncate text-foreground">{coin.name}</span>
                  <span className="block truncate text-muted">{coin.symbol}</span>
                </span>
              </span>
              <span className="flex flex-col items-start gap-1">
                <span className="text-foreground">{write(coin.price)}</span>
                <Change value={coin.change24h} withIcon />
              </span>
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
