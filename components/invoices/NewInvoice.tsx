import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import { AmountInput } from "@/components/ui/AmountInput";
import { Choice } from "@/components/ui/Choice";
import { FormWindow } from "@/components/ui/FormWindow";
import { TextInput } from "@/components/ui/TextInput";
import { useSend } from "@/lib/account/use-send";

export function NewInvoice({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { t } = useTranslation();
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
    if (isDone) toast.success(t("invoices.sentTo", { client: client.trim() }));
    return isDone;
  };

  return (
    <FormWindow
      title={t("invoices.create")}
      submit={t("invoices.send")}
      isOpen={isOpen}
      onClose={close}
      onSubmit={create}
      isReady={Boolean(client.trim() && subject.trim() && amount > 0)}
    >
      <TextInput
        label={t("invoices.client")}
        value={client}
        onChange={setClient}
        max={80}
        placeholder={t("invoices.clientExample")}
      />
      <TextInput
        label={t("invoices.for")}
        value={subject}
        onChange={setSubject}
        max={120}
        placeholder={t("invoices.subjectExample")}
      />
      <AmountInput onChange={setAmount} />
      <Choice
        label={t("invoices.toBePaid")}
        options={t("invoices.delays", { returnObjects: true })}
        value={delay}
        onChange={setDelay}
      />
    </FormWindow>
  );
}
