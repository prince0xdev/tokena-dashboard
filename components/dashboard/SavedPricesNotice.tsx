import { useTranslation } from "react-i18next";
import { Alert } from "@heroui/react";
import { DATES } from "@/lib/i18n/lang";
import { useLang } from "@/lib/i18n/use-lang";

/** Shown when the page uses data/snapshot.json, so old prices are never taken for live ones. */
export function SavedPricesNotice({ date }: { date: number }) {
  const { t } = useTranslation();
  const lang = useLang();
  const day = new Intl.DateTimeFormat(DATES[lang], { dateStyle: "long", timeZone: "UTC" }).format(date);
  return (
    <Alert status="warning" className="mb-8">
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>{t("dashboard.savedPrices")}</Alert.Title>
        <Alert.Description>{t("dashboard.savedOn", { date: day })}</Alert.Description>
      </Alert.Content>
    </Alert>
  );
}
