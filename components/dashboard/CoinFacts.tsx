import { useTranslation } from "react-i18next";
import { FactsSkeleton } from "@/components/skeletons/FactsSkeleton";
import { Facts } from "@/components/ui/Facts";
import { useMoney } from "@/lib/currency";
import { amount } from "@/lib/format";
import { useLang } from "@/lib/i18n/use-lang";
import { useCurrency } from "@/lib/stores/preferences";
import type { CoinDetails } from "@/lib/types";
import { CoinIcon } from "./CoinIcon";

interface Props {
  coin?: { name: string; symbol: string; image: string; price: number };
  details?: CoinDetails;
  failed: boolean;
}

export function CoinFacts({ coin, details, failed }: Props) {
  const write = useMoney();
  const { t } = useTranslation();
  const lang = useLang();
  const inLang = details?.description[lang];
  const description = inLang || details?.description.en;
  const currency = useCurrency();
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
            [
              t("dashboard.coin.rank"),
              details.rank
                ? t("dashboard.coin.ranked", { rank: details.rank })
                : t("dashboard.coin.notRanked"),
            ],
            [t("dashboard.coin.marketCap"), write(details.marketCap, true)],
            [t("dashboard.coin.supply"), `${amount(details.supply, lang, true)} ${details.symbol}`],
            [t("dashboard.coin.high"), write(details.high24h)],
            [t("dashboard.coin.low"), write(details.low24h)],
          ]}
        />
      ) : failed ? (
        <p className="text-muted">{t("dashboard.coin.noDetails")}</p>
      ) : (
        <FactsSkeleton />
      )}
      {description && (
        <section>
          <h3 className="text-xl font-bold">{t("dashboard.coin.description")}</h3>
          {!inLang && <p className="mt-1 text-sm text-muted">{t("dashboard.coin.onlyEnglish")}</p>}
          <p lang={inLang ? undefined : "en"} className="mt-3 leading-relaxed text-muted">
            {description}
          </p>
        </section>
      )}
    </>
  );
}
