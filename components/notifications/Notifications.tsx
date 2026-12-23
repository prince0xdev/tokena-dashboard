"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { CheckCheck } from "lucide-react";
import { Empty } from "@/components/ui/Empty";
import { Filter } from "@/components/ui/Filter";
import { Panel } from "@/components/ui/Panel";
import type { Notice, NoticeKind } from "@/lib/demo/types";
import { useDemo } from "@/lib/demo/use-demo";
import { count } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";
import { NoticeRow } from "./NoticeRow";

export function Notifications() {
  const { lang, t } = useText();
  const texts = t.notifications;
  const [{ notices }, change] = useDemo();
  const [filter, setFilter] = useState<NoticeKind | "all" | "unread">("all");
  const update = (edit: (list: Notice[]) => Notice[]) =>
    change((demo) => ({ ...demo, notices: edit(demo.notices) }));

  const unread = notices.filter(({ read }) => !read).length;
  const shown = notices.filter(
    ({ read, kind }) => filter === "all" || (filter === "unread" ? !read : filter === kind),
  );

  return (
    <>
      <Filter label={texts.label} options={texts.filters} value={filter} onChange={setFilter} />
      <Panel
        title={unread ? count(unread, texts, lang) : texts.allRead}
        action={
          <Button
            variant="outline"
            isDisabled={unread === 0}
            onPress={() => update((list) => list.map((notice) => ({ ...notice, read: true })))}
          >
            <CheckCheck />
            {texts.markAll}
          </Button>
        }
      >
        {shown.length === 0 && <Empty>{texts.empty}</Empty>}
        <ul className="divide-y divide-separator">
          {shown.map((notice) => (
            <NoticeRow
              key={notice.id}
              notice={notice}
              onRead={() =>
                update((list) => list.map((item) => (item.id === notice.id ? { ...item, read: true } : item)))
              }
              onDelete={() => update((list) => list.filter(({ id }) => id !== notice.id))}
            />
          ))}
        </ul>
      </Panel>
    </>
  );
}
