import { useState } from "react";
import { useTranslation } from "react-i18next";
import { PriceChart } from "@/components/charts/PriceChart";
import { ChartSkeleton } from "@/components/skeletons/ChartSkeleton";
import { Filter } from "@/components/ui/Filter";
import { useApi } from "@/lib/api";
import { useMoney } from "@/lib/currency";
import type { Point, Range } from "@/lib/types";

export function CoinChart({ id, name }: { id: string; name: string }) {
  const write = useMoney();
  const { t } = useTranslation();
  const [range, setRange] = useState<Range>("7D");
  const { data, failed } = useApi<Point[]>(`/api/coins/${id}?range=${range}`);
  return (
    <section aria-label={t("dashboard.coin.history")} className="rounded-lg bg-surface-secondary p-4">
      <Filter
        label={t("dashboard.coin.period")}
        options={t("dashboard.coin.periods", { returnObjects: true })}
        value={range}
        onChange={setRange}
      />
      <div className="mt-10">
        {data ? (
          <PriceChart
            points={data}
            write={write}
            label={t("dashboard.coin.chart", { coin: name, period: t(`dashboard.coin.periods.${range}`) })}
            className="h-44"
          />
        ) : failed ? (
          <p className="flex h-54 items-center justify-center text-center text-muted">
            {t("dashboard.coin.noChart")}
          </p>
        ) : (
          <ChartSkeleton className="h-54" />
        )}
      </div>
    </section>
  );
}
