import { Skeleton } from "@heroui/react";

export const times = (count: number) => Array.from({ length: count }, (_, i) => i);
/** Lines of different lengths look like text. */
const WIDTHS = ["w-3/5", "w-2/5", "w-1/2", "w-1/3"];
export const widthOf = (i: number) => WIDTHS[i % WIDTHS.length];

export const Line = ({ className }: { className: string }) => (
  <Skeleton className={`rounded-md ${className}`} />
);

/** The border of a real block, so that nothing moves when the content comes. */
export function Block({ title = true, action, className = "", children }: BlockProps) {
  return (
    <div className={`rounded-lg border border-border p-4 ${className}`}>
      {title && (
        <div className="mb-4 flex h-9 items-center justify-between gap-3">
          <Line className="h-5 w-36" />
          {action && <Line className="h-9 w-32" />}
        </div>
      )}
      {children}
    </div>
  );
}
interface BlockProps {
  title?: boolean;
  action?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const Stats = () => (
  <div className="grid gap-4 md:grid-cols-3">
    {times(3).map((i) => (
      <Block key={i} title={false}>
        <Line className="my-1 h-4 w-24" />
        <Line className="mt-3 h-7 w-40" />
      </Block>
    ))}
  </div>
);

export const Filters = ({ count }: { count: number }) => (
  <div className="flex gap-1 overflow-hidden">
    {times(count).map((i) => (
      <Line key={i} className="h-10 w-24 shrink-0 md:h-9" />
    ))}
  </div>
);

export const Bar = ({ count }: { count: number }) => (
  <div className="flex flex-wrap items-center justify-between gap-4">
    <Filters count={count} />
    <Line className="h-10 w-full sm:w-72 md:h-9" />
  </div>
);

/** Rows of a list: a picture, two lines of text and an amount. */
export const Rows = ({ count, picture = true }: { count: number; picture?: boolean }) => (
  <div className="divide-y divide-separator">
    {times(count).map((i) => (
      <div key={i} className="flex h-16 items-center gap-3">
        {picture && <Skeleton className="size-9 shrink-0 rounded-full" />}
        <div className="flex-1 space-y-2">
          <Line className={`h-4 max-w-64 ${widthOf(i)}`} />
          <Line className="h-3 w-24" />
        </div>
        <Line className="h-4 w-20" />
      </div>
    ))}
  </div>
);

/** The rows under the names of the columns. */
export const TableRows = (props: { count: number; picture?: boolean }) => (
  <>
    <Line className="h-12 w-full" />
    <Rows {...props} />
  </>
);
