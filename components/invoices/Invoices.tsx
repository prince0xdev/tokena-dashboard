"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { Plus } from "lucide-react";
import { DataTable } from "@/components/ui/DataTable";
import { Filter } from "@/components/ui/Filter";
import { Panel } from "@/components/ui/Panel";
import { Stat } from "@/components/ui/Stat";
import { useMoney } from "@/lib/currency";
import { useDates } from "@/lib/demo/dates";
import { useSay } from "@/lib/demo/say";
import type { Invoice } from "@/lib/demo/types";
import { useAccount } from "@/lib/account/store";
import { useText } from "@/lib/i18n/text";
import type { Messages } from "@/messages";
import { columns, statusOf } from "./columns";
import { InvoiceWindow } from "./InvoiceWindow";
import { NewInvoice } from "./NewInvoice";

type Filters = Messages["invoices"]["filters"];
const total = (list: Invoice[]) => list.reduce((sum, { amount }) => sum + amount, 0);

export function Invoices() {
  const write = useMoney();
  const { t } = useText();
  const texts = t.invoices;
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
        <Stat name={texts.toPay} value={write(total(open.filter(({ way }) => way === "received")))} />
        <Stat name={texts.waiting} value={write(total(open.filter(({ way }) => way === "sent")))} />
        <Stat name={texts.late} value={String(late.length)} />
      </div>
      <Filter label={texts.label} options={texts.filters} value={filter} onChange={setFilter} />
      <Panel
        title={texts.filters[filter]}
        action={
          <Button onPress={() => setCreating(true)}>
            <Plus />
            {texts.create}
          </Button>
        }
      >
        <DataTable
          label={texts.label}
          columns={columns(t, say, longDate)}
          items={shown}
          emptyText={texts.empty}
          onOpen={({ id }) => setOpenId(id)}
        />
      </Panel>
      <InvoiceWindow id={openId} onClose={() => setOpenId(null)} />
      <NewInvoice isOpen={isCreating} onClose={() => setCreating(false)} />
    </>
  );
}
