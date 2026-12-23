"use client";

import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/Button";
import { useChangeLang } from "@/lib/account/use-change-lang";
import { useLang } from "@/lib/i18n/use-lang";

/** Shows the language in use. A press goes to the other one. */
export function LangButton({ className = "" }: { className?: string }) {
  const { t } = useTranslation();
  const lang = useLang();
  const changeLang = useChangeLang();
  const other = lang === "en" ? "fr" : "en";
  return (
    <Button
      isIconOnly
      variant="outline"
      lang={other}
      className={`font-medium text-muted ${className}`}
      aria-label={t("common.otherLanguage")}
      onPress={() => changeLang(other)}
    >
      {lang.toUpperCase()}
    </Button>
  );
}
