"use client";

import { Button } from "@heroui/react";
import { useChangeLang } from "@/lib/account/use-change-lang";
import { useText } from "@/lib/i18n/text";

/** Shows the language in use. A press goes to the other one. */
export function LangButton({ className = "" }: { className?: string }) {
  const { lang, t } = useText();
  const changeLang = useChangeLang();
  const other = lang === "en" ? "fr" : "en";
  return (
    <Button
      isIconOnly
      variant="outline"
      lang={other}
      className={`font-medium text-muted ${className}`}
      aria-label={t.common.otherLanguage}
      onPress={() => changeLang(other)}
    >
      {lang.toUpperCase()}
    </Button>
  );
}
