"use client";

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { DATES, type Lang } from "@/lib/i18n/lang";
import { useLang } from "@/lib/i18n/use-lang";

/** Writes dates in a language. */
export function dateWriters(lang: Lang) {
  const write = (options: Intl.DateTimeFormatOptions) => (date: string | number) =>
    new Intl.DateTimeFormat(DATES[lang], options).format(new Date(date));
  return {
    shortDate: write({ day: "numeric", month: "short" }),
    longDate: write({ dateStyle: "medium" }),
    fullDate: write({ dateStyle: "medium", timeStyle: "short" }),
  };
}

export function useDates() {
  const { t } = useTranslation();
  const lang = useLang();
  return useMemo(() => {
    /** "5 minutes ago", "yesterday", "3 days ago". */
    const timeAgo = (date: string) => {
      const write = new Intl.RelativeTimeFormat(lang, { numeric: "auto" });
      const minutes = Math.round((Date.parse(date) - Date.now()) / 60_000);
      if (minutes === 0) return t("common.justNow");
      if (Math.abs(minutes) < 60) return write.format(minutes, "minute");
      if (Math.abs(minutes) < 1440) return write.format(Math.round(minutes / 60), "hour");
      return write.format(Math.round(minutes / 1440), "day");
    };
    return { ...dateWriters(lang), timeAgo };
  }, [lang, t]);
}
