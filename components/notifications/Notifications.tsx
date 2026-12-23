"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Empty } from "@/components/ui/Empty";
import { Filter } from "@/components/ui/Filter";
import { Panel } from "@/components/ui/Panel";
import { useSend } from "@/lib/account/use-send";
import type { NoticeKind } from "@/lib/demo/types";
import { useLang } from "@/lib/i18n/use-lang";
import { useAccount } from "@/lib/stores/account";
import { NoticeRow } from "./NoticeRow";

export function Notifications() {
  const { t } = useTranslation();
  const lang = useLang();
  const { notices } = useAccount();
  const send = useSend();
  const [filter, setFilter] = useState<NoticeKind | "all" | "unread">("all");

  const unread = notices.filter(({ read }) => !read).length;
  const shown = notices.filter(
    ({ read, kind }) => filter === "all" || (filter === "unread" ? !read : filter === kind),
  );

  return (
    <>
      <Filter
        label={t("notifications.label")}
        options={t("notifications.filters", { returnObjects: true })}
        value={filter}
        onChange={setFilter}
      />
      <Panel
        title={unread ? t("notifications.count", { count: unread }) : t("notifications.allRead")}
        action={
          <Button variant="outline" isDisabled={unread === 0} onPress={() => send("readNotices", {})}>
            <CheckCheck />
            {t("notifications.markAll")}
          </Button>
        }
      >
        {shown.length === 0 && <Empty>{t("notifications.empty")}</Empty>}
        <ul className="divide-y divide-separator">
          {shown.map((notice) => (
            <NoticeRow
              key={notice.id}
              notice={notice}
              onRead={() => send("readNotice", { id: notice.id })}
              onDelete={() => send("deleteNotice", { id: notice.id })}
            />
          ))}
        </ul>
      </Panel>
    </>
  );
}
