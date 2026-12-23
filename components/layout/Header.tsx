"use client";

import { Button } from "@heroui/react";
import { ChevronsUpDown, Menu, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Choice } from "@/components/ui/Choice";
import { WalletButton } from "@/components/wallet/WalletButton";
import { useCurrency } from "@/lib/currency";
import { useDemo } from "@/lib/demo/use-demo";
import { CURRENCIES } from "@/lib/format";
import { useMounted } from "@/lib/storage";

export function Header({ title, onOpenMenu }: { title: string; onOpenMenu: () => void }) {
  const [{ profile }] = useDemo();
  const [currency, setCurrency] = useCurrency();
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-border bg-background p-4 md:p-5">
      <div className="flex min-w-0 items-center gap-3">
        <Button
          isIconOnly
          variant="outline"
          aria-label="Open the menu"
          className="size-12 shrink-0 lg:hidden"
          onPress={onOpenMenu}
        >
          <Menu className="size-6" />
        </Button>
        <div className="min-w-0">
          <h1 className="truncate text-xl font-bold">{title}</h1>
          <p className="truncate text-sm text-muted">
            <span className="max-sm:hidden">Welcome back, </span>
            {profile.name}
          </p>
        </div>
        <WalletButton className="shrink-0 max-md:hidden" />
      </div>
      <div className="flex shrink-0 items-center gap-2 md:gap-3">
        <Choice
          label="Currency"
          hideLabel
          options={CURRENCIES}
          value={currency}
          onChange={setCurrency}
          text={currency}
          icon={<ChevronsUpDown />}
          className="w-24"
        />
        <ThemeButton />
      </div>
    </header>
  );
}

function ThemeButton() {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = useMounted() && resolvedTheme === "dark";
  return (
    <Button
      isIconOnly
      variant="outline"
      className="size-12 text-muted"
      aria-label={dark ? "Use the light theme" : "Use the dark theme"}
      onPress={() => setTheme(dark ? "light" : "dark")}
    >
      {dark ? <Sun className="size-6" /> : <Moon className="size-6" />}
    </Button>
  );
}
