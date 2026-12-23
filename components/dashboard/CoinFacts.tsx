import { Skeleton } from "@heroui/react";
import { Facts } from "@/components/ui/Facts";
import { useCurrency, useMoney } from "@/lib/currency";
import { amount } from "@/lib/format";
import type { CoinDetails } from "@/lib/types";
import { CoinIcon } from "./CoinIcon";

interface Props {
  coin?: { name: string; symbol: string; image: string; price: number };
  details?: CoinDetails;
  failed: boolean;
}

export function CoinFacts({ coin, details, failed }: Props) {
  const write = useMoney();
  const [currency] = useCurrency();
  return (
    <>
      {coin && (
        <p className="flex items-center justify-between gap-3 text-lg font-bold">
          <span className="flex items-center gap-2">
            <CoinIcon coin={coin} className="size-6" />
            {coin.name} ({coin.symbol}/{currency})
          </span>
          {write(coin.price)}
        </p>
      )}
      {details ? (
        <Facts
          facts={[
            ["Crypto Market Rank", details.rank ? `Rank #${details.rank}` : "Not ranked"],
            ["Market Cap", write(details.marketCap, true)],
            ["Circulating Supply", `${amount(details.supply, true)} ${details.symbol}`],
            ["24 Hour High", write(details.high24h)],
            ["24 Hour Low", write(details.low24h)],
          ]}
        />
      ) : failed ? (
        <p className="text-muted">More details are unavailable right now.</p>
      ) : (
        <Skeleton className="h-44 rounded-lg" />
      )}
      {details?.description && (
        <section>
          <h3 className="text-xl font-bold">Description</h3>
          <p className="mt-3 leading-relaxed text-muted">{details.description}</p>
        </section>
      )}
    </>
  );
}
