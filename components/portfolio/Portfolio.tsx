"use client";

import { useMemo, useState } from "react";
import { Button, Skeleton, Table } from "@heroui/react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Change } from "@/components/coin/Change";
import { CoinDrawer, useOpenCoin } from "@/components/coin/CoinDrawer";
import { CoinIcon } from "@/components/coin/CoinIcon";
import { PriceChart } from "@/components/charts/PriceChart";
import { SavedPricesNotice } from "@/components/market/SavedPricesNotice";
import { useMoney } from "@/lib/currency";
import { amount, percent } from "@/lib/format";
import { useHoldings, useMounted, type Holdings } from "@/lib/storage";
import type { Coin, Market, Point } from "@/lib/types";
import { HoldingModal } from "./HoldingModal";

const EXAMPLE: Holdings = { bitcoin: 0.05, ethereum: 0.8, solana: 12, chainlink: 40 };
const WEEK = 7 * 86_400_000;

interface Line {
  coin: Coin;
  quantity: number;
  value: number;
}

/** What the portfolio was worth over the last 7 days, if nothing was bought or sold. */
function weekOf(lines: Line[], end: number): Point[] {
  const charts = lines.filter(({ coin }) => coin.week.length > 1);
  const count = Math.min(...charts.map(({ coin }) => coin.week.length));
  if (!Number.isFinite(count)) return [];
  return Array.from({ length: count }, (_, i) => [end - WEEK + (i / (count - 1)) * WEEK, charts.reduce((sum, { coin, quantity }) => sum + quantity * coin.week[coin.week.length - count + i], 0)]);
}

export function Portfolio({ market }: { market: Market }) {
  const write = useMoney(market.rates);
  const mounted = useMounted();
  const [holdings, setHoldings] = useHoldings();
  const [openCoin, setOpenCoin] = useOpenCoin();
  const [editing, setEditing] = useState<string | "new" | null>(null);

  const lines = useMemo(
    () =>
      market.coins
        .filter((coin) => holdings[coin.id] > 0)
        .map((coin) => ({ coin, quantity: holdings[coin.id], value: coin.price * holdings[coin.id] }))
        .sort((a, b) => b.value - a.value),
    [market.coins, holdings],
  );
  const total = lines.reduce((sum, { value }) => sum + value, 0);
  const yesterday = lines.reduce((sum, { coin, value }) => sum + value / (1 + coin.change24h / 100), 0);
  const gain = total - yesterday;
  const week = useMemo(() => weekOf(lines, market.updatedAt), [lines, market.updatedAt]);

  const remove = (id: string) => setHoldings((list) => Object.fromEntries(Object.entries(list).filter(([other]) => other !== id)));

  return (
    <div className="page pt-6 md:pt-10">
      {!market.live && <SavedPricesNotice date={market.updatedAt} />}
      {!mounted ? (
        <Skeleton className="h-96 rounded-2xl" />
      ) : lines.length === 0 ? (
        <div className="max-w-2xl py-10 md:py-20">
          <h1 className="wide text-4xl leading-[1.02] font-bold text-balance md:text-6xl">Follow what your coins are worth</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">Add the coins you own to see their total value and how it moves. The list stays in this browser: no account, nothing sent to a server.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" onPress={() => setEditing("new")}>
              <Plus />
              Add a coin
            </Button>
            <Button size="lg" variant="secondary" onPress={() => setHoldings(() => EXAMPLE)}>
              Try with an example
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h1 className="text-lg font-medium text-muted">Your portfolio</h1>
              <p className="wide mt-1 text-5xl font-bold md:text-7xl">{write(total)}</p>
              <p className="mt-3 flex flex-wrap items-center gap-x-2 text-lg">
                <Change value={(gain / yesterday) * 100} />
                <span className="text-muted">
                  {gain >= 0 ? "gained" : "lost"} {write(Math.abs(gain))} since yesterday
                </span>
              </p>
            </div>
            <Button size="lg" onPress={() => setEditing("new")}>
              <Plus />
              Add a coin
            </Button>
          </div>

          {week.length > 1 && (
            <section aria-labelledby="week" className="mt-10 rounded-2xl bg-surface p-5 md:p-8">
              <h2 id="week" className="mb-12 font-semibold">
                These coins over the last 7 days
              </h2>
              <PriceChart points={week} write={write} label="Value of your portfolio over 7 days" className="h-56 md:h-72" />
            </section>
          )}

          <section aria-labelledby="holdings" className="mt-14">
            <h2 id="holdings" className="wide text-2xl font-bold md:text-3xl">
              What you own
            </h2>
            <Table className="mt-5">
              <Table.ScrollContainer>
                <Table.Content aria-label="Coins you own" onRowAction={(id) => setOpenCoin(String(id))}>
                  <Table.Header>
                    <Table.Column isRowHeader>Coin</Table.Column>
                    <Table.Column className="max-md:hidden">Price</Table.Column>
                    <Table.Column className="max-sm:hidden">24 h</Table.Column>
                    <Table.Column className="w-1/4 max-lg:hidden">Share</Table.Column>
                    <Table.Column className="text-right">Value</Table.Column>
                    <Table.Column className="w-24">
                      <span className="sr-only">Actions</span>
                    </Table.Column>
                  </Table.Header>
                  <Table.Body>
                    {lines.map(({ coin, quantity, value }) => (
                      <Table.Row key={coin.id} id={coin.id} className="cursor-pointer">
                        <Table.Cell>
                          <span className="flex items-center gap-3">
                            <CoinIcon coin={coin} />
                            <span className="flex flex-col leading-tight">
                              <span className="font-semibold">{coin.name}</span>
                              <span className="text-sm text-muted">
                                {amount(quantity)} {coin.symbol}
                              </span>
                            </span>
                          </span>
                        </Table.Cell>
                        <Table.Cell className=" max-md:hidden">{write(coin.price)}</Table.Cell>
                        <Table.Cell className="max-sm:hidden">
                          <Change value={coin.change24h} />
                        </Table.Cell>
                        <Table.Cell className="max-lg:hidden">
                          <span className="flex items-center gap-3">
                            <span aria-hidden="true" className="h-2 flex-1 overflow-hidden rounded-full bg-default">
                              <span className="block h-full rounded-full bg-accent" style={{ width: `${(value / total) * 100}%` }} />
                            </span>
                            <span className="w-12 text-right">{percent((value / total) * 100, 0)}</span>
                          </span>
                        </Table.Cell>
                        <Table.Cell className="text-right font-semibold">{write(value)}</Table.Cell>
                        <Table.Cell className="pl-0">
                          <span className="flex justify-end">
                            <Button isIconOnly size="sm" variant="ghost" aria-label={`Change the amount of ${coin.name}`} onPress={() => setEditing(coin.id)}>
                              <Pencil />
                            </Button>
                            <Button isIconOnly size="sm" variant="ghost" aria-label={`Remove ${coin.name}`} onPress={() => remove(coin.id)}>
                              <Trash2 />
                            </Button>
                          </span>
                        </Table.Cell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table.Content>
              </Table.ScrollContainer>
            </Table>
          </section>
        </>
      )}
      <HoldingModal market={market} coinId={editing === "new" ? undefined : (editing ?? undefined)} isOpen={editing !== null} onClose={() => setEditing(null)} />
      <CoinDrawer id={openCoin} market={market} onClose={() => setOpenCoin(null)} />
    </div>
  );
}
