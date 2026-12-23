"use client";

import { useState } from "react";
import { Button, Dropdown, Label, Pagination, Table, type SortDescriptor } from "@heroui/react";
import { EllipsisVertical } from "lucide-react";
import { Sparkline } from "@/components/charts/Sparkline";
import { useMoney } from "@/lib/currency";
import type { Coin, Rates } from "@/lib/types";
import { Change } from "./Change";
import { CoinIcon } from "./CoinIcon";

const ROWS = 10;

const COLUMNS: { id: keyof Coin; name: string; className?: string; fixedOrder?: boolean }[] = [
  { id: "rank", name: "#", className: "w-16" },
  { id: "name", name: "Coins" },
  { id: "price", name: "Price" },
  { id: "change24h", name: "24H" },
  { id: "volume", name: "24H Volume" },
  { id: "marketCap", name: "Market Cap" },
  { id: "week", name: "Latest 7 Days", className: "text-right", fixedOrder: true },
];

/** Orders offered by the menu at the top right. Pressing a column title sorts too. */
const ORDERS: { name: string; sort: SortDescriptor }[] = [
  { name: "Largest first", sort: { column: "rank", direction: "ascending" } },
  { name: "Biggest rise today", sort: { column: "change24h", direction: "descending" } },
  { name: "Biggest fall today", sort: { column: "change24h", direction: "ascending" } },
  { name: "Most traded today", sort: { column: "volume", direction: "descending" } },
];

interface Props {
  coins: Coin[];
  rates: Rates;
  emptyText: string;
  onOpen: (id: string) => void;
}

export function MarketTable({ coins, rates, emptyText, onOpen }: Props) {
  const write = useMoney(rates);
  const [sort, setSort] = useState<SortDescriptor>(ORDERS[0].sort);
  const [page, setPage] = useState(1);

  const changeSort = (next: SortDescriptor) => {
    setSort(next);
    setPage(1);
  };
  const column = sort.column as "name" | "rank";
  const way = sort.direction === "ascending" ? 1 : -1;
  const sorted = [...coins].sort((a, b) => way * (column === "name" ? a.name.localeCompare(b.name) : a[column] - b[column]));
  const rows = sorted.slice((page - 1) * ROWS, page * ROWS);
  const pages = Math.ceil(coins.length / ROWS);

  return (
    <section aria-labelledby="market" className="overflow-hidden rounded-lg border border-border">
      <div className="mb-2 flex items-center justify-between p-3">
        <h2 id="market" className="text-lg font-bold">
          Market
        </h2>
        <Dropdown>
          <Button isIconOnly variant="outline" aria-label="Sort the market">
            <EllipsisVertical />
          </Button>
          <Dropdown.Popover placement="bottom end">
            <Dropdown.Menu aria-label="Sort the market" onAction={(index) => changeSort(ORDERS[Number(index)].sort)}>
              {ORDERS.map(({ name }, i) => (
                <Dropdown.Item key={name} id={String(i)} textValue={name}>
                  <Label>{name}</Label>
                </Dropdown.Item>
              ))}
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown>
      </div>

      {rows.length === 0 ? (
        <p className="border-t border-border p-12 text-center text-muted">{emptyText}</p>
      ) : (
        <Table variant="secondary">
          <Table.ScrollContainer>
            <Table.Content aria-labelledby="market" className="min-w-[62rem]" sortDescriptor={sort} onSortChange={changeSort} onRowAction={(id) => onOpen(String(id))}>
              <Table.Header>
                {COLUMNS.map(({ id, name, className, fixedOrder }) => (
                  <Table.Column key={id} id={id} isRowHeader={id === "name"} allowsSorting={!fixedOrder} className={`h-12 rounded-none! text-base font-bold text-foreground ${className ?? ""}`}>
                    {({ sortDirection }) => (fixedOrder ? name : <Table.SortableColumnHeader sortDirection={sortDirection}>{name}</Table.SortableColumnHeader>)}
                  </Table.Column>
                ))}
              </Table.Header>
              <Table.Body>
                {rows.map((coin) => (
                  <Table.Row key={coin.id} id={coin.id} className="h-16 cursor-pointer text-base text-muted">
                    <Table.Cell>{coin.rank}</Table.Cell>
                    <Table.Cell>
                      <span className="flex items-center gap-3 text-foreground">
                        <CoinIcon coin={coin} />
                        {coin.name} - {coin.symbol}
                      </span>
                    </Table.Cell>
                    <Table.Cell>{write(coin.price)}</Table.Cell>
                    <Table.Cell>
                      <Change value={coin.change24h} />
                    </Table.Cell>
                    <Table.Cell>{write(Math.round(coin.volume)).replace(/\.00$/, "")}</Table.Cell>
                    <Table.Cell>{write(Math.round(coin.marketCap)).replace(/\.00$/, "")}</Table.Cell>
                    <Table.Cell>
                      <Sparkline prices={coin.week} change={coin.change7d} className="ml-auto h-10 w-28" />
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      )}

      {pages > 1 && <Pages page={page} pages={pages} onChange={setPage} />}
    </section>
  );
}

function Pages({ page, pages, onChange }: { page: number; pages: number; onChange: (page: number) => void }) {
  // Five page numbers around the current one.
  const first = Math.max(1, Math.min(page - 2, pages - 4));
  const numbers = Array.from({ length: Math.min(5, pages) }, (_, i) => first + i);
  return (
    <Pagination className="justify-center p-3">
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous aria-label="Previous page" isDisabled={page === 1} onPress={() => onChange(page - 1)}>
            <Pagination.PreviousIcon />
            <span className="max-sm:hidden">Previous</span>
          </Pagination.Previous>
        </Pagination.Item>
        {numbers.map((number) => (
          <Pagination.Item key={number}>
            <Pagination.Link isActive={number === page} aria-label={`Page ${number}`} onPress={() => onChange(number)}>
              {number}
            </Pagination.Link>
          </Pagination.Item>
        ))}
        <Pagination.Item>
          <Pagination.Next aria-label="Next page" isDisabled={page === pages} onPress={() => onChange(page + 1)}>
            <span className="max-sm:hidden">Next</span>
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
}
