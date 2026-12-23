"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { Download } from "lucide-react";
import { DataTable } from "@/components/ui/DataTable";
import { Filter } from "@/components/ui/Filter";
import { Pages } from "@/components/ui/Pages";
import { Panel } from "@/components/ui/Panel";
import { SearchBox } from "@/components/ui/SearchBox";
import { useDates } from "@/lib/demo/dates";
import { useSay } from "@/lib/demo/say";
import type { Transaction, TransactionKind } from "@/lib/demo/types";
import { useAccount } from "@/lib/account/store";
import { count } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";
import { csv, download } from "@/lib/download";
import { ActivityWindow } from "./ActivityWindow";
import { columns } from "./columns";
import { Totals } from "./Totals";

const ROWS = 10;

export function Activities() {
  const { lang, t } = useText();
  const { say } = useSay();
  const { longDate } = useDates();
  const texts = t.activities;
  const { transactions } = useAccount();
  const [kind, setKind] = useState<TransactionKind | "all">("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<Transaction | null>(null);

  const words = search.trim().toLowerCase();
  const found = transactions.filter(
    (item) =>
      (kind === "all" || item.kind === kind) &&
      `${say(item.label)} ${t.categories[item.category]}`.toLowerCase().includes(words),
  );
  const save = () =>
    download(
      texts.file,
      csv([
        [texts.date, texts.activity, texts.category, texts.method, texts.amountInDollars],
        ...found.map(({ date, label, category, method, amount }) => [
          date,
          say(label),
          t.categories[category],
          t.methods[method],
          amount,
        ]),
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
        <Filter label={texts.kind} options={texts.kinds} value={kind} onChange={from(setKind)} />
        <SearchBox label={texts.search} value={search} onChange={from(setSearch)} />
      </div>
      <Panel
        title={count(found.length, texts, lang)}
        action={
          <Button variant="outline" isDisabled={found.length === 0} onPress={save}>
            <Download />
            {texts.download}
          </Button>
        }
      >
        <DataTable
          label={texts.list}
          columns={columns(t, say, longDate)}
          items={found.slice((page - 1) * ROWS, page * ROWS)}
          emptyText={texts.empty}
          onOpen={setOpen}
        />
        <Pages page={page} pages={Math.ceil(found.length / ROWS)} onChange={setPage} />
      </Panel>
      <ActivityWindow activity={open} onClose={() => setOpen(null)} />
    </>
  );
}
