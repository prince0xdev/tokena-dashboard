import { useState } from "react";
import { Skeleton } from "@heroui/react";
import { PriceChart } from "@/components/charts/PriceChart";
import { Filter } from "@/components/ui/Filter";
import { useApi } from "@/lib/api";
import { useMoney } from "@/lib/currency";
import type { Point, Range } from "@/lib/types";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";

export function CoinChart({ id, name }: { id: string; name: string }) {
  const write = useMoney();
  const texts = useText().t.dashboard.coin;
  const [range, setRange] = useState<Range>("7D");
  const { data, failed } = useApi<Point[]>(`/api/coins/${id}?range=${range}`);
  return (
    <section aria-label={texts.history} className="rounded-lg bg-surface-secondary p-4">
      <Filter label={texts.period} options={texts.periods} value={range} onChange={setRange} />
      <div className="mt-10">
        {data ? (
          <PriceChart
            points={data}
            write={write}
            label={fill(texts.chart, { coin: name, period: texts.periods[range] })}
            className="h-44"
          />
        ) : failed ? (
          <p className="flex h-54 items-center justify-center text-center text-muted">{texts.noChart}</p>
        ) : (
          <Skeleton className="h-54 rounded-lg" />
        )}
      </div>
    </section>
  );
}
