import { Alert } from "@heroui/react";
import { fill } from "@/lib/i18n/fill";
import { DATES } from "@/lib/i18n/lang";
import { useText } from "@/lib/i18n/text";

/** Shown when the page uses data/snapshot.json, so old prices are never taken for live ones. */
export function SavedPricesNotice({ date }: { date: number }) {
  const { lang, t } = useText();
  const day = new Intl.DateTimeFormat(DATES[lang], { dateStyle: "long", timeZone: "UTC" }).format(date);
  return (
    <Alert status="warning" className="mb-8">
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>{t.dashboard.savedPrices}</Alert.Title>
        <Alert.Description>{fill(t.dashboard.savedOn, { date: day })}</Alert.Description>
      </Alert.Content>
    </Alert>
  );
}
