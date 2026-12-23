import { Money } from "@/components/ui/Money";
import type { Column } from "@/components/ui/DataTable";
import { Status, type Tone } from "@/components/ui/Status";
import type { useSay } from "@/lib/demo/say";
import type { Invoice } from "@/lib/demo/types";
import { useText } from "@/lib/i18n/text";
import type { Messages } from "@/messages";

export function statusOf({ paid, due }: Invoice): {
  id: keyof Messages["invoices"]["statuses"];
  tone: Tone;
} {
  if (paid) return { id: "paid", tone: "good" };
  return Date.parse(due) < Date.now() ? { id: "late", tone: "bad" } : { id: "waiting", tone: "info" };
}

export function InvoiceStatus({ invoice }: { invoice: Invoice }) {
  const { statuses } = useText().t.invoices;
  const { id, tone } = statusOf(invoice);
  return <Status tone={tone}>{statuses[id]}</Status>;
}

export const columns = (
  { invoices }: Messages,
  say: ReturnType<typeof useSay>["say"],
  longDate: (date: string) => string,
): Column<Invoice>[] => [
  {
    name: invoices.invoice,
    cell: ({ client, number }) => (
      <span>
        <span className="block font-medium">{client}</span>
        <span className="block text-sm text-muted">{number}</span>
      </span>
    ),
  },
  { name: invoices.for, className: "max-lg:hidden", cell: ({ subject }) => say(subject) },
  { name: invoices.due, className: "max-md:hidden", cell: ({ due }) => longDate(due) },
  {
    name: invoices.status,
    className: "max-sm:hidden",
    cell: (invoice) => <InvoiceStatus invoice={invoice} />,
  },
  {
    name: invoices.amount,
    className: "text-right",
    cell: ({ way, amount }) => <Money amount={way === "sent" ? amount : -amount} />,
  },
];
