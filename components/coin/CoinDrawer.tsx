"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { Button, Drawer, Skeleton, ToggleButton, ToggleButtonGroup } from "@heroui/react";
import { ExternalLink, Plus } from "lucide-react";
import { PriceChart } from "@/components/charts/PriceChart";
import { HoldingModal } from "@/components/portfolio/HoldingModal";
import { useApi } from "@/lib/api";
import { useMoney } from "@/lib/currency";
import { amount } from "@/lib/format";
import { RANGES, type CoinDetails, type Market, type Point, type Range } from "@/lib/types";
import { Change } from "./Change";
import { CoinIcon } from "./CoinIcon";
import { FavoriteButton } from "./FavoriteButton";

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

const phone = "(max-width: 767px)";
const useIsPhone = () =>
  useSyncExternalStore(
    (listener) => {
      const query = matchMedia(phone);
      query.addEventListener("change", listener);
      return () => query.removeEventListener("change", listener);
    },
    () => matchMedia(phone).matches,
    () => false,
  );

export function CoinDrawer({ id, market, onClose }: { id: string | null; market: Market; onClose: () => void }) {
  const isPhone = useIsPhone();
  // Keeps showing the coin while the drawer slides out.
  const [shown, setShown] = useState(id);
  if (id && id !== shown) setShown(id);
  return (
    <Drawer.Backdrop isOpen={id !== null} onOpenChange={(open) => !open && onClose()}>
      <Drawer.Content placement={isPhone ? "bottom" : "right"}>
        <Drawer.Dialog className="md:w-[34rem] md:max-w-[34rem]">
          {isPhone && <Drawer.Handle />}
          <Drawer.CloseTrigger />
          {shown && <CoinPanel key={shown} id={shown} market={market} />}
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  );
}

function CoinPanel({ id, market }: { id: string; market: Market }) {
  const write = useMoney(market.rates);
  const [range, setRange] = useState<Range>("7D");
  const [adding, setAdding] = useState(false);
  const { data: details, failed } = useApi<CoinDetails>(`/api/coins/${id}`);
  const history = useApi<Point[]>(`/api/coins/${id}?range=${range}`);

  // The list already knows most coins, so the panel is never empty while the details load.
  const listed = market.coins.find((coin) => coin.id === id);
  const coin = listed ?? market.trending.find((other) => other.id === id) ?? details;
  const first = history.data?.[0]?.[1];
  const last = history.data?.at(-1)?.[1];

  return (
    <>
      <Drawer.Header>
        <Drawer.Heading className="flex items-center gap-3">
          {coin ? (
            <>
              <CoinIcon coin={coin} className="size-10" />
              <span className="wide text-2xl font-bold">{coin.name}</span>
              <span className="text-base font-medium text-muted">{coin.symbol}</span>
            </>
          ) : (
            <span className="text-2xl font-bold">{failed ? "Coin not found" : "Loading…"}</span>
          )}
        </Drawer.Heading>
      </Drawer.Header>
      <Drawer.Body className="space-y-8 pt-2">
        {coin && (
          <p className="flex flex-wrap items-baseline gap-x-3">
            <span className="wide text-4xl font-bold text-foreground">{write(coin.price)}</span>
            <Change value={coin.change24h} className="text-lg" />
            <span className="text-muted">today</span>
          </p>
        )}

        <section aria-label="Price history">
          <div className="mb-12 flex items-center justify-between gap-4">
            <ToggleButtonGroup size="sm" aria-label="Period" selectionMode="single" disallowEmptySelection selectedKeys={[range]} onSelectionChange={(keys) => setRange([...keys][0] as Range)}>
              {Object.keys(RANGES).map((name) => (
                <ToggleButton key={name} id={name}>
                  {name}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
            {first && last ? <Change value={(last / first - 1) * 100} /> : null}
          </div>
          {history.data ? (
            <PriceChart points={history.data} write={write} label={`Price of ${coin?.name ?? id} over ${range}`} />
          ) : history.failed ? (
            <p className="flex h-[17.5rem] items-center justify-center rounded-xl bg-default text-muted">The price history is unavailable. Try again in a minute.</p>
          ) : (
            <Skeleton className="h-[17.5rem] rounded-xl" />
          )}
        </section>

        {details ? <Facts details={details} write={write} /> : failed ? <p className="text-muted">More details are unavailable right now.</p> : <Skeleton className="h-64 rounded-xl" />}
      </Drawer.Body>
      {coin && (
        <Drawer.Footer className="gap-3">
          <FavoriteButton coin={coin} withText />
          {listed && (
            <Button onPress={() => setAdding(true)}>
              <Plus />
              Add to portfolio
            </Button>
          )}
        </Drawer.Footer>
      )}
      {listed && <HoldingModal market={market} coinId={id} isOpen={adding} onClose={() => setAdding(false)} />}
    </>
  );
}

function Facts({ details: d, write }: { details: CoinDetails; write: (dollars: number, short?: boolean) => string }) {
  const place = d.high24h > d.low24h ? Math.min(1, Math.max(0, (d.price - d.low24h) / (d.high24h - d.low24h))) : 0.5;
  const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" }).format(new Date(d.recordDate));
  const facts = [
    ["Rank", d.rank ? `#${d.rank}` : "Not ranked"],
    ["Total value", write(d.marketCap, true)],
    ["Traded in 24 h", write(d.volume, true)],
    ["Coins in circulation", `${amount(d.supply, true)}${d.maxSupply ? ` of ${amount(d.maxSupply, true)}` : ""}`],
    ["Highest price ever", `${write(d.record)}, ${date}`],
  ];
  return (
    <>
      <section aria-label="Lowest and highest price in 24 hours">
        <div aria-hidden="true" className="relative h-2 rounded-full bg-default">
          <div className="absolute -inset-y-1 w-1 -translate-x-1/2 rounded-full bg-foreground ring-2 ring-overlay" style={{ left: `${1 + place * 98}%` }} />
        </div>
        <dl className="mt-3 flex justify-between text-sm">
          <div>
            <dt className="text-muted">Lowest in 24 h</dt>
            <dd className="font-semibold text-foreground">{write(d.low24h)}</dd>
          </div>
          <div className="text-right">
            <dt className="text-muted">Highest in 24 h</dt>
            <dd className="font-semibold text-foreground">{write(d.high24h)}</dd>
          </div>
        </dl>
      </section>
      <dl>
        {facts.map(([name, value]) => (
          <div key={name} className="flex justify-between gap-6 border-t border-separator py-3 last:border-b">
            <dt className="text-muted">{name}</dt>
            <dd className="text-right font-semibold text-foreground">{value}</dd>
          </div>
        ))}
      </dl>
      {(d.description || d.website) && (
        <section aria-label={`About ${d.name}`} className="space-y-3 pb-2">
          {d.description && <p className="leading-relaxed text-pretty text-foreground">{d.description}</p>}
          {d.website && (
            <a href={d.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-up underline-offset-4 hover:underline">
              Visit {new URL(d.website).hostname.replace("www.", "")}
              <ExternalLink aria-hidden="true" className="size-4" />
            </a>
          )}
        </section>
      )}
    </>
  );
}
