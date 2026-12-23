import { Money } from "@/components/ui/Money";
import type { Column } from "@/components/ui/DataTable";
import { Status, type Tone } from "@/components/ui/Status";
import { longDate } from "@/lib/demo/dates";
import type { Invoice } from "@/lib/demo/types";

export function statusOf({ paid, due }: Invoice): { name: string; tone: Tone } {
  if (paid) return { name: "Paid", tone: "good" };
  return Date.parse(due) < Date.now() ? { name: "Late", tone: "bad" } : { name: "Waiting", tone: "info" };
}

export function InvoiceStatus({ invoice }: { invoice: Invoice }) {
  const { name, tone } = statusOf(invoice);
  return <Status tone={tone}>{name}</Status>;
}

export const COLUMNS: Column<Invoice>[] = [
  {
    name: "Invoice",
    cell: ({ client, number }) => (
      <span>
        <span className="block font-medium">{client}</span>
        <span className="block text-sm text-muted">{number}</span>
      </span>
    ),
  },
  { name: "For", className: "max-lg:hidden", cell: ({ subject }) => subject },
  { name: "Due", className: "max-md:hidden", cell: ({ due }) => longDate(due) },
  { name: "Status", className: "max-sm:hidden", cell: (invoice) => <InvoiceStatus invoice={invoice} /> },
  {
    name: "Amount",
    className: "text-right",
    cell: ({ way, amount }) => <Money amount={way === "sent" ? amount : -amount} />,
  },
];
