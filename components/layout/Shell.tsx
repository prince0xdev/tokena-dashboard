"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Drawer } from "@heroui/react";
import { menuItemOf } from "@/lib/menu";
import { WalletProvider } from "@/components/wallet/WalletProvider";
import { Header } from "./Header";
import { SideBar } from "./SideBar";
import { useText } from "@/lib/i18n/text";

/** The frame of every page. The menu and the top bar stay in place, only the page moves. */
export function Shell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useText();
  const { id } = menuItemOf(usePathname());
  return (
    <WalletProvider>
      <div className="flex">
        <aside className="sticky top-0 h-dvh w-1/5 max-w-80 min-w-60 shrink-0 border-r border-border max-lg:hidden">
          <SideBar />
        </aside>
        <Drawer.Backdrop isOpen={menuOpen} onOpenChange={setMenuOpen}>
          <Drawer.Content placement="left">
            <Drawer.Dialog aria-label={t.common.menu} className="w-4/5 max-w-80 p-0">
              <SideBar onNavigate={() => setMenuOpen(false)} />
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
        <div className="min-w-0 flex-1">
          <Header title={t.pages[id].title} onOpenMenu={() => setMenuOpen(true)} />
          <main className="mx-auto max-w-[100rem] p-4 md:p-5">{children}</main>
        </div>
      </div>
    </WalletProvider>
  );
}
