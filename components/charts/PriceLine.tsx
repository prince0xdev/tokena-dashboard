import { useId } from "react";
import type { Scale } from "@/lib/chart";

/** The line, the colour under it, and the highest and lowest values. */
export function PriceLine({
  chart,
  color,
  write,
}: {
  chart: Scale;
  color: string;
  write: (n: number) => string;
}) {
  const gradient = useId();
  return (
    <div aria-hidden="true">
      {[chart.high, chart.low].map((price, i) => (
        <div
          key={i}
          className="absolute inset-x-0 border-t border-separator"
          style={{ top: `${chart.y(price)}%` }}
        >
          <span className={`absolute right-0 text-xs text-muted ${i === 0 ? "bottom-0.5" : "top-0.5"}`}>
            {write(price)}
          </span>
        </div>
      ))}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full overflow-visible"
      >
        <defs>
          <linearGradient id={gradient} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.16" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${chart.line}V100H0Z`} fill={`url(#${gradient})`} />
        <path
          d={chart.line}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
