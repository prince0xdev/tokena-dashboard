"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Table, type SortDescriptor } from "@heroui/react";
import { Empty } from "@/components/ui/Empty";
import { Pages } from "@/components/ui/Pages";
import { useMoney } from "@/lib/currency";
import type { Coin } from "@/lib/types";
import { COLUMNS } from "./columns";
import { FIRST_ORDER, SortMenu } from "./SortMenu";

const ROWS = 10;

function sortCoins(coins: Coin[], { column, direction }: SortDescriptor) {
  const way = direction === "ascending" ? 1 : -1;
  const key = column as "name" | "rank";
  return [...coins].sort((a, b) => way * (key === "name" ? a.name.localeCompare(b.name) : a[key] - b[key]));
}

interface Props {
  coins: Coin[];
  emptyText: string;
  onOpen: (id: string) => void;
}

export function MarketTable({ coins, emptyText, onOpen }: Props) {
  const write = useMoney();
  const { t } = useTranslation();
  const [sort, setSort] = useState<SortDescriptor>(FIRST_ORDER);
  const [page, setPage] = useState(1);
  const changeSort = (next: SortDescriptor) => {
    setSort(next);
    setPage(1);
  };
  const rows = sortCoins(coins, sort).slice((page - 1) * ROWS, page * ROWS);

  return (
    <section aria-labelledby="market" className="overflow-hidden rounded-lg border border-border">
      <div className="mb-2 flex items-center justify-between p-4">
        <h2 id="market" className="text-lg font-bold">
          {t("dashboard.market")}
        </h2>
        <SortMenu onSort={changeSort} />
      </div>
      {rows.length === 0 ? (
        <Empty>{emptyText}</Empty>
      ) : (
        <Table variant="secondary">
          <Table.ScrollContainer>
            <Table.Content
              aria-labelledby="market"
              className="min-w-[62rem]"
              sortDescriptor={sort}
              onSortChange={changeSort}
              onRowAction={(id) => onOpen(String(id))}
            >
              <Table.Header>
                {COLUMNS.map(({ id, className = "", fixedOrder }) => (
                  <Table.Column
                    key={id}
                    id={id}
                    isRowHeader={id === "name"}
                    allowsSorting={!fixedOrder}
                    className={`h-12 rounded-none! text-base font-bold text-foreground ${className}`}
                  >
                    {({ sortDirection }) =>
                      fixedOrder ? (
                        t(`dashboard.columns.${id}`)
                      ) : (
                        <Table.SortableColumnHeader sortDirection={sortDirection}>
                          {t(`dashboard.columns.${id}`)}
                        </Table.SortableColumnHeader>
                      )
                    }
                  </Table.Column>
                ))}
              </Table.Header>
              <Table.Body>
                {rows.map((coin) => (
                  <Table.Row key={coin.id} id={coin.id} className="h-16 cursor-pointer text-base text-muted">
                    {COLUMNS.map(({ id, cell }) => (
                      <Table.Cell key={id}>{cell(coin, write)}</Table.Cell>
                    ))}
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      )}
      <Pages page={page} pages={Math.ceil(coins.length / ROWS)} onChange={setPage} />
    </section>
  );
}
