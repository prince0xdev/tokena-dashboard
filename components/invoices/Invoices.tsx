"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { Plus } from "lucide-react";
import { DataTable } from "@/components/ui/DataTable";
import { Filter } from "@/components/ui/Filter";
import { Panel } from "@/components/ui/Panel";
import { Stat } from "@/components/ui/Stat";
import { useMoney } from "@/lib/currency";
import type { Invoice } from "@/lib/demo/types";
import { useDemo } from "@/lib/demo/use-demo";
import { COLUMNS, statusOf } from "./columns";
import { InvoiceWindow } from "./InvoiceWindow";
import { NewInvoice } from "./NewInvoice";

const FILTERS = { all: "All", received: "To pay", sent: "Sent", late: "Late", paid: "Paid" };
const total = (list: Invoice[]) => list.reduce((sum, { amount }) => sum + amount, 0);

export function Invoices() {
  const write = useMoney();
  const [{ invoices }] = useDemo();
  const [filter, setFilter] = useState<keyof typeof FILTERS>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [isCreating, setCreating] = useState(false);

  const open = invoices.filter(({ paid }) => !paid);
  const late = open.filter((invoice) => statusOf(invoice).name === "Late");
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
        <Stat name="To pay" value={write(total(open.filter(({ way }) => way === "received")))} />
        <Stat name="Waiting from clients" value={write(total(open.filter(({ way }) => way === "sent")))} />
        <Stat name="Late invoices" value={String(late.length)} />
      </div>
      <Filter label="Invoices" options={FILTERS} value={filter} onChange={setFilter} />
      <Panel
        title={FILTERS[filter]}
        action={
          <Button onPress={() => setCreating(true)}>
            <Plus />
            New invoice
          </Button>
        }
      >
        <DataTable
          label="Invoices"
          columns={COLUMNS}
          items={shown}
          emptyText="No invoice here."
          onOpen={({ id }) => setOpenId(id)}
        />
      </Panel>
      <InvoiceWindow id={openId} onClose={() => setOpenId(null)} />
      <NewInvoice isOpen={isCreating} onClose={() => setCreating(false)} />
    </>
  );
}
