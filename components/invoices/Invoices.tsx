"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { DataTable } from "@/components/ui/DataTable";
import { Filter } from "@/components/ui/Filter";
import { Panel } from "@/components/ui/Panel";
import { Stat } from "@/components/ui/Stat";
import { useMoney } from "@/lib/currency";
import { useDates } from "@/lib/demo/dates";
import { useSay } from "@/lib/demo/say";
import type { Invoice } from "@/lib/demo/types";
import { useAccount } from "@/lib/stores/account";
import type { Messages } from "@/messages";
import { columns, statusOf } from "./columns";
import { InvoiceWindow } from "./InvoiceWindow";
import { NewInvoice } from "./NewInvoice";

type Filters = Messages["invoices"]["filters"];
const total = (list: Invoice[]) => list.reduce((sum, { amount }) => sum + amount, 0);

export function Invoices() {
  const write = useMoney();
  const { t } = useTranslation();
  const { say } = useSay();
  const { longDate } = useDates();
  const { invoices } = useAccount();
  const [filter, setFilter] = useState<keyof Filters>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [isCreating, setCreating] = useState(false);

  const open = invoices.filter(({ paid }) => !paid);
  const late = open.filter((invoice) => statusOf(invoice).id === "late");
  const shown = {
    all: invoices,
    received: open.filter(({ way }) => way === "received"),
    sent: invoices.filter(({ way }) => way === "sent"),
    late,
    paid: invoices.filter(({ paid }) => paid),
  }[filter];

  return (
    <>
      <div className="grid gap-4 md:grid-cols-3">
        <Stat name={t("invoices.toPay")} value={write(total(open.filter(({ way }) => way === "received")))} />
        <Stat name={t("invoices.waiting")} value={write(total(open.filter(({ way }) => way === "sent")))} />
        <Stat name={t("invoices.late")} value={String(late.length)} />
      </div>
      <Filter
        label={t("invoices.label")}
        options={t("invoices.filters", { returnObjects: true })}
        value={filter}
        onChange={setFilter}
      />
      <Panel
        title={t(`invoices.filters.${filter}`)}
        action={
          <Button onPress={() => setCreating(true)}>
            <Plus />
            {t("invoices.create")}
          </Button>
        }
      >
        <DataTable
          label={t("invoices.label")}
          columns={columns(t, say, longDate)}
          items={shown}
          emptyText={t("invoices.empty")}
          onOpen={({ id }) => setOpenId(id)}
        />
      </Panel>
      <InvoiceWindow id={openId} onClose={() => setOpenId(null)} />
      <NewInvoice isOpen={isCreating} onClose={() => setCreating(false)} />
    </>
  );
}
