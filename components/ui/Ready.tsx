"use client";

import { SKELETONS } from "@/components/skeletons/pages";
import { useKnown } from "@/lib/stores/known";

interface Props {
  page: keyof typeof SKELETONS;
  children: React.ReactNode;
}

/** Shows the skeleton of a page until its account is there. */
export function Ready({ page, children }: Props) {
  const Skeleton = SKELETONS[page];
  if (useKnown()) return <div className="flex flex-col gap-6">{children}</div>;
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton />
    </div>
  );
}
