import { useAccount } from "@/lib/account/store";
import { Skeleton } from "@heroui/react";
import { Facts } from "@/components/ui/Facts";
import { useMoney } from "@/lib/currency";
import { amount } from "@/lib/format";
import type { CoinDetails } from "@/lib/types";
import { CoinIcon } from "./CoinIcon";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";

interface Props {
  coin?: { name: string; symbol: string; image: string; price: number };
  details?: CoinDetails;
  failed: boolean;
}

export function CoinFacts({ coin, details, failed }: Props) {
  const write = useMoney();
  const { lang, t } = useText();
  const texts = t.dashboard.coin;
  const inLang = details?.description[lang];
  const description = inLang || details?.description.en;
  const { currency } = useAccount();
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
            [texts.rank, details.rank ? fill(texts.ranked, { rank: details.rank }) : texts.notRanked],
            [texts.marketCap, write(details.marketCap, true)],
            [texts.supply, `${amount(details.supply, lang, true)} ${details.symbol}`],
            [texts.high, write(details.high24h)],
            [texts.low, write(details.low24h)],
          ]}
        />
      ) : failed ? (
        <p className="text-muted">{texts.noDetails}</p>
      ) : (
        <Skeleton className="h-44 rounded-lg" />
      )}
      {description && (
        <section>
          <h3 className="text-xl font-bold">{texts.description}</h3>
          {!inLang && <p className="mt-1 text-sm text-muted">{texts.onlyEnglish}</p>}
          <p lang={inLang ? undefined : "en"} className="mt-3 leading-relaxed text-muted">
            {description}
          </p>
        </section>
      )}
    </>
  );
}
