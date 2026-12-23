import { Skeleton } from "@heroui/react";

const BARS = [38, 52, 45, 63, 57, 74, 66, 82, 70, 58, 77, 90];

/** The shape of a chart that is on its way. */
export const ChartSkeleton = ({ className = "h-64" }: { className?: string }) => (
  <div aria-hidden="true" className={`flex items-end gap-2 border-b border-border ${className}`}>
    {BARS.map((height, i) => (
      <Skeleton key={i} className="flex-1 rounded-t-md rounded-b-none" style={{ height: `${height}%` }} />
    ))}
  </div>
);
