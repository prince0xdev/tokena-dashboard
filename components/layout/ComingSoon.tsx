import Link from "next/link";
import { EmptyState } from "@heroui/react";
import { buttonVariants } from "@heroui/styles";
import { MENU } from "@/lib/menu";

export function ComingSoon({ name }: { name: string }) {
  const Icon = MENU.find((item) => item.name === name)?.icon;
  return (
    <EmptyState className="flex min-h-[60vh] flex-col items-center justify-center gap-3 rounded-lg border border-border p-6 text-center">
      {Icon && (
        <span className="rounded-xl bg-brand-soft p-4 text-brand-text">
          <Icon aria-hidden="true" className="size-7" />
        </span>
      )}
      <h2 className="mt-2 text-xl font-bold text-foreground">{name} is not ready yet</h2>
      <p className="max-w-sm text-base text-muted">This page comes after the dashboard.</p>
      <Link href="/Dashboard" className={`${buttonVariants()} mt-2`}>
        Back to the dashboard
      </Link>
    </EmptyState>
  );
}
