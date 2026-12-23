"use client";

import { useState } from "react";
import { useFavorites } from "@/lib/favorites";
import { useOpenCoin } from "@/lib/open-coin";
import type { Market } from "@/lib/types";
import { Balance } from "./Balance";
import { CoinDetails } from "./CoinDetails";
import { MarketTable } from "./MarketTable";
import { SavedPricesNotice } from "./SavedPricesNotice";
import { Search, type Category } from "./Search";
import { Trending } from "./Trending";

export function Dashboard({ market }: { market: Market }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("all");
  const [openCoin, setOpenCoin] = useOpenCoin();
  const { favorites } = useFavorites();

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
      <div className="flex flex-col gap-6 xl:flex-row xl:items-end">
        <Balance />
        <Trending market={market} onOpen={setOpenCoin} />
      </div>
      <Search search={search} onSearch={setSearch} category={category} onCategory={setCategory} />
      {/* The key brings the table back to its first page when the list changes. */}
      <MarketTable
        key={`${words} ${category}`}
        coins={coins}
        emptyText={
          category === "favorites" && !words
            ? "No favorites yet. Open a coin to add it here."
            : "No coin matches your search."
        }
        onOpen={setOpenCoin}
      />
      <CoinDetails id={openCoin} market={market} onClose={() => setOpenCoin(null)} />
    </div>
  );
}
