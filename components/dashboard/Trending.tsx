"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/Button";
import { useMoney } from "@/lib/currency";
import type { Market } from "@/lib/types";
import { Change } from "./Change";
import { CoinIcon } from "./CoinIcon";

const SHOWN = 4;

/** The coins people search for most on CoinGecko today. */
export function Trending({ market, onOpen }: { market: Market; onOpen: (id: string) => void }) {
  const write = useMoney();
  const { t } = useTranslation();
  const [all, setAll] = useState(false);
  return (
    <section aria-labelledby="trending" className="flex min-w-0 flex-1 flex-col">
      <div className="flex items-center justify-between">
        <h2 id="trending" className="text-xl font-bold">
          {t("dashboard.trending")}
        </h2>
        <Button variant="ghost" className="-mr-4" onPress={() => setAll(!all)}>
          {all ? t("dashboard.viewLess") : t("dashboard.viewMore")}
        </Button>
      </div>
      {/* On a large screen the full list scrolls, so that the balance next to it keeps its height. */}
      <div className="relative mt-2 flex flex-1 flex-col">
        <ul
          className={`grid flex-1 grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-2 ${all ? "xl:absolute xl:inset-0 xl:overflow-y-auto xl:pr-2" : "auto-rows-fr"}`}
        >
          {market.trending.slice(0, all ? undefined : SHOWN).map((coin) => (
            <li key={coin.id} className="min-w-0">
              <Button
                variant="outline"
                className="flex h-full w-full flex-col items-stretch gap-2 p-3 text-left text-base font-normal whitespace-normal"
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
      </div>
    </section>
  );
}
