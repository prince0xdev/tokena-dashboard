"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { Star } from "lucide-react";
import { Window } from "@/components/ui/Window";
import { useApi } from "@/lib/api";
import { useAccount } from "@/lib/account/store";
import { useSend } from "@/lib/account/use-send";
import type { CoinDetails as Details, Market } from "@/lib/types";
import { CoinChart } from "./CoinChart";
import { CoinFacts } from "./CoinFacts";
import { useText } from "@/lib/i18n/text";

interface Props {
  id: string | null;
  market: Market;
  onClose: () => void;
}

export function CoinDetails({ id, market, onClose }: Props) {
  const texts = useText().t.dashboard.coin;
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
      {chosen ? texts.inFavorites : texts.addFavorite}
    </Button>
  );

  return (
    <Window
      title={coin?.name ?? (failed ? texts.notFound : texts.loading)}
      isOpen={id !== null}
      onClose={onClose}
      footer={footer}
    >
      <CoinChart key={shown} id={shown} name={coin?.name ?? shown} />
      <CoinFacts coin={coin} details={details} failed={failed} />
    </Window>
  );
}
