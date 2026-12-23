import { useState } from "react";
import { toast } from "@heroui/react";
import { AmountInput } from "@/components/ui/AmountInput";
import { Choice } from "@/components/ui/Choice";
import { FormWindow } from "@/components/ui/FormWindow";
import { TextInput } from "@/components/ui/TextInput";
import { useSend } from "@/lib/account/use-send";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";

export function NewInvoice({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const texts = useText().t.invoices;
  const send = useSend();
  const [client, setClient] = useState("");
  const [subject, setSubject] = useState("");
  const [amount, setAmount] = useState(NaN);
  const [delay, setDelay] = useState<"7" | "15" | "30">("15");

  const close = () => {
    setClient("");
    setSubject("");
    setAmount(NaN);
    onClose();
  };
  const create = async () => {
    const isDone = await send("addInvoice", { client, subject, amount, delay });
    if (isDone) toast.success(fill(texts.sentTo, { client: client.trim() }));
    return isDone;
  };

  return (
    <FormWindow
      title={texts.create}
      submit={texts.send}
      isOpen={isOpen}
      onClose={close}
      onSubmit={create}
      isReady={Boolean(client.trim() && subject.trim() && amount > 0)}
    >
      <TextInput label={texts.client} value={client} onChange={setClient} placeholder={texts.clientExample} />
      <TextInput label={texts.for} value={subject} onChange={setSubject} placeholder={texts.subjectExample} />
      <AmountInput onChange={setAmount} />
      <Choice label={texts.toBePaid} options={texts.delays} value={delay} onChange={setDelay} />
    </FormWindow>
  );
}
