import { useState } from "react";
import { toast } from "@heroui/react";
import { AmountInput } from "@/components/ui/AmountInput";
import { Choice } from "@/components/ui/Choice";
import { FormWindow } from "@/components/ui/FormWindow";
import { TextInput } from "@/components/ui/TextInput";
import { addInvoice } from "@/lib/demo/actions";
import { daysAgo } from "@/lib/demo/dates";
import { useDemo } from "@/lib/demo/use-demo";

const DELAYS = { "7": "In 7 days", "15": "In 15 days", "30": "In 30 days" };

export function NewInvoice({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [, change] = useDemo();
  const [client, setClient] = useState("");
  const [subject, setSubject] = useState("");
  const [amount, setAmount] = useState(NaN);
  const [delay, setDelay] = useState<keyof typeof DELAYS>("15");

  const close = () => {
    setClient("");
    setSubject("");
    setAmount(NaN);
    onClose();
  };
  const send = () => {
    const invoice = { client: client.trim(), subject: subject.trim(), amount, paid: false };
    change((demo) => addInvoice(demo, { ...invoice, way: "sent", due: daysAgo(-Number(delay)) }));
    toast.success(`Invoice sent to ${invoice.client}`);
  };

  return (
    <FormWindow
      title="New invoice"
      submit="Send"
      isOpen={isOpen}
      onClose={close}
      onSubmit={send}
      isReady={Boolean(client.trim() && subject.trim() && amount > 0)}
    >
      <TextInput label="Client" value={client} onChange={setClient} placeholder="Atlas Studio" />
      <TextInput label="For" value={subject} onChange={setSubject} placeholder="Website design" />
      <AmountInput onChange={setAmount} />
      <Choice label="To be paid" options={DELAYS} value={delay} onChange={setDelay} />
    </FormWindow>
  );
}
