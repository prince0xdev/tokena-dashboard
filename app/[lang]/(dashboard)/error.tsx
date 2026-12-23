"use client";

import { Button } from "@heroui/react";
import { useText } from "@/lib/i18n/text";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const { title, text, again } = useText().t.common.noPrices;
  return (
    <div className="flex flex-col items-start gap-4 py-16">
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="max-w-lg text-muted">{text} </p>
      <Button onPress={reset}>{again}</Button>
    </div>
  );
}
