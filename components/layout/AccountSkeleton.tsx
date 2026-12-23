import { Skeleton } from "@heroui/react";

export const AccountSkeleton = () => (
  <div aria-hidden="true" className="flex items-center gap-2 rounded-lg border border-border p-3">
    <Skeleton className="size-10 shrink-0 rounded-full" />
    <div className="flex h-11 flex-1 flex-col justify-center gap-2">
      <Skeleton className="h-4 w-28 rounded-md" />
      <Skeleton className="h-3 w-36 rounded-md" />
    </div>
  </div>
);
