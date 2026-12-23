"use client";

import { Tooltip } from "@heroui/react";
import { Button } from "react-aria-components";
import { useMoney } from "@/lib/currency";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";

interface Period {
  label: string;
  in: number;
  out: number;
}

const SERIES = [
  { id: "in", name: "income", color: "var(--chart-in)" },
  { id: "out", name: "spending", color: "var(--chart-out)" },
] as const;

/** Two bars per period. Each period shows its amounts when it is pointed at or focused. */
export function FlowChart({ periods }: { periods: Period[] }) {
  const write = useMoney();
  const texts = useText().t.reports;
  const top = Math.max(1, ...periods.flatMap((period) => [period.in, period.out]));
  return (
    <>
      <ul className="mb-4 flex gap-5 text-sm">
        {SERIES.map(({ id, name, color }) => (
          <li key={id} className="flex items-center gap-2">
            <span aria-hidden="true" className="size-3 rounded-sm" style={{ background: color }} />
            {texts[name]}
          </li>
        ))}
      </ul>
      <div className="flex h-64 gap-2 border-b border-border">
        {periods.map((period, i) => (
          <Tooltip key={i} delay={0} closeDelay={0}>
            <Button
              aria-label={fill(texts.bar, {
                date: period.label,
                income: write(period.in),
                spending: write(period.out),
              })}
              className="flex h-full flex-1 items-end justify-center gap-0.5 rounded-t-lg outline-accent hover:bg-default focus-visible:outline-2"
            >
              {SERIES.map(({ id, color }) => (
                <span
                  key={id}
                  className="w-full max-w-9 rounded-t"
                  style={{ height: `${(period[id] / top) * 100}%`, background: color }}
                />
              ))}
            </Button>
            <Tooltip.Content>
              <strong>{write(period.in)}</strong> {texts.income.toLowerCase()}
              <br />
              <strong>{write(period.out)}</strong> {texts.spending.toLowerCase()}
            </Tooltip.Content>
          </Tooltip>
        ))}
      </div>
      <div aria-hidden="true" className="mt-2 flex gap-2 text-xs text-muted">
        {periods.map(({ label }, i) => (
          <span key={i} className="flex-1 text-center">
            {label}
          </span>
        ))}
      </div>
    </>
  );
}
