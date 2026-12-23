"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Coins } from "lucide-react";
import { useAccount } from "@/lib/account/store";
import { LangButton } from "./LangButton";
import { WalletButton } from "@/components/wallet/WalletButton";
import { MENU, menuItemOf } from "@/lib/menu";
import { Account } from "./Account";
import { MenuEntry } from "./MenuEntry";
import { useText } from "@/lib/i18n/text";

export function SideBar({ onNavigate }: { onNavigate?: () => void }) {
  const current = menuItemOf(usePathname());
  const { notices } = useAccount();
  const { t } = useText();
  const unread = notices.filter(({ read }) => !read).length;
  return (
    <div className="flex h-full flex-col text-muted">
      <Link
        href="/Dashboard"
        onClick={onNavigate}
        className="mx-4 my-3 flex h-14 shrink-0 items-center gap-3 rounded-lg bg-brand-soft px-3 leading-tight text-brand-text"
      >
        <Coins aria-hidden="true" />
        <span className="flex flex-col">
          <span className="font-bold">Tokena</span>
          <span>{t.common.tagline}</span>
        </span>
      </Link>
      <nav aria-label={t.common.menu} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-2">
        <p>{t.common.menu}</p>
        <ul className="mt-4 flex flex-col">
          {MENU.map((item) => (
            <MenuEntry
              key={item.href}
              item={item}
              isCurrent={item === current}
              count={item.id === "notifications" ? unread : 0}
              onNavigate={onNavigate}
            />
          ))}
        </ul>
      </nav>
      <div className="flex shrink-0 flex-col gap-3 border-t border-border p-4">
        <div className="flex gap-3 md:hidden">
          <WalletButton className="flex-1" onOpen={onNavigate} />
          <LangButton />
        </div>
        <Account onNavigate={onNavigate} />
      </div>
    </div>
  );
}
