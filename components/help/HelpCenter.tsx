"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Accordion } from "@heroui/react";
import { Empty } from "@/components/ui/Empty";
import { Panel } from "@/components/ui/Panel";
import { SearchBox } from "@/components/ui/SearchBox";
import { Status } from "@/components/ui/Status";
import { useDates } from "@/lib/demo/dates";
import { useAccount } from "@/lib/stores/account";
import { Contact } from "./Contact";

export function HelpCenter() {
  const { t } = useTranslation();
  const { fullDate } = useDates();
  const { tickets } = useAccount();
  const [search, setSearch] = useState("");
  const words = search.trim().toLowerCase();
  const found = t("help.questions", { returnObjects: true }).filter(({ question, answer }) =>
    `${question} ${answer}`.toLowerCase().includes(words),
  );
  return (
    <div className="grid gap-6 xl:grid-cols-[3fr_2fr]">
      <Panel
        title={t("help.title")}
        action={<SearchBox label={t("help.search")} value={search} onChange={setSearch} />}
      >
        {found.length === 0 && <Empty>{t("help.empty")}</Empty>}
        <Accordion>
          {found.map(({ question, answer }) => (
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
          <Panel title={t("help.yours")}>
            <ul className="space-y-5">
              {tickets.map(({ id, subject, message, answered, date }) => (
                <li key={id}>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-bold">{subject}</h3>
                    <Status tone={answered ? "good" : "info"}>
                      {answered ? t("help.statusAnswered") : t("help.statusSent")}
                    </Status>
                  </div>
                  <p className="text-sm text-muted">{fullDate(date)}</p>
                  <p className="mt-1 whitespace-pre-line">{message}</p>
                  {answered && <p className="mt-2 rounded-lg bg-default p-3">{t("help.reply")}</p>}
                </li>
              ))}
            </ul>
          </Panel>
        )}
      </div>
    </div>
  );
}
