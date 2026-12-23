"use client";

import { useState } from "react";
import { useAccount } from "@/lib/account/store";
import { useOpenCoin } from "@/lib/open-coin";
import type { Market } from "@/lib/types";
import { Balance } from "./Balance";
import { CoinDetails } from "./CoinDetails";
import { MarketTable } from "./MarketTable";
import { SavedPricesNotice } from "./SavedPricesNotice";
import { Search, type Category } from "./Search";
import { Trending } from "./Trending";
import { useText } from "@/lib/i18n/text";

export function Dashboard({ market }: { market: Market }) {
  const texts = useText().t.dashboard;
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("all");
  const [openCoin, setOpenCoin] = useOpenCoin();
  const { favorites } = useAccount();

  const words = search.trim().toLowerCase();
  const coins = market.coins.filter(
    (coin) =>
      (coin.name.toLowerCase().includes(words) || coin.symbol.toLowerCase().includes(words)) &&
      (category === "all" ||
        (category === "favorites"
          ? favorites.includes(coin.id)
          : category === "gainers"
            ? coin.change24h > 0
            : coin.change24h < 0)),
  );

  return (
    <div className="flex flex-col gap-10 pt-5">
      {!market.live && <SavedPricesNotice date={market.updatedAt} />}
      <div className="flex flex-col gap-6 xl:flex-row">
        <Balance />
        <Trending market={market} onOpen={setOpenCoin} />
      </div>
      <Search search={search} onSearch={setSearch} category={category} onCategory={setCategory} />
      {/* The key brings the table back to its first page when the list changes. */}
      <MarketTable
        key={`${words} ${category}`}
        coins={coins}
        emptyText={category === "favorites" && !words ? texts.noFavorites : texts.noCoin}
        onOpen={setOpenCoin}
      />
      <CoinDetails id={openCoin} market={market} onClose={() => setOpenCoin(null)} />
    </div>
  );
}
