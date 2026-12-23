import { useState } from "react";
import { Button, Form, toast } from "@heroui/react";
import { Panel } from "@/components/ui/Panel";
import { TextInput } from "@/components/ui/TextInput";
import { useSend } from "@/lib/account/use-send";
import { useText } from "@/lib/i18n/text";

export function Contact() {
  const texts = useText().t.help;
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
    toast.success(texts.sent);
    setSubject("");
    setMessage("");
    setTimeout(async () => {
      if (await send("answerTickets", {})) toast.info(texts.answeredToast);
    }, 3000);
  };

  return (
    <Panel title={texts.write}>
      <Form onSubmit={write} className="space-y-4">
        <TextInput label={texts.subject} value={subject} onChange={setSubject} />
        <TextInput label={texts.message} value={message} onChange={setMessage} long />
        <Button type="submit" isPending={isBusy}>
          {texts.send}
        </Button>
      </Form>
    </Panel>
  );
}
