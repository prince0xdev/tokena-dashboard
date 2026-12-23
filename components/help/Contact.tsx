import { useState } from "react";
import { Button, Form, toast } from "@heroui/react";
import { Panel } from "@/components/ui/Panel";
import { TextInput } from "@/components/ui/TextInput";
import { newId, notify } from "@/lib/demo/actions";
import { useDemo } from "@/lib/demo/use-demo";

const REPLY =
  "Thank you for your message. This is a simulation, so the answer is automatic. Your request is closed.";

export function Contact() {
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
    toast.success("Your message is sent");
    setSubject("");
    setMessage("");
    setTimeout(() => {
      change((demo) => {
        const tickets = demo.tickets.map((item) =>
          item.id === ticket.id ? { ...item, reply: REPLY } : item,
        );
        const text = `About "${ticket.subject}".`;
        return notify(
          { ...demo, tickets },
          { kind: "security", title: "Support answered", text, href: "/HelpCenter" },
        );
      });
      toast.info("The support team answered");
    }, 3000);
  };

  return (
    <Panel title="Write to us">
      <Form onSubmit={send} className="space-y-4">
        <TextInput label="Subject" value={subject} onChange={setSubject} />
        <TextInput label="Message" value={message} onChange={setMessage} long />
        <Button type="submit">Send</Button>
      </Form>
    </Panel>
  );
}
