import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Form, toast } from "@heroui/react";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { TextInput } from "@/components/ui/TextInput";
import { useSend } from "@/lib/account/use-send";

export function Contact() {
  const { t } = useTranslation();
  const send = useSend();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isBusy, setBusy] = useState(false);

  const write = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    setBusy(true);
    const isDone = await send("writeTicket", { subject, message });
    setBusy(false);
    if (!isDone) return;
    toast.success(t("help.sent"));
    setSubject("");
    setMessage("");
    setTimeout(async () => {
      if (await send("answerTickets", {})) toast.info(t("help.answeredToast"));
    }, 3000);
  };

  return (
    <Panel title={t("help.write")}>
      <Form onSubmit={write} className="space-y-4">
        <TextInput label={t("help.subject")} value={subject} onChange={setSubject} />
        <TextInput label={t("help.message")} value={message} onChange={setMessage} long />
        <Button type="submit" isPending={isBusy}>
          {t("help.send")}
        </Button>
      </Form>
    </Panel>
  );
}
