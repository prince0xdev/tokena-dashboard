"use client";

import { useTheme } from "next-themes";
import { useTranslation } from "react-i18next";
import { Skeleton } from "@heroui/react";
import { ChevronsUpDown, Menu, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Choice } from "@/components/ui/Choice";
import { WalletButton } from "@/components/wallet/WalletButton";
import { useSend } from "@/lib/account/use-send";
import { currencyNames } from "@/lib/format";
import { useAccount } from "@/lib/stores/account";
import { useKnown } from "@/lib/stores/known";
import { useCurrency } from "@/lib/stores/preferences";
import { useMounted } from "@/lib/use-mounted";
import { LangButton } from "./LangButton";

export function Header({ title, onOpenMenu }: { title: string; onOpenMenu: () => void }) {
  const { profile } = useAccount();
  const isKnown = useKnown();
  const currency = useCurrency();
  const send = useSend();
  const { t } = useTranslation();
  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between gap-3 border-b border-border bg-background px-4 md:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <Button
          isIconOnly
          variant="outline"
          aria-label={t("common.openMenu")}
          className="shrink-0 lg:hidden"
          onPress={onOpenMenu}
        >
          <Menu />
        </Button>
        <div className="min-w-0">
          <h1 className="truncate text-lg font-bold sm:text-xl">{title}</h1>
          {isKnown ? (
            <p className="truncate text-sm text-muted">
              <span className="max-sm:hidden">{t("common.welcomeBack")}</span>
              {profile.name}
            </p>
          ) : (
            <Skeleton className="my-1 h-3 w-36 rounded-md" />
          )}
        </div>
        <WalletButton className="shrink-0 max-md:hidden" />
      </div>
      <div className="flex shrink-0 items-center gap-2 md:gap-3">
        {isKnown ? (
          <Choice
            label={t("common.currency")}
            hideLabel
            options={currencyNames(t)}
            value={currency}
            onChange={(currency) => send("saveSettings", { currency })}
            text={currency}
            icon={<ChevronsUpDown />}
            className="w-20 sm:w-24"
          />
        ) : (
          <Skeleton className="h-10 w-20 rounded-lg sm:w-24 md:h-9" />
        )}
        <LangButton className="max-md:hidden" />
        <ThemeButton />
      </div>
    </header>
  );
}

function ThemeButton() {
  const { t } = useTranslation();
  const { resolvedTheme, setTheme } = useTheme();
  const dark = useMounted() && resolvedTheme === "dark";
  return (
    <Button
      isIconOnly
      variant="outline"
      className="text-muted"
      aria-label={dark ? t("common.lightTheme") : t("common.darkTheme")}
      onPress={() => setTheme(dark ? "light" : "dark")}
    >
      {dark ? <Sun /> : <Moon />}
    </Button>
  );
}
