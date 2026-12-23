"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@heroui/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useMounted } from "@/lib/storage";
import { CurrencySelect } from "./CurrencySelect";

const PAGES = [
  { href: "/", name: "Markets" },
  { href: "/portfolio", name: "Portfolio" },
];

export function Header() {
  const path = usePathname();
  return (
    <header className="page flex flex-wrap items-center gap-x-8 gap-y-2 py-4">
      <Link href="/" className="wide flex items-center gap-2.5 rounded-lg text-xl font-bold">
        {/* eslint-disable-next-line @next/next/no-img-element -- a small SVG, nothing to optimise */}
        <img src="/icon.svg" alt="" width={28} height={28} />
        Tokena
      </Link>
      <nav aria-label="Pages" className="flex gap-1 max-sm:order-last max-sm:w-full">
        {PAGES.map(({ href, name }) => (
          <Link
            key={href}
            href={href}
            aria-current={path === href ? "page" : undefined}
            className="rounded-lg px-3 py-2 font-medium text-muted transition-colors hover:text-foreground aria-[current=page]:bg-default aria-[current=page]:text-foreground max-sm:flex-1 max-sm:text-center"
          >
            {name}
          </Link>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-2">
        <CurrencySelect />
        <ThemeButton />
      </div>
    </header>
  );
}

function ThemeButton() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const dark = mounted && resolvedTheme === "dark";
  return (
    <Button isIconOnly variant="tertiary" aria-label={dark ? "Use the light theme" : "Use the dark theme"} onPress={() => setTheme(dark ? "light" : "dark")}>
      {dark ? <Sun /> : <Moon />}
    </Button>
  );
}
