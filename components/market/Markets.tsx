"use client";

import { CoinDrawer, useOpenCoin } from "@/components/coin/CoinDrawer";
import type { Market } from "@/lib/types";
import { CoinTable } from "./CoinTable";
import { MarketMap } from "./MarketMap";
import { SavedPricesNotice } from "./SavedPricesNotice";
import { Summary } from "./Summary";
import { Trending } from "./Trending";

export function Markets({ market }: { market: Market }) {
  const [openCoin, setOpenCoin] = useOpenCoin();
  return (
    <>
      <div className="page pt-6 md:pt-10">
        {!market.live && <SavedPricesNotice date={market.updatedAt} />}
        <Summary market={market} />
        <MarketMap market={market} onOpen={setOpenCoin} />
        <Trending market={market} onOpen={setOpenCoin} />
        <CoinTable market={market} onOpen={setOpenCoin} />
      </div>
      <CoinDrawer id={openCoin} market={market} onClose={() => setOpenCoin(null)} />
    </>
  );
}
