"use client";

import { Skeleton } from "@heroui/react";
import { useMounted } from "@/lib/use-mounted";

/** Waits for the account kept in the browser, which the server cannot read. */
export function Ready({ children }: { children: React.ReactNode }) {
  if (useMounted()) return <div className="flex flex-col gap-6">{children}</div>;
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-28 rounded-lg" />
      <Skeleton className="h-96 rounded-lg" />
    </div>
  );
}
