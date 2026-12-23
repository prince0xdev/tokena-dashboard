"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { PATHS } from "@/lib/routes";

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <main className="mx-auto flex min-h-dvh max-w-lg flex-col items-center justify-center gap-4 p-4 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">{t("common.notFound.title")}</h1>
      <p className="text-muted">{t("common.notFound.text")}</p>
      <Link href={PATHS.dashboard} className="font-semibold text-brand-text hover:underline">
        {t("common.notFound.back")}
      </Link>
    </main>
  );
}
