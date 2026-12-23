import { Skeleton } from "@heroui/react";
import { Fields, Switches } from "./forms";
import { LISTS } from "./lists";
import { Bar, Block, Filters, Line, Rows, times, widthOf } from "./parts";

const Texts = ({ count }: { count: number }) =>
  times(count).map((i) => <Line key={i} className={`h-4 ${widthOf(i)}`} />);

/** Each page has the skeleton of its own layout. */
export const SKELETONS = {
  ...LISTS,
  card: () => (
    <>
      <Filters count={2} />
      <div className="grid gap-6 xl:grid-cols-2">
        <Block title={false} className="flex flex-col items-center justify-center gap-6">
          <Skeleton className="aspect-[1.586] w-full max-w-md rounded-2xl" />
          <Line className="h-10 w-3/4 max-w-80 md:h-9" />
        </Block>
        <div className="flex flex-col gap-6">
          <Block>
            <Line className="h-14 w-full" />
          </Block>
          <Block className="flex-1">
            <Switches count={3} />
          </Block>
        </div>
      </div>
      <Block>
        <Rows count={5} picture={false} />
      </Block>
    </>
  ),
  billing: () => (
    <>
      <Block action>
        <Line className="h-6 w-56" />
        <Line className="mt-3 h-4 w-80 max-w-full" />
      </Block>
      <Filters count={2} />
      <div className="grid gap-6 lg:grid-cols-3">
        {times(3).map((i) => (
          <Block key={i} className="space-y-4">
            <Line className="h-9 w-32" />
            <Texts count={4} />
            <Line className="h-10 w-full md:h-9" />
          </Block>
        ))}
      </div>
    </>
  ),
  news: () => (
    <>
      <Line className="h-7 w-64 max-w-full" />
      <Bar count={5} />
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {times(8).map((i) => (
          <Block key={i} title={false} className="space-y-3">
            <Skeleton className="h-36 rounded-lg" />
            <Line className="h-3 w-24" />
            <Line className="h-5 w-4/5" />
            <Texts count={2} />
          </Block>
        ))}
      </div>
    </>
  ),
  help: () => (
    <div className="grid gap-6 xl:grid-cols-[3fr_2fr]">
      <Block action className="space-y-7">
        <Texts count={8} />
      </Block>
      <Block>
        <Fields count={3} />
      </Block>
    </div>
  ),
  settings: () => (
    <div className="grid gap-6 xl:grid-cols-2">
      <Block>
        <Skeleton className="mb-4 size-16 rounded-full" />
        <Fields count={4} />
      </Block>
      <Block>
        <Switches count={4} />
      </Block>
      <Block>
        <Fields count={3} />
      </Block>
      <Block>
        <Switches count={1} />
      </Block>
    </div>
  ),
};
