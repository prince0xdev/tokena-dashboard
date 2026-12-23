"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { MenuItem } from "@/lib/menu";

interface Props {
  item: MenuItem;
  isCurrent: boolean;
  /** Number of things to read. */
  count: number;
  onNavigate?: () => void;
}

export function MenuEntry({ item: { id, href, icon: Icon, parts }, isCurrent, count, onNavigate }: Props) {
  const [isOpen, setOpen] = useState(false);
  const { t } = useTranslation();
  const entry = useRef<HTMLLIElement>(null);
  // On a low screen the current entry can be further down the menu.
  useEffect(() => {
    if (isCurrent) entry.current?.scrollIntoView({ block: "nearest" });
  }, [isCurrent]);
  const current = isCurrent ? "bg-accent text-accent-foreground" : "hover:bg-default hover:text-foreground";
  return (
    <li ref={entry}>
      <div className={`flex items-center rounded-lg transition-colors ${current}`}>
        <Link
          href={href}
          onClick={onNavigate}
          aria-current={isCurrent ? "page" : undefined}
          className="flex flex-1 items-center gap-2 rounded-lg p-3"
        >
          <Icon aria-hidden="true" />
          {t(`pages.${id}.title`)}
          {count > 0 && (
            <span className="ml-auto rounded-full bg-down px-2 text-sm font-semibold text-background">
              {count}
              <span className="sr-only"> {t("common.unread")}</span>
            </span>
          )}
        </Link>
        {parts && (
          <Button
            isIconOnly
            variant="ghost"
            aria-label={t("common.partsOf", { page: t(`pages.${id}.title`) })}
            aria-expanded={isOpen}
            className="mr-1 text-current"
            onPress={() => setOpen(!isOpen)}
          >
            <ChevronDown className={`size-6 transition-transform ${isOpen ? "rotate-180" : ""}`} />
          </Button>
        )}
      </div>
      {parts && isOpen && (
        <ul className="my-1 ml-6 border-l border-border pl-3">
          {parts.map((part) => (
            <li key={part}>
              <Link
                href={`${href}#${part}`}
                onClick={onNavigate}
                className="block rounded-lg p-2 hover:bg-default hover:text-foreground"
              >
                {t(`reports.parts.${part}`)}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
