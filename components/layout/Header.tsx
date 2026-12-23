"use client";

import { Button, ListBox, Select, toast } from "@heroui/react";
import { ChevronsUpDown, Menu, Moon, Sun, WalletMinimal } from "lucide-react";
import { useTheme } from "next-themes";
import { useCurrency } from "@/lib/currency";
import { CURRENCIES } from "@/lib/format";
import { useMounted } from "@/lib/storage";
import type { Currency } from "@/lib/types";

export function Header({ title, onOpenMenu }: { title: string; onOpenMenu: () => void }) {
  return (
    <header className="flex items-center justify-between gap-3 border-b border-border p-5">
      <div className="flex min-w-0 items-center gap-3">
        <Button isIconOnly variant="outline" aria-label="Open the menu" className="size-12 shrink-0 lg:hidden" onPress={onOpenMenu}>
          <Menu className="size-6" />
        </Button>
        <div className="min-w-0">
          <h1 className="truncate text-xl font-bold">{title}</h1>
          <p className="text-sm text-muted">Welcome back, John Doe</p>
        </div>
        <Button className="h-12 px-3 text-base max-md:hidden" onPress={() => toast.info("Wallets are not connected in this demo")}>
          <WalletMinimal className="size-6" />
          Connect Wallet
        </Button>
      </div>
      <div className="flex shrink-0 items-center gap-2 md:gap-3">
        <CurrencySelect />
        <ThemeButton />
      </div>
    </header>
  );
}

function CurrencySelect() {
  const [currency, setCurrency] = useCurrency();
  return (
    <Select aria-label="Currency" value={currency} onChange={(value) => value && setCurrency(value as Currency)}>
      <Select.Trigger className="h-12 w-24 items-center px-3 text-base">
        <Select.Value>{currency}</Select.Value>
        <Select.Indicator className="size-5">
          <ChevronsUpDown />
        </Select.Indicator>
      </Select.Trigger>
      <Select.Popover placement="bottom end" className="min-w-56">
        <ListBox>
          {Object.entries(CURRENCIES).map(([code, name]) => (
            <ListBox.Item key={code} id={code} textValue={`${code} ${name}`}>
              <span className="w-10 font-semibold">{code}</span>
              <span className="text-muted">{name}</span>
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  );
}

function ThemeButton() {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = useMounted() && resolvedTheme === "dark";
  return (
    <Button isIconOnly variant="outline" className="size-12 text-muted" aria-label={dark ? "Use the light theme" : "Use the dark theme"} onPress={() => setTheme(dark ? "light" : "dark")}>
      {dark ? <Sun className="size-6" /> : <Moon className="size-6" />}
    </Button>
  );
}
