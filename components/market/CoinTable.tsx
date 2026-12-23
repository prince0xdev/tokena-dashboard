"use client";

import { useMemo, useState } from "react";
import { Button, SearchField, Table, ToggleButton, ToggleButtonGroup, type SortDescriptor } from "@heroui/react";
import { Change } from "@/components/coin/Change";
import { CoinIcon } from "@/components/coin/CoinIcon";
import { FavoriteButton } from "@/components/coin/FavoriteButton";
import { Sparkline } from "@/components/charts/Sparkline";
import { useMoney } from "@/lib/currency";
import { useFavorites } from "@/lib/storage";
import type { Coin, Market } from "@/lib/types";

const FILTERS = { all: "All", favorites: "Favorites", up: "Going up", down: "Going down" };
type Filter = keyof typeof FILTERS;
const FIRST_ROWS = 20;

/** Columns in order. `hide` leaves the column out on small screens. */
const COLUMNS: { id: keyof Coin | "favorite"; name: string; sort?: boolean; hide?: string; right?: boolean }[] = [
  { id: "favorite", name: "Favorite" },
  { id: "rank", name: "#", sort: true, hide: "max-md:hidden" },
  { id: "name", name: "Coin", sort: true },
  { id: "price", name: "Price", sort: true, right: true },
  { id: "change24h", name: "24 h", sort: true, right: true, hide: "max-sm:hidden" },
  { id: "change7d", name: "7 days", sort: true, right: true, hide: "max-md:hidden" },
  { id: "marketCap", name: "Total value", sort: true, right: true, hide: "max-lg:hidden" },
  { id: "volume", name: "Traded in 24 h", sort: true, right: true, hide: "max-lg:hidden" },
  { id: "week", name: "Last 7 days", right: true, hide: "max-md:hidden" },
];
const HIDE = Object.fromEntries(COLUMNS.map(({ id, hide }) => [id, hide ?? ""]));

export function CoinTable({ market, onOpen }: { market: Market; onOpen: (id: string) => void }) {
  const write = useMoney(market.rates);
  const { favorites } = useFavorites();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<SortDescriptor>({ column: "rank", direction: "ascending" });
  const [showAll, setShowAll] = useState(false);

  const found = useMemo(() => {
    const words = search.trim().toLowerCase();
    const column = sort.column as "name" | "rank" | "price";
    const way = sort.direction === "ascending" ? 1 : -1;
    return market.coins
      .filter((coin) => !words || coin.name.toLowerCase().includes(words) || coin.symbol.toLowerCase().includes(words))
      .filter((coin) => filter === "all" || (filter === "favorites" ? favorites.includes(coin.id) : filter === "up" ? coin.change24h >= 0.05 : coin.change24h <= -0.05))
      .sort((a, b) => way * (column === "name" ? a.name.localeCompare(b.name) : a[column] - b[column]));
  }, [market.coins, search, filter, favorites, sort]);
  const rows = showAll ? found : found.slice(0, FIRST_ROWS);

  return (
    <section aria-labelledby="coins" className="mt-16">
      <h2 id="coins" className="wide text-2xl font-bold md:text-3xl">
        The {market.coins.length} largest coins
      </h2>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <SearchField aria-label="Search a coin" value={search} onChange={setSearch} className="w-full sm:w-72">
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="Bitcoin, SOL…" />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
        <ToggleButtonGroup aria-label="Show" selectionMode="single" disallowEmptySelection selectedKeys={[filter]} onSelectionChange={(keys) => setFilter([...keys][0] as Filter)} className="max-sm:w-full">
          {Object.entries(FILTERS).map(([id, name]) => (
            <ToggleButton key={id} id={id} className="max-sm:flex-1 max-sm:px-2 max-sm:text-sm">
              {name}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </div>

      {rows.length === 0 ? (
        <p className="mt-6 rounded-2xl bg-surface p-10 text-center text-muted">
          {filter === "favorites" && !search ? "No favorites yet. Press the star next to a coin to keep it here." : "No coin matches. Try another name, or show all coins."}
        </p>
      ) : (
        <Table className="mt-5">
          <Table.ScrollContainer>
            <Table.Content aria-label="Coins" sortDescriptor={sort} onSortChange={setSort} onRowAction={(id) => onOpen(String(id))}>
              <Table.Header>
                {COLUMNS.map(({ id, name, sort: sortable, hide, right }) => (
                  <Table.Column key={id} id={id} isRowHeader={id === "name"} allowsSorting={sortable} className={`${hide ?? ""} ${right ? "text-right" : ""} ${id === "favorite" ? "w-12 max-sm:px-1" : ""}`}>
                    {({ sortDirection }) =>
                      sortable ? (
                        <Table.SortableColumnHeader sortDirection={sortDirection} className={right ? "justify-end" : ""}>
                          {name}
                        </Table.SortableColumnHeader>
                      ) : (
                        <span className={id === "favorite" ? "sr-only" : ""}>{name}</span>
                      )
                    }
                  </Table.Column>
                ))}
              </Table.Header>
              <Table.Body>
                {rows.map((coin) => (
                  <Table.Row key={coin.id} id={coin.id} className="cursor-pointer">
                    <Table.Cell className="pr-0 max-sm:pl-1">
                      <FavoriteButton coin={coin} />
                    </Table.Cell>
                    <Table.Cell className={`${HIDE.rank} text-muted`}>{coin.rank}</Table.Cell>
                    <Table.Cell>
                      <span className="flex items-center gap-3">
                        <CoinIcon coin={coin} />
                        <span className="flex min-w-0 flex-col leading-tight">
                          <span className="max-w-32 truncate font-semibold sm:max-w-52">{coin.name}</span>
                          <span className="text-sm text-muted">{coin.symbol}</span>
                        </span>
                      </span>
                    </Table.Cell>
                    <Table.Cell className="text-right font-medium">
                      {write(coin.price)}
                      <span className="mt-0.5 block text-sm sm:hidden">
                        <Change value={coin.change24h} />
                      </span>
                    </Table.Cell>
                    <Table.Cell className={`${HIDE.change24h} text-right`}>
                      <Change value={coin.change24h} />
                    </Table.Cell>
                    <Table.Cell className={`${HIDE.change7d} text-right`}>
                      <Change value={coin.change7d} />
                    </Table.Cell>
                    <Table.Cell className={`${HIDE.marketCap} text-right`}>{write(coin.marketCap, true)}</Table.Cell>
                    <Table.Cell className={`${HIDE.volume} text-right`}>{write(coin.volume, true)}</Table.Cell>
                    <Table.Cell className={HIDE.week}>
                      <Sparkline prices={coin.week} change={coin.change7d} className="ml-auto h-9 w-28" />
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      )}
      {found.length > rows.length && (
        <Button variant="secondary" size="lg" className="mx-auto mt-6 flex" onPress={() => setShowAll(true)}>
          Show all {found.length} coins
        </Button>
      )}
    </section>
  );
}
