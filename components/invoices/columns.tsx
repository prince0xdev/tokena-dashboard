import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import type { Column } from "@/components/ui/DataTable";
import { Money } from "@/components/ui/Money";
import { Status, type Tone } from "@/components/ui/Status";
import type { useSay } from "@/lib/demo/say";
import type { Invoice } from "@/lib/demo/types";
import type { Messages } from "@/messages";

export function statusOf({ paid, due }: Invoice): {
  id: keyof Messages["invoices"]["statuses"];
  tone: Tone;
} {
  if (paid) return { id: "paid", tone: "good" };
  return Date.parse(due) < Date.now() ? { id: "late", tone: "bad" } : { id: "waiting", tone: "info" };
}

export function InvoiceStatus({ invoice }: { invoice: Invoice }) {
  const { t } = useTranslation();
  const { id, tone } = statusOf(invoice);
  return <Status tone={tone}>{t(`invoices.statuses.${id}`)}</Status>;
}

export const columns = (
  t: TFunction,
  say: ReturnType<typeof useSay>["say"],
  longDate: (date: string) => string,
): Column<Invoice>[] => [
  {
    name: t("invoices.invoice"),
    cell: ({ client, number }) => (
      <span>
        <span className="block font-medium">{client}</span>
        <span className="block text-sm text-muted">{number}</span>
      </span>
    ),
  },
  { name: t("invoices.for"), className: "max-lg:hidden", cell: ({ subject }) => say(subject) },
  { name: t("invoices.due"), className: "max-md:hidden", cell: ({ due }) => longDate(due) },
  {
    name: t("invoices.status"),
    className: "max-sm:hidden",
    cell: (invoice) => <InvoiceStatus invoice={invoice} />,
  },
  {
    name: t("invoices.amount"),
    className: "text-right",
    cell: ({ way, amount }) => <Money amount={way === "sent" ? amount : -amount} />,
  },
];
