import { direction } from "@/lib/format";

const COLORS = { up: "var(--up)", down: "var(--down)", flat: "var(--muted)" };

/** A small line without axes. The table gives the exact change next to it. */
export function Sparkline({
  prices,
  change,
  className,
}: {
  prices: number[];
  change: number;
  className?: string;
}) {
  if (prices.length < 2) return null;
  const high = Math.max(...prices);
  // A move under 2% does not fill the height, or a stable coin would look wild.
  const span = Math.max(high - Math.min(...prices), high * 0.02);
  const low = (high + Math.min(...prices) - span) / 2;
  const points = prices
    .map(
      (price, i) =>
        `${((i / (prices.length - 1)) * 100).toFixed(1)},${(28 - ((price - low) / span) * 26).toFixed(1)}`,
    )
    .join(" ");
  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true" className={className}>
      <polyline
        points={points}
        fill="none"
        stroke={COLORS[direction(change)]}
        strokeWidth="2"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
