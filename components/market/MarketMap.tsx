"use client";

import { useMemo } from "react";
import { Tooltip } from "@heroui/react";
import { Button as PlainButton } from "react-aria-components";
import { Sparkline } from "@/components/charts/Sparkline";
import { useMoney } from "@/lib/currency";
import { direction, percent } from "@/lib/format";
import { treemap } from "@/lib/treemap";
import type { Coin, Market } from "@/lib/types";

const COINS = 40;
/** Width divided by height. Must match the aspect classes below. */
const LAYOUTS = [
  { ratio: 2.4, className: "aspect-[2.4] max-md:hidden" },
  { ratio: 0.72, className: "aspect-[0.72] md:hidden" },
];

/** From -3 (down 5% or more) to 3 (up 5% or more), 0 when almost nothing moved. */
function strength(change: number) {
  const size = Math.abs(change);
  const level = size < 0.25 ? 0 : size < 2 ? 1 : size < 5 ? 2 : 3;
  return change < 0 ? -level : level;
}
const colorOf = (level: number) => (level === 0 ? "--map-0" : `--map-${level > 0 ? "up" : "down"}-${Math.abs(level)}`);
const paint = (level: number) => ({ background: `var(${colorOf(level)})`, color: `var(${colorOf(level)}-ink)` });

/** Every coin as a tile: its size is its share of the market, its colour is its change today. */
export function MarketMap({ market, onOpen }: { market: Market; onOpen: (id: string) => void }) {
  const write = useMoney(market.rates);
  const maps = useMemo(() => LAYOUTS.map((layout) => ({ ...layout, tiles: treemap(market.coins.slice(0, COINS), (coin) => coin.marketCap, layout.ratio) })), [market.coins]);
  return (
    <section aria-label={`Map of the ${COINS} largest coins`} className="mt-8 md:mt-10">
      {maps.map(({ ratio, className, tiles }) => (
        <div key={ratio} className={`relative -m-px ${className}`}>
          {tiles.map(({ item: coin, x, y, width, height }) => (
            <div key={coin.id} className="absolute" style={{ left: `${x}%`, top: `${y}%`, width: `${width}%`, height: `${height}%` }}>
              <MapTile coin={coin} big={width * height > 1500} write={write} onOpen={onOpen} />
            </div>
          ))}
        </div>
      ))}
      <Scale />
    </section>
  );
}

function MapTile({ coin, big, write, onOpen }: { coin: Coin; big: boolean; write: (dollars: number, short?: boolean) => string; onOpen: (id: string) => void }) {
  const way = direction(coin.change24h);
  const change = way === "flat" ? percent(0) : `${way === "up" ? "+" : "−"}${percent(coin.change24h)}`;
  return (
    <Tooltip delay={150} closeDelay={0}>
      <PlainButton className="map-tile cursor-pointer" style={paint(strength(coin.change24h))} aria-label={`${coin.name}, ${write(coin.price)}, ${way} ${percent(coin.change24h)} today`} onPress={() => onOpen(coin.id)}>
        {big && <Sparkline prices={coin.week} change={0} color="currentColor" className="absolute inset-x-0 bottom-[8%] h-[42%] w-full opacity-60" />}
        <span className="map-label">
          <span className={big ? "wide text-2xl font-bold md:text-4xl" : "truncate font-bold"}>{big ? coin.name : coin.symbol}</span>
          <span className={`map-change ${big ? "mt-1 text-lg font-medium md:text-2xl" : "font-medium"}`}>
            {big ? `${write(coin.price)}, ${change}` : change}
          </span>
        </span>
      </PlainButton>
      <Tooltip.Content>
        <span className="font-semibold">{write(coin.price)}</span> {coin.name}, {change}
        <br />
        <span className="text-muted">{write(coin.marketCap, true)} in total</span>
      </Tooltip.Content>
    </Tooltip>
  );
}

/** What the colours mean. */
function Scale() {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-sm text-muted">
      <p>The bigger the tile, the more the coin is worth in total.</p>
      <p className="flex items-center gap-2">
        <span>−5% or more</span>
        <span aria-hidden="true" className="flex gap-0.5">
          {[-3, -2, -1, 0, 1, 2, 3].map((level) => (
            <span key={level} className="h-3 w-6 first:rounded-l last:rounded-r" style={paint(level)} />
          ))}
        </span>
        <span>+5% or more</span>
      </p>
    </div>
  );
}
