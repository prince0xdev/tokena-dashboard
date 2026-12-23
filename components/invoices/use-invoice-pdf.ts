import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import { useMoney } from "@/lib/currency";
import { useDates } from "@/lib/demo/dates";
import { useSay } from "@/lib/demo/say";
import type { Invoice } from "@/lib/demo/types";
import { saveInvoice } from "@/lib/invoice-pdf";
import { useAccount } from "@/lib/stores/account";
import { statusOf } from "./columns";

/** Returns a function that saves an invoice as a PDF. */
export function useInvoicePdf() {
  const { t } = useTranslation();
  const write = useMoney();
  const { say } = useSay();
  const { longDate } = useDates();
  const { profile } = useAccount();

  return async (invoice: Invoice) => {
    const { number, way, client, paid } = invoice;
    const owner = profile.team || profile.name;
    const me = {
      name: owner,
      details: [profile.team ? profile.name : "", profile.email, profile.phone].filter(Boolean),
    };
    const other = { name: client, details: [] };
    const [from, to] = way === "sent" ? [me, other] : [other, me];
    try {
      await saveInvoice({
        file: `${number}.pdf`,
        title: t("invoices.invoice"),
        number,
        from: { title: t("invoices.pdf.from"), ...from },
        to: { title: t("invoices.pdf.to"), ...to },
        facts: [
          [t("invoices.date"), longDate(invoice.date)],
          [t("invoices.due"), longDate(invoice.due)],
          [t("invoices.status"), t(`invoices.statuses.${statusOf(invoice).id}`)],
        ],
        columns: [t("invoices.pdf.item"), t("invoices.amount")],
        item: say(invoice.subject),
        amount: write(invoice.amount),
        total: paid ? t("invoices.pdf.paid") : t("invoices.pdf.total"),
        note: t("invoices.pdf.note"),
      });
    } catch (error) {
      console.error(error);
      toast.danger(t("invoices.pdf.failed"));
    }
  };
}
