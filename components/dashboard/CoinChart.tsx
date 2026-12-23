import { useState } from "react";
import { Skeleton } from "@heroui/react";
import { PriceChart } from "@/components/charts/PriceChart";
import { Filter } from "@/components/ui/Filter";
import { useApi } from "@/lib/api";
import { useMoney } from "@/lib/currency";
import type { Point, Range } from "@/lib/types";

const PERIODS: Record<Range, string> = { "1D": "1D", "7D": "7D", "30D": "30D", "1Y": "1Y" };

export function CoinChart({ id, name }: { id: string; name: string }) {
  const write = useMoney();
  const [range, setRange] = useState<Range>("7D");
  const { data, failed } = useApi<Point[]>(`/api/coins/${id}?range=${range}`);
  return (
    <section aria-label="Price history" className="rounded-lg bg-surface-secondary p-4">
      <Filter label="Period" size="sm" options={PERIODS} value={range} onChange={setRange} />
      <div className="mt-10">
        {data ? (
          <PriceChart points={data} write={write} label={`Price of ${name} over ${range}`} className="h-44" />
        ) : failed ? (
          <p className="flex h-54 items-center justify-center text-center text-muted">
            The chart is unavailable. Try again in a minute.
          </p>
        ) : (
          <Skeleton className="h-54 rounded-lg" />
        )}
      </div>
    </section>
  );
}
