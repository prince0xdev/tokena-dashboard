"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DashboardSkeleton } from "@/components/skeletons/DashboardSkeleton";
import { useOpenCoin } from "@/lib/open-coin";
import { useAccount } from "@/lib/stores/account";
import { useKnown } from "@/lib/stores/known";
import type { Market } from "@/lib/types";
import { Balance } from "./Balance";
import { CoinDetails } from "./CoinDetails";
import { MarketTable } from "./MarketTable";
import { SavedPricesNotice } from "./SavedPricesNotice";
import { Search, type Category } from "./Search";
import { Trending } from "./Trending";

export function Dashboard({ market }: { market: Market }) {
  const { t } = useTranslation();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("all");
  const [openCoin, setOpenCoin] = useOpenCoin();
  const { favorites } = useAccount();
  const isKnown = useKnown();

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

  if (!isKnown) return <DashboardSkeleton />;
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
        emptyText={category === "favorites" && !words ? t("dashboard.noFavorites") : t("dashboard.noCoin")}
        onOpen={setOpenCoin}
      />
      <CoinDetails id={openCoin} market={market} onClose={() => setOpenCoin(null)} />
    </div>
  );
}
