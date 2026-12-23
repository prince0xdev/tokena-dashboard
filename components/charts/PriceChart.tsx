"use client";

import { useId, useState } from "react";
import type { Point } from "@/lib/types";

const WIDTH = 100;
const HEIGHT = 100;

/**
 * A line of prices over time. The pointer, a finger or the arrow keys move a marker along it.
 * `label` describes the chart to a screen reader, `write` writes an amount in the visitor's currency.
 */
export function PriceChart({ points, write, label, className = "h-56" }: { points: Point[]; write: (dollars: number) => string; label: string; className?: string }) {
  const [active, setActive] = useState<number | null>(null);
  const gradient = useId();
  if (points.length < 2) return null;

  const prices = points.map(([, price]) => price);
  const low = Math.min(...prices);
  const high = Math.max(...prices);
  const margin = (high - low) * 0.08 || high * 0.01 || 1;
  const [start, end] = [points[0][0], points[points.length - 1][0]];
  const x = (time: number) => ((time - start) / (end - start)) * WIDTH;
  const y = (price: number) => HEIGHT - ((price - low + margin) / (high - low + margin * 2)) * HEIGHT;
  const line = points.map(([time, price], i) => `${i ? "L" : "M"}${x(time).toFixed(2)} ${y(price).toFixed(2)}`).join("");
  const color = prices[prices.length - 1] >= prices[0] ? "var(--up)" : "var(--down)";

  const days = (end - start) / 86_400_000;
  const date = (time: number, full = false) =>
    new Intl.DateTimeFormat("en-GB", days <= 1.5 ? { hour: "2-digit", minute: "2-digit", ...(full && { weekday: "short" }) } : { day: "numeric", month: "short", ...(days > 200 && { year: "2-digit" }), ...(full && days < 40 && { hour: "2-digit", minute: "2-digit" }) }).format(time);

  function follow(event: React.PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const time = start + ((event.clientX - box.left) / box.width) * (end - start);
    setActive(points.reduce((best, [t], i) => (Math.abs(t - time) < Math.abs(points[best][0] - time) ? i : best), 0));
  }
  function step(event: React.KeyboardEvent) {
    const move = { ArrowLeft: -1, ArrowRight: 1, PageDown: -10, PageUp: 10 }[event.key];
    if (!move) return;
    event.preventDefault();
    setActive((i) => Math.min(points.length - 1, Math.max(0, (i ?? points.length - 1) + move)));
  }

  const marked = active === null ? null : points[Math.min(active, points.length - 1)];
  const text = marked && `${write(marked[1])}, ${date(marked[0], true)}`;
  return (
    <div>
      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={points.length - 1}
        aria-valuenow={active ?? points.length - 1}
        aria-valuetext={text ?? `From ${write(prices[0])} to ${write(prices[prices.length - 1])}. Lowest ${write(low)}, highest ${write(high)}.`}
        onPointerMove={follow}
        onPointerDown={follow}
        onPointerLeave={() => setActive(null)}
        onKeyDown={step}
        onBlur={() => setActive(null)}
        className={`relative touch-pan-y rounded-lg outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent ${className}`}
      >
        {[high, low].map((price) => (
          <div key={price} aria-hidden="true" className="absolute inset-x-0 border-t border-separator" style={{ top: `${y(price)}%` }}>
            <span className={`absolute right-0 bg-[inherit] text-xs text-muted ${price === high ? "bottom-0.5" : "top-0.5"}`}>{write(price)}</span>
          </div>
        ))}
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
          <defs>
            <linearGradient id={gradient} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor={color} stopOpacity="0.16" />
              <stop offset="1" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${line}V${HEIGHT}H0Z`} fill={`url(#${gradient})`} />
          <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {marked && (
          <>
            <div aria-hidden="true" className="absolute inset-y-0 w-px bg-muted" style={{ left: `${x(marked[0])}%` }} />
            <div aria-hidden="true" className="absolute size-3 -translate-1/2 rounded-full ring-2 ring-overlay" style={{ left: `${x(marked[0])}%`, top: `${y(marked[1])}%`, background: color }} />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 z-10 -translate-y-full rounded-lg bg-foreground px-3 py-1.5 text-sm whitespace-nowrap text-background"
              style={{ left: `${x(marked[0])}%`, transform: `translate(-${x(marked[0])}%, -100%)` }}
            >
              <strong className="font-semibold">{write(marked[1])}</strong> <span className="opacity-75">{date(marked[0], true)}</span>
            </div>
          </>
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
