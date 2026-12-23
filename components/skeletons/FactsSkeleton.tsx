import { Line, times, widthOf } from "./parts";

/** The names and the values of a coin, then its description. */
export const FactsSkeleton = () => (
  <div aria-hidden="true" className="space-y-4">
    {times(5).map((i) => (
      <div key={i} className="flex justify-between gap-6">
        <Line className={`h-4 max-w-32 ${widthOf(i)}`} />
        <Line className="h-4 w-24" />
      </div>
    ))}
    <Line className="mt-8 h-6 w-36" />
    <Line className="h-4 w-full" />
    <Line className="h-4 w-full" />
    <Line className="h-4 w-2/3" />
  </div>
);
