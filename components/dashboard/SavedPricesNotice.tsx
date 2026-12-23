import { Alert } from "@heroui/react";

/** Shown when the page uses data/snapshot.json, so old prices are never taken for live ones. */
export function SavedPricesNotice({ date }: { date: number }) {
  return (
    <Alert status="warning" className="mb-8">
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>Live prices are unavailable</Alert.Title>
        <Alert.Description>
          These were saved on{" "}
          {new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(date)}.
        </Alert.Description>
      </Alert.Content>
    </Alert>
  );
}
