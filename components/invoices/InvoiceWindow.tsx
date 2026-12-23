import { Button, toast } from "@heroui/react";
import { Download } from "lucide-react";
import { Facts } from "@/components/ui/Facts";
import { Window } from "@/components/ui/Window";
import { useMoney } from "@/lib/currency";
import { settleInvoice } from "@/lib/demo/actions";
import { longDate } from "@/lib/demo/dates";
import { useDemo } from "@/lib/demo/use-demo";
import { download } from "@/lib/download";
import { InvoiceStatus, statusOf } from "./columns";

export function InvoiceWindow({ id, onClose }: { id: string | null; onClose: () => void }) {
  const write = useMoney();
  const [{ invoices, balance }, change] = useDemo();
  const invoice = invoices.find((other) => other.id === id);
  if (!invoice) return null;

  const received = invoice.way === "received";
  const facts: [string, string][] = [
    [received ? "From" : "To", invoice.client],
    ["For", invoice.subject],
    ["Date", longDate(invoice.date)],
    ["Due", longDate(invoice.due)],
    ["Amount", write(invoice.amount)],
  ];
  const settle = () => {
    if (received && invoice.amount > balance) return toast.danger("Your balance is too low");
    change((demo) => settleInvoice(demo, invoice));
    toast.success(received ? `${invoice.number} is paid` : `${invoice.client} paid ${invoice.number}`);
  };
  const save = () => {
    const lines = [...facts, ["Status", statusOf(invoice).name]].map(([name, value]) => `${name}: ${value}`);
    download(`${invoice.number}.txt`, [`Invoice ${invoice.number}`, "", ...lines].join("\n"));
  };

  const footer = (
    <>
      <Button variant="outline" onPress={save}>
        <Download />
        Download
      </Button>
      {!invoice.paid && <Button onPress={settle}>{received ? "Pay now" : "Mark as paid"}</Button>}
    </>
  );
  return (
    <Window title={invoice.number} isOpen onClose={onClose} footer={footer}>
      <Facts facts={[...facts, ["Status", <InvoiceStatus key="status" invoice={invoice} />]]} />
    </Window>
  );
}
