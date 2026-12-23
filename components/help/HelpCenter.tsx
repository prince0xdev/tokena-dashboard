"use client";

import { useState } from "react";
import { Accordion } from "@heroui/react";
import { Empty } from "@/components/ui/Empty";
import { Panel } from "@/components/ui/Panel";
import { SearchBox } from "@/components/ui/SearchBox";
import { Status } from "@/components/ui/Status";
import { FAQ } from "@/data/faq";
import { fullDate } from "@/lib/demo/dates";
import { useDemo } from "@/lib/demo/use-demo";
import { Contact } from "./Contact";

export function HelpCenter() {
  const [{ tickets }] = useDemo();
  const [search, setSearch] = useState("");
  const words = search.trim().toLowerCase();
  const found = FAQ.filter((entry) => entry.join(" ").toLowerCase().includes(words));
  return (
    <div className="grid gap-6 xl:grid-cols-[3fr_2fr]">
      <Panel
        title="Frequent questions"
        action={<SearchBox label="Search help" value={search} onChange={setSearch} />}
      >
        {found.length === 0 && <Empty>No answer found. Write to us instead.</Empty>}
        <Accordion>
          {found.map(([question, answer]) => (
            <Accordion.Item key={question} id={question}>
              <Accordion.Heading>
                <Accordion.Trigger className="text-left text-base">
                  {question}
                  <Accordion.Indicator />
                </Accordion.Trigger>
              </Accordion.Heading>
              <Accordion.Panel>
                <Accordion.Body className="text-base text-muted">{answer}</Accordion.Body>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
      </Panel>
      <div className="flex flex-col gap-6 [&>:last-child]:flex-1">
        <Contact />
        {tickets.length > 0 && (
          <Panel title="Your messages">
            <ul className="space-y-5">
              {tickets.map(({ id, subject, message, reply, date }) => (
                <li key={id}>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-bold">{subject}</h3>
                    <Status tone={reply ? "good" : "info"}>{reply ? "Answered" : "Sent"}</Status>
                  </div>
                  <p className="text-sm text-muted">{fullDate(date)}</p>
                  <p className="mt-1 whitespace-pre-line">{message}</p>
                  {reply && <p className="mt-2 rounded-lg bg-default p-3">{reply}</p>}
                </li>
              ))}
            </ul>
          </Panel>
        )}
      </div>
    </div>
  );
}
