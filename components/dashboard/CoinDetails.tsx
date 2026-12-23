"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { Button, Modal, Skeleton, ToggleButton, ToggleButtonGroup } from "@heroui/react";
import { Star } from "lucide-react";
import { PriceChart } from "@/components/charts/PriceChart";
import { useApi } from "@/lib/api";
import { useCurrency, useMoney } from "@/lib/currency";
import { amount } from "@/lib/format";
import { useFavorites } from "@/lib/storage";
import { RANGES, type CoinDetails as Details, type Market, type Point, type Range } from "@/lib/types";
import { CoinIcon } from "./CoinIcon";

/** The open coin is written in the address (?coin=bitcoin), so it can be shared and closed with Back. */
export function useOpenCoin() {
  const id = useSyncExternalStore(
    (listener) => {
      window.addEventListener("popstate", listener);
      return () => window.removeEventListener("popstate", listener);
    },
    () => new URLSearchParams(location.search).get("coin"),
    () => null,
  );
  const open = useCallback((next: string | null) => {
    if (next) history.pushState(null, "", `?coin=${encodeURIComponent(next)}`);
    else history.replaceState(null, "", location.pathname);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }, []);
  return [id, open] as const;
}

export function CoinDetails({ id, market, onClose }: { id: string | null; market: Market; onClose: () => void }) {
  // Keeps showing the coin while the window closes.
  const [shown, setShown] = useState(id);
  if (id && id !== shown) setShown(id);
  return (
    <Modal.Backdrop isOpen={id !== null} onOpenChange={(open) => !open && onClose()}>
      <Modal.Container>
        <Modal.Dialog className="rounded-xl p-5 sm:max-w-md">
          <Modal.CloseTrigger />
          {shown && <Panel key={shown} id={shown} market={market} />}
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}

function Panel({ id, market }: { id: string; market: Market }) {
  const write = useMoney(market.rates);
  const [currency] = useCurrency();
  const [range, setRange] = useState<Range>("7D");
  const { favorites, toggle } = useFavorites();
  const { data: details, failed } = useApi<Details>(`/api/coins/${id}`);
  const history = useApi<Point[]>(`/api/coins/${id}?range=${range}`);

  // The page already knows most coins, so the window is never empty while the details load.
  const coin = market.coins.find((other) => other.id === id) ?? market.trending.find((other) => other.id === id) ?? details;
  const chosen = favorites.includes(id);
  const facts = details && [
    ["Crypto Market Rank", details.rank ? `Rank #${details.rank}` : "Not ranked"],
    ["Market Cap", write(details.marketCap, true)],
    ["Circulating Supply", `${amount(details.supply, true)} ${details.symbol}`],
    ["24 Hour High", write(details.high24h)],
    ["24 Hour Low", write(details.low24h)],
  ];

  return (
    <>
      <Modal.Header>
        <Modal.Heading className="text-xl font-bold">{coin?.name ?? (failed ? "Coin not found" : "Loading…")}</Modal.Heading>
      </Modal.Header>
      <Modal.Body className="space-y-6 p-1 text-base text-foreground">
        <section aria-label="Price history" className="rounded-lg bg-surface-secondary p-4">
          <ToggleButtonGroup fullWidth size="sm" aria-label="Period" selectionMode="single" disallowEmptySelection selectedKeys={[range]} onSelectionChange={(keys) => setRange([...keys][0] as Range)}>
            {Object.keys(RANGES).map((name) => (
              <ToggleButton key={name} id={name}>
                {name}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
          <div className="mt-10">
            {history.data ? (
              <PriceChart points={history.data} write={write} label={`Price of ${coin?.name ?? id} over ${range}`} className="h-44" />
            ) : history.failed ? (
              <p className="flex h-54 items-center justify-center text-center text-muted">The chart is unavailable. Try again in a minute.</p>
            ) : (
              <Skeleton className="h-54 rounded-lg" />
            )}
          </div>
        </section>

        {coin && (
          <p className="flex items-center justify-between gap-3 text-lg font-bold">
            <span className="flex items-center gap-2">
              <CoinIcon coin={coin} className="size-6" />
              {coin.name} ({coin.symbol}/{currency})
            </span>
            {write(coin.price)}
          </p>
        )}

        {facts ? (
          <dl className="space-y-3">
            {facts.map(([name, value]) => (
              <div key={name} className="flex justify-between gap-4">
                <dt className="text-muted">{name}</dt>
                <dd className="text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        ) : failed ? (
          <p className="text-muted">More details are unavailable right now.</p>
        ) : (
          <Skeleton className="h-44 rounded-lg" />
        )}

        {details?.description && (
          <section>
            <h3 className="text-xl font-bold">Description</h3>
            <p className="mt-3 leading-relaxed text-muted">{details.description}</p>
          </section>
        )}
      </Modal.Body>
      {coin && (
        <Modal.Footer>
          <Button fullWidth aria-pressed={chosen} className="h-12 bg-brand-soft text-base text-brand-text" onPress={() => toggle(id)}>
            <Star className={chosen ? "fill-current" : ""} />
            {chosen ? "In your favorites" : "Add to favorite"}
          </Button>
        </Modal.Footer>
      )}
    </>
  );
}
