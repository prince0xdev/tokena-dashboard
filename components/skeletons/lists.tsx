import { Skeleton } from "@heroui/react";
import { ChartSkeleton } from "./ChartSkeleton";
import { Bar, Block, Filters, Line, Rows, Stats, TableRows, times } from "./parts";

/** The pages made of numbers and lists, and the result of a deposit. */
export const LISTS = {
  activities: () => (
    <>
      <Stats />
      <Bar count={4} />
      <Block action>
        <TableRows count={10} picture={false} />
      </Block>
    </>
  ),
  invoices: () => (
    <>
      <Stats />
      <Filters count={4} />
      <Block action>
        <TableRows count={8} picture={false} />
      </Block>
    </>
  ),
  notifications: () => (
    <>
      <Filters count={4} />
      <Block action>
        <Rows count={7} />
      </Block>
    </>
  ),
  reports: () => (
    <>
      <Filters count={4} />
      <Stats />
      <Block>
        <ChartSkeleton />
      </Block>
      <div className="grid gap-6 xl:grid-cols-2">
        {times(2).map((i) => (
          <Block key={i}>
            <ChartSkeleton className="h-52" />
          </Block>
        ))}
      </div>
    </>
  ),
  deposit: () => (
    <Block title={false} className="mx-auto flex w-full max-w-lg flex-col items-center gap-4 px-6 py-12">
      <Skeleton className="size-12 rounded-full" />
      <Line className="h-7 w-52" />
      <Line className="h-4 w-72 max-w-full" />
      <Line className="h-10 w-44 md:h-9" />
    </Block>
  ),
};
