import { EmptyState } from "@heroui/react";

export function Empty({ children }: { children: React.ReactNode }) {
  return <EmptyState className="p-12 text-center text-base text-muted">{children}</EmptyState>;
}
