import Link from "next/link";
import { Button } from "@heroui/react";
import { ChartNoAxesColumn, Check, CreditCard, Newspaper, ShieldCheck, Trash2 } from "lucide-react";
import { timeAgo } from "@/lib/demo/dates";
import type { Notice } from "@/lib/demo/types";

const ICONS = { payments: CreditCard, prices: ChartNoAxesColumn, news: Newspaper, security: ShieldCheck };

interface Props {
  notice: Notice;
  onRead: () => void;
  onDelete: () => void;
}

export function NoticeRow({ notice: { kind, title, text, href, date, read }, onRead, onDelete }: Props) {
  const Icon = ICONS[kind];
  return (
    <li className="flex items-center gap-2 py-2">
      <Link
        href={href}
        onClick={onRead}
        className="flex min-w-0 flex-1 gap-3 rounded-lg p-2 hover:bg-default"
      >
        <span
          className={`h-fit rounded-full p-2 ${read ? "bg-default text-muted" : "bg-brand-soft text-brand-text"}`}
        >
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <span className="min-w-0">
          <span className={read ? "" : "font-bold"}>
            {title}
            {!read && <span className="sr-only"> (unread)</span>}
          </span>
          <span className="block text-muted">{text}</span>
          <span className="block text-sm text-muted">{timeAgo(date)}</span>
        </span>
      </Link>
      {!read && (
        <Button isIconOnly variant="ghost" aria-label={`Mark "${title}" as read`} onPress={onRead}>
          <Check />
        </Button>
      )}
      <Button isIconOnly variant="ghost" aria-label={`Delete "${title}"`} onPress={onDelete}>
        <Trash2 />
      </Button>
    </li>
  );
}
