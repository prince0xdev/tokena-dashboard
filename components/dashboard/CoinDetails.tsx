"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Window } from "@/components/ui/Window";
import { useSend } from "@/lib/account/use-send";
import { useApi } from "@/lib/api";
import { useAccount } from "@/lib/stores/account";
import type { CoinDetails as Details, Market } from "@/lib/types";
import { CoinChart } from "./CoinChart";
import { CoinFacts } from "./CoinFacts";

interface Props {
  id: string | null;
  market: Market;
  onClose: () => void;
}

export function CoinDetails({ id, market, onClose }: Props) {
  const { t } = useTranslation();
  // Keeps showing the coin while the window closes.
  const [shown, setShown] = useState(id);
  if (id && id !== shown) setShown(id);
  const { favorites } = useAccount();
  const send = useSend();
  const { data: details, failed } = useApi<Details>(shown && `/api/coins/${shown}`);
  if (!shown) return null;

  // The page already knows most coins, so the window is never empty while the details load.
  const known = [...market.coins, ...market.trending].find((coin) => coin.id === shown);
  const coin = known ?? details;
  const chosen = favorites.includes(shown);
  const footer = coin && (
    <Button
      fullWidth
      aria-pressed={chosen}
      variant="outline"
      onPress={() => send("mark", { list: "coins", id: shown, on: !chosen })}
    >
      <Star className={chosen ? "fill-current" : ""} />
      {chosen ? t("dashboard.coin.inFavorites") : t("dashboard.coin.addFavorite")}
    </Button>
  );

  return (
    <Window
      title={coin?.name ?? (failed ? t("dashboard.coin.notFound") : t("dashboard.coin.loading"))}
      isOpen={id !== null}
      onClose={onClose}
      footer={footer}
    >
      <CoinChart key={shown} id={shown} name={coin?.name ?? shown} />
      <CoinFacts coin={coin} details={details} failed={failed} />
    </Window>
  );
}
