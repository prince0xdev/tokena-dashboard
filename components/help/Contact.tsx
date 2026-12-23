import { useState } from "react";
import { Button, Form, toast } from "@heroui/react";
import { Panel } from "@/components/ui/Panel";
import { TextInput } from "@/components/ui/TextInput";
import { newId, notify } from "@/lib/demo/actions";
import { useDemo } from "@/lib/demo/use-demo";
import { useText } from "@/lib/i18n/text";

export function Contact() {
  const texts = useText().t.help;
  const [, change] = useDemo();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const send = (event: React.FormEvent) => {
    event.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    const ticket = {
      id: newId(),
      date: new Date().toISOString(),
      subject: subject.trim(),
      message: message.trim(),
    };
    change((demo) => ({ ...demo, tickets: [ticket, ...demo.tickets] }));
    toast.success(texts.sent);
    setSubject("");
    setMessage("");
    setTimeout(() => {
      change((demo) => {
        const tickets = demo.tickets.map((item) =>
          item.id === ticket.id ? { ...item, answered: true } : item,
        );
        const values = { subject: ticket.subject };
        return notify(
          { ...demo, tickets },
          { kind: "security", note: "answered", values, href: "/HelpCenter" },
        );
      });
      toast.info(texts.answeredToast);
    }, 3000);
  };

  return (
    <Panel title={texts.write}>
      <Form onSubmit={send} className="space-y-4">
        <TextInput label={texts.subject} value={subject} onChange={setSubject} />
        <TextInput label={texts.message} value={message} onChange={setMessage} long />
        <Button type="submit">{texts.send}</Button>
      </Form>
    </Panel>
  );
}
