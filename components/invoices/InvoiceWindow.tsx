import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Facts } from "@/components/ui/Facts";
import { Window } from "@/components/ui/Window";
import { useSend } from "@/lib/account/use-send";
import { useMoney } from "@/lib/currency";
import { useDates } from "@/lib/demo/dates";
import { useSay } from "@/lib/demo/say";
import { useAccount } from "@/lib/stores/account";
import { InvoiceStatus } from "./columns";
import { useInvoicePdf } from "./use-invoice-pdf";

export function InvoiceWindow({ id, onClose }: { id: string | null; onClose: () => void }) {
  const write = useMoney();
  const { t } = useTranslation();
  const { say } = useSay();
  const { longDate } = useDates();
  const { invoices } = useAccount();
  const send = useSend();
  const save = useInvoicePdf();
  const [isBusy, setBusy] = useState(false);
  const invoice = invoices.find((other) => other.id === id);
  if (!invoice) return null;

  const { number } = invoice;
  const received = invoice.way === "received";
  const facts: [string, string][] = [
    [received ? t("invoices.from") : t("invoices.to"), invoice.client],
    [t("invoices.for"), say(invoice.subject)],
    [t("invoices.date"), longDate(invoice.date)],
    [t("invoices.due"), longDate(invoice.due)],
    [t("invoices.amount"), write(invoice.amount)],
  ];
  const settle = async () => {
    setBusy(true);
    const isDone = await send("settleInvoice", { id: invoice.id });
    setBusy(false);
    if (isDone)
      toast.success(
        t(received ? "invoices.isPaid" : "invoices.clientPaid", { number, client: invoice.client }),
      );
  };

  const footer = (
    <>
      <Button variant="outline" onPress={() => save(invoice)}>
        <Download />
        {t("invoices.download")}
      </Button>
      {!invoice.paid && (
        <Button isPending={isBusy} onPress={settle}>
          {received ? t("invoices.pay") : t("invoices.mark")}
        </Button>
      )}
    </>
  );
  return (
    <Window title={invoice.number} isOpen onClose={onClose} footer={footer}>
      <Facts facts={[...facts, [t("invoices.status"), <InvoiceStatus key="status" invoice={invoice} />]]} />
    </Window>
  );
}
