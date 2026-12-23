import { Skeleton } from "@heroui/react";
import { Block, Line, TableRows, times } from "./parts";

export const DashboardSkeleton = () => (
  <div aria-hidden="true" className="flex flex-col gap-10 pt-5">
    <div className="flex flex-col gap-6 xl:flex-row">
      <Block title={false} className="flex flex-col gap-6 md:flex-row xl:w-[60%]">
        <div className="flex flex-1 flex-col gap-4">
          <Line className="h-6 w-24" />
          <Line className="h-8 w-48 max-w-full" />
          <Line className="h-5 w-36" />
          <div className="mt-auto flex gap-3 md:flex-col">
            <Line className="h-10 flex-1 md:h-9 md:flex-none" />
            <Line className="h-10 flex-1 md:h-9 md:flex-none" />
          </div>
        </div>
        <div className="md:w-[52%]">
          <div className="flex justify-between">
            <Line className="h-6 w-24" />
            <Line className="h-4 w-32" />
          </div>
          <Skeleton className="mx-3 mt-7 mb-6 aspect-[1.586] max-w-[27rem] rounded-xl" />
        </div>
      </Block>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-9 items-center justify-between">
          <Line className="h-6 w-28" />
          <Line className="h-4 w-20" />
        </div>
        <div className="mt-2 grid flex-1 grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-2">
          {times(4).map((i) => (
            <Block key={i} title={false} className="space-y-3">
              <div className="flex items-center gap-2">
                <Skeleton className="size-6 shrink-0 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Line className="h-3.5 w-4/5" />
                  <Line className="h-3 w-1/2" />
                </div>
              </div>
              <Line className="h-5 w-3/5" />
              <Skeleton className="h-6 w-20 rounded-full" />
            </Block>
          ))}
        </div>
      </div>
    </div>
    <div className="flex flex-wrap justify-between gap-5">
      <Line className="h-10 w-full sm:w-72 md:h-9" />
      <Line className="h-10 w-full md:h-9 lg:w-56" />
    </div>
    <Block>
      <TableRows count={10} />
    </Block>
  </div>
);
