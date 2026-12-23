"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { DataTable } from "@/components/ui/DataTable";
import { Filter } from "@/components/ui/Filter";
import { Pages } from "@/components/ui/Pages";
import { Panel } from "@/components/ui/Panel";
import { SearchBox } from "@/components/ui/SearchBox";
import { useDates } from "@/lib/demo/dates";
import { useSay } from "@/lib/demo/say";
import type { Transaction, TransactionKind } from "@/lib/demo/types";
import { csv, download } from "@/lib/download";
import { useLang } from "@/lib/i18n/use-lang";
import { useAccount } from "@/lib/stores/account";
import { ActivityWindow } from "./ActivityWindow";
import { columns } from "./columns";
import { Totals } from "./Totals";

const ROWS = 10;
const COLUMNS = ["date", "activity", "category", "method", "amountInDollars"] as const;

export function Activities() {
  const { t } = useTranslation();
  const lang = useLang();
  const { say } = useSay();
  const { longDate } = useDates();

  const { transactions } = useAccount();
  const [kind, setKind] = useState<TransactionKind | "all">("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<Transaction | null>(null);

  const words = search.trim().toLowerCase();
  const found = transactions.filter(
    (item) =>
      (kind === "all" || item.kind === kind) &&
      `${say(item.label)} ${t(`categories.${item.category}`)}`.toLowerCase().includes(words),
  );
  const save = () =>
    download(
      t("activities.file"),
      csv([
        COLUMNS.map((column) => t(`activities.${column}`)),
        ...found.map(({ date, label, category, method, amount }) => [
          date,
          say(label),
          t(`categories.${category}`),
          t(`methods.${method}`),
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
        <Filter
          label={t("activities.kind")}
          options={t("activities.kinds", { returnObjects: true })}
          value={kind}
          onChange={from(setKind)}
        />
        <SearchBox label={t("activities.search")} value={search} onChange={from(setSearch)} />
      </div>
      <Panel
        title={t("activities.count", { count: found.length })}
        action={
          <Button variant="outline" isDisabled={found.length === 0} onPress={save}>
            <Download />
            {t("activities.download")}
          </Button>
        }
      >
        <DataTable
          label={t("activities.list")}
          columns={columns(t, say, longDate)}
          items={found.slice((page - 1) * ROWS, page * ROWS)}
          emptyText={transactions.length ? t("activities.empty") : t("activities.none")}
          onOpen={setOpen}
        />
        <Pages page={page} pages={Math.ceil(found.length / ROWS)} onChange={setPage} />
      </Panel>
      <ActivityWindow activity={open} onClose={() => setOpen(null)} />
    </>
  );
}
