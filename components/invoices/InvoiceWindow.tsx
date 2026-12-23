import { useState } from "react";
import { Button, toast } from "@heroui/react";
import { Download } from "lucide-react";
import { Facts } from "@/components/ui/Facts";
import { Window } from "@/components/ui/Window";
import { useMoney } from "@/lib/currency";
import { useDates } from "@/lib/demo/dates";
import { useSay } from "@/lib/demo/say";
import { useAccount } from "@/lib/account/store";
import { useSend } from "@/lib/account/use-send";
import { download } from "@/lib/download";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";
import { InvoiceStatus, statusOf } from "./columns";

export function InvoiceWindow({ id, onClose }: { id: string | null; onClose: () => void }) {
  const write = useMoney();
  const texts = useText().t.invoices;
  const { say } = useSay();
  const { longDate } = useDates();
  const { invoices } = useAccount();
  const send = useSend();
  const [isBusy, setBusy] = useState(false);
  const invoice = invoices.find((other) => other.id === id);
  if (!invoice) return null;

  const { number } = invoice;
  const received = invoice.way === "received";
  const facts: [string, string][] = [
    [received ? texts.from : texts.to, invoice.client],
    [texts.for, say(invoice.subject)],
    [texts.date, longDate(invoice.date)],
    [texts.due, longDate(invoice.due)],
    [texts.amount, write(invoice.amount)],
  ];
  const settle = async () => {
    setBusy(true);
    const isDone = await send("settleInvoice", { id: invoice.id });
    setBusy(false);
    if (isDone)
      toast.success(fill(received ? texts.isPaid : texts.clientPaid, { number, client: invoice.client }));
  };
  const save = () => {
    const lines = [...facts, [texts.status, texts.statuses[statusOf(invoice).id]]].map(
      ([name, value]) => `${name}: ${value}`,
    );
    download(`${invoice.number}.txt`, [fill(texts.file, { number }), "", ...lines].join("\n"));
  };

  const footer = (
    <>
      <Button variant="outline" onPress={save}>
        <Download />
        {texts.download}
      </Button>
      {!invoice.paid && (
        <Button isPending={isBusy} onPress={settle}>
          {received ? texts.pay : texts.mark}
        </Button>
      )}
    </>
  );
  return (
    <Window title={invoice.number} isOpen onClose={onClose} footer={footer}>
      <Facts facts={[...facts, [texts.status, <InvoiceStatus key="status" invoice={invoice} />]]} />
    </Window>
  );
}
