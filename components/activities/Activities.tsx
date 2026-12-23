"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { Download } from "lucide-react";
import { DataTable } from "@/components/ui/DataTable";
import { Facts } from "@/components/ui/Facts";
import { Filter } from "@/components/ui/Filter";
import { Money } from "@/components/ui/Money";
import { Pages } from "@/components/ui/Pages";
import { Panel } from "@/components/ui/Panel";
import { SearchBox } from "@/components/ui/SearchBox";
import { Window } from "@/components/ui/Window";
import { fullDate } from "@/lib/demo/dates";
import type { Transaction, TransactionKind } from "@/lib/demo/types";
import { useDemo } from "@/lib/demo/use-demo";
import { csv, download } from "@/lib/download";
import { COLUMNS } from "./columns";
import { Totals } from "./Totals";

const KINDS: Record<TransactionKind | "all", string> = {
  all: "All",
  deposit: "Received",
  withdrawal: "Withdrawals",
  card: "Card",
  bill: "Bills",
  trade: "Trades",
};
const ROWS = 10;

export function Activities() {
  const [{ transactions }] = useDemo();
  const [kind, setKind] = useState<keyof typeof KINDS>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<Transaction | null>(null);

  const words = search.trim().toLowerCase();
  const found = transactions.filter(
    (item) =>
      (kind === "all" || item.kind === kind) &&
      `${item.label} ${item.category}`.toLowerCase().includes(words),
  );
  const save = () =>
    download(
      "tokena-activities.csv",
      csv([
        ["Date", "Activity", "Category", "Method", "Amount in USD"],
        ...found.map(({ date, label, category, method, amount }) => [date, label, category, method, amount]),
      ]),
    );
  const from =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      set(value);
      setPage(1);
    };

  return (
    <>
      <Totals transactions={transactions} />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Filter label="Kind of activity" options={KINDS} value={kind} onChange={from(setKind)} />
        <SearchBox label="Search activity" value={search} onChange={from(setSearch)} />
      </div>
      <Panel
        title={`${found.length} activities`}
        action={
          <Button variant="outline" isDisabled={found.length === 0} onPress={save}>
            <Download />
            Download CSV
          </Button>
        }
      >
        <DataTable
          label="Activities"
          columns={COLUMNS}
          items={found.slice((page - 1) * ROWS, page * ROWS)}
          emptyText="No activity matches."
          onOpen={setOpen}
        />
        <Pages page={page} pages={Math.ceil(found.length / ROWS)} onChange={setPage} />
      </Panel>
      <Window title={open?.label ?? ""} isOpen={open !== null} onClose={() => setOpen(null)}>
        {open && (
          <Facts
            facts={[
              ["Amount", <Money key="amount" amount={open.amount} />],
              ["Date", fullDate(open.date)],
              ["Category", open.category],
              ["Method", open.method],
              ["Status", "Completed"],
              ["Reference", open.id.toUpperCase()],
            ]}
          />
        )}
      </Window>
    </>
  );
}
