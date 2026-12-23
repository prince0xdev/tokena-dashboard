"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { dateWriter, nearest, scale } from "@/lib/chart";
import { useLang } from "@/lib/i18n/use-lang";
import type { Point } from "@/lib/types";
import { PriceLine } from "./PriceLine";
import { PriceMarker } from "./PriceMarker";

const STEPS: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, PageDown: -10, PageUp: 10 };

interface Props {
  points: Point[];
  write: (dollars: number) => string;
  /** Describes the chart to a screen reader. */
  label: string;
  className?: string;
}

/** A value over time. The pointer, a finger or the arrow keys move a marker along it. */
export function PriceChart({ points, write, label, className = "h-56" }: Props) {
  const { t } = useTranslation();
  const lang = useLang();
  const [active, setActive] = useState<number | null>(null);
  if (points.length < 2) return null;

  const chart = scale(points);
  const { start, end, first, last, low, high } = chart;
  const date = dateWriter(start, end, lang);
  const color = last >= first ? "var(--up)" : "var(--down)";
  const newest = points.length - 1;
  const marked = active === null ? null : points[Math.min(active, newest)];

  const follow = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setActive(nearest(points, start + ((event.clientX - box.left) / box.width) * (end - start)));
  };
  const step = (event: React.KeyboardEvent) => {
    const move = STEPS[event.key];
    if (!move) return;
    event.preventDefault();
    setActive((i) => Math.min(newest, Math.max(0, (i ?? newest) + move)));
  };

  return (
    <div>
      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={newest}
        aria-valuenow={active ?? newest}
        aria-valuetext={
          marked
            ? `${write(marked[1])}, ${date(marked[0], true)}`
            : t("common.chart", {
                first: write(first),
                last: write(last),
                low: write(low),
                high: write(high),
              })
        }
        onPointerMove={follow}
        onPointerDown={follow}
        onPointerLeave={() => setActive(null)}
        onKeyDown={step}
        onBlur={() => setActive(null)}
        className={`relative touch-pan-y rounded-lg outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent ${className}`}
      >
        <PriceLine chart={chart} color={color} write={write} />
        {marked && (
          <PriceMarker
            x={chart.x(marked[0])}
            y={chart.y(marked[1])}
            color={color}
            value={write(marked[1])}
            date={date(marked[0], true)}
          />
        )}
      </div>
      <div aria-hidden="true" className="mt-6 flex justify-between text-xs text-muted">
        <span>{date(start)}</span>
        <span>{date(start + (end - start) / 2)}</span>
        <span>{date(end)}</span>
      </div>
    </div>
  );
}
