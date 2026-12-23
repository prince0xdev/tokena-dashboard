"use client";

import { Button } from "@heroui/react";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="page py-24">
      <h1 className="wide text-4xl font-bold">Prices are not available right now</h1>
      <p className="mt-4 max-w-lg text-lg text-muted">CoinGecko, which provides them, did not answer. It usually comes back within a minute.</p>
      <Button className="mt-8" size="lg" onPress={reset}>
        Try again
      </Button>
    </div>
  );
}
