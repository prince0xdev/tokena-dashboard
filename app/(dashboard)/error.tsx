"use client";

import { Button } from "@heroui/react";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="flex flex-col items-start gap-4 py-16">
      <h2 className="text-2xl font-bold">Prices are not available right now</h2>
      <p className="max-w-lg text-muted">
        CoinGecko, which provides them, did not answer. It usually comes back within a minute.
      </p>
      <Button onPress={reset}>Try again</Button>
    </div>
  );
}
