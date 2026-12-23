"use client";

import { useTranslation } from "react-i18next";
import { Button } from "@heroui/react";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-start gap-4 py-16">
      <h2 className="text-2xl font-bold">{t("common.noPrices.title")}</h2>
      <p className="max-w-lg text-muted">{t("common.noPrices.text")} </p>
      <Button onPress={reset}>{t("common.noPrices.again")}</Button>
    </div>
  );
}
