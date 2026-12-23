"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Coins } from "lucide-react";
import { PATHS } from "@/lib/routes";

const TILE = "flex h-10 items-center rounded-lg bg-brand-soft text-brand-text";

export function Brand() {
  const { t } = useTranslation();
  return (
    <Link
      href={PATHS.dashboard}
      aria-label={t("common.openDashboard")}
      className="flex w-fit gap-0.5 font-bold"
    >
      <span className={`${TILE} w-10 justify-center`}>
        <Coins aria-hidden="true" className="size-5" />
      </span>
      <span className={`${TILE} px-3`}>Tokena</span>
    </Link>
  );
}
