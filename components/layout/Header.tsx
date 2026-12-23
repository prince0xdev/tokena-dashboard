"use client";

import { Button } from "@heroui/react";
import { ChevronsUpDown, Menu, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Choice } from "@/components/ui/Choice";
import { WalletButton } from "@/components/wallet/WalletButton";
import { useSend } from "@/lib/account/use-send";
import { useAccount } from "@/lib/account/store";
import { currencyNames } from "@/lib/format";
import { useMounted } from "@/lib/storage";
import { LangButton } from "./LangButton";
import { useText } from "@/lib/i18n/text";

export function Header({ title, onOpenMenu }: { title: string; onOpenMenu: () => void }) {
  const { profile, currency } = useAccount();
  const send = useSend();
  const { t } = useText();
  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between gap-3 border-b border-border bg-background px-4 md:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <Button
          isIconOnly
          variant="outline"
          aria-label={t.common.openMenu}
          className="shrink-0 lg:hidden"
          onPress={onOpenMenu}
        >
          <Menu />
        </Button>
        <div className="min-w-0">
          <h1 className="truncate text-lg font-bold sm:text-xl">{title}</h1>
          <p className="truncate text-sm text-muted">
            <span className="max-sm:hidden">{t.common.welcomeBack}</span>
            {profile.name}
          </p>
        </div>
        <WalletButton className="shrink-0 max-md:hidden" />
      </div>
      <div className="flex shrink-0 items-center gap-2 md:gap-3">
        <Choice
          label={t.common.currency}
          hideLabel
          options={currencyNames(t)}
          value={currency}
          onChange={(currency) => send("saveSettings", { currency })}
          text={currency}
          icon={<ChevronsUpDown />}
          className="w-20 sm:w-24"
        />
        <LangButton className="max-md:hidden" />
        <ThemeButton />
      </div>
    </header>
  );
}

function ThemeButton() {
  const { lightTheme, darkTheme } = useText().t.common;
  const { resolvedTheme, setTheme } = useTheme();
  const dark = useMounted() && resolvedTheme === "dark";
  return (
    <Button
      isIconOnly
      variant="outline"
      className="text-muted"
      aria-label={dark ? lightTheme : darkTheme}
      onPress={() => setTheme(dark ? "light" : "dark")}
    >
      {dark ? <Sun /> : <Moon />}
    </Button>
  );
}
