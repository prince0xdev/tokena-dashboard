"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { CheckCheck } from "lucide-react";
import { Empty } from "@/components/ui/Empty";
import { Filter } from "@/components/ui/Filter";
import { Panel } from "@/components/ui/Panel";
import type { Notice } from "@/lib/demo/types";
import { useDemo } from "@/lib/demo/use-demo";
import { NoticeRow } from "./NoticeRow";

const FILTERS = {
  all: "All",
  unread: "Unread",
  payments: "Payments",
  prices: "Prices",
  news: "News",
  security: "Security",
};

export function Notifications() {
  const [{ notices }, change] = useDemo();
  const [filter, setFilter] = useState<keyof typeof FILTERS>("all");
  const update = (edit: (list: Notice[]) => Notice[]) =>
    change((demo) => ({ ...demo, notices: edit(demo.notices) }));

  const unread = notices.filter(({ read }) => !read).length;
  const shown = notices.filter(
    ({ read, kind }) => filter === "all" || (filter === "unread" ? !read : filter === kind),
  );

  return (
    <>
      <Filter label="Notifications" options={FILTERS} value={filter} onChange={setFilter} />
      <Panel
        title={unread ? `${unread} unread` : "Everything is read"}
        action={
          <Button
            variant="outline"
            isDisabled={unread === 0}
            onPress={() => update((list) => list.map((notice) => ({ ...notice, read: true })))}
          >
            <CheckCheck />
            Mark all as read
          </Button>
        }
      >
        {shown.length === 0 && <Empty>Nothing here.</Empty>}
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
