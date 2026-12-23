"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Drawer } from "@heroui/react";
import { menuItemOf } from "@/lib/menu";
import { Header } from "./Header";
import { SideBar } from "./SideBar";

/** The frame around every page: the menu on the left, the bar at the top. On small screens the menu slides in. */
export function Shell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { name } = menuItemOf(usePathname());
  return (
    <div className="flex">
      <aside className="sticky top-0 h-svh w-1/5 max-w-80 min-w-60 shrink-0 overflow-y-auto border-r border-border p-4 max-lg:hidden">
        <SideBar />
      </aside>
      <Drawer.Backdrop isOpen={menuOpen} onOpenChange={setMenuOpen}>
        <Drawer.Content placement="left">
          <Drawer.Dialog aria-label="Menu" className="w-4/5 max-w-80 p-5">
            <Drawer.Body className="p-0">
              <SideBar onNavigate={() => setMenuOpen(false)} />
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
      <div className="min-w-0 flex-1">
        <Header title={name} onOpenMenu={() => setMenuOpen(true)} />
        <main className="p-5">{children}</main>
      </div>
    </div>
  );
}
