"use client";

import Link from "next/link";
import { useText } from "@/lib/i18n/text";

export default function NotFound() {
  const { title, text, back } = useText().t.common.notFound;
  return (
    <main className="mx-auto flex min-h-dvh max-w-lg flex-col items-center justify-center gap-4 p-4 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="text-muted">{text}</p>
      <Link href="/Dashboard" className="font-semibold text-brand-text hover:underline">
        {back}
      </Link>
    </main>
  );
}
