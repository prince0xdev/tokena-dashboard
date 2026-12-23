import { Skeleton } from "@heroui/react";
import { Line, times } from "./parts";

export const Fields = ({ count }: { count: number }) => (
  <div className="space-y-4">
    {times(count).map((i) => (
      <div key={i} className="space-y-2">
        <Line className="h-3.5 w-20" />
        <Line className="h-10 w-full md:h-9" />
      </div>
    ))}
    <Line className="h-10 w-28 md:h-9" />
  </div>
);

export const Switches = ({ count }: { count: number }) => (
  <div>
    {times(count).map((i) => (
      <div key={i} className="flex items-center justify-between gap-4 py-3">
        <div className="flex-1 space-y-2">
          <Line className="h-4 w-28" />
          <Line className="h-3 w-3/5" />
        </div>
        <Skeleton className="h-5 w-10 rounded-full" />
      </div>
    ))}
  </div>
);
