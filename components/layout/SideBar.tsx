"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Avatar, Button, Dropdown, Label } from "@heroui/react";
import { ChevronDown, Coins } from "lucide-react";
import { MENU, menuItemOf } from "@/lib/menu";

export function SideBar({ onNavigate }: { onNavigate?: () => void }) {
  const current = menuItemOf(usePathname());
  return (
    <div className="flex min-h-full flex-col text-muted">
      <Link href="/Dashboard" onClick={onNavigate} className="flex items-center gap-3 rounded-xl bg-brand-soft p-3 text-brand-text">
        <Coins aria-hidden="true" />
        <span className="flex flex-col">
          <span className="font-bold">Tokena</span>
          <span>Financial App</span>
        </span>
      </Link>

      <nav aria-label="Menu" className="mt-10">
        <p>Menu</p>
        <ul className="mt-5 flex flex-col">
          {MENU.map((item) => {
            const { name, href, icon: Icon, more } = item;
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={onNavigate}
                  aria-current={item === current ? "page" : undefined}
                  className="flex items-center gap-2 rounded-lg p-3 transition-colors hover:bg-default hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-accent-foreground"
                >
                  <Icon aria-hidden="true" />
                  {name}
                  {more && <ChevronDown aria-hidden="true" className="ml-auto" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <Account onNavigate={onNavigate} />
    </div>
  );
}

/** The person signed in. It is an example: the site has no accounts. */
function Account({ onNavigate }: { onNavigate?: () => void }) {
  const router = useRouter();
  return (
    <Dropdown>
      <Button variant="outline" className="mt-4 h-auto w-full justify-between rounded-xl p-3 text-left font-normal">
        <span className="flex min-w-0 items-center gap-2">
          <Avatar className="size-10 shrink-0">
            <Avatar.Image src="/user.webp" alt="" />
            <Avatar.Fallback>JD</Avatar.Fallback>
          </Avatar>
          <span className="flex min-w-0 flex-col text-base">
            <span className="text-foreground">John Doe</span>
            <span className="truncate text-sm text-muted">johndoe8@gmail.com</span>
          </span>
        </span>
        <ChevronDown aria-hidden="true" />
      </Button>
      <Dropdown.Popover placement="top">
        <Dropdown.Menu
          aria-label="Account"
          onAction={(href) => {
            onNavigate?.();
            router.push(String(href));
          }}
        >
          {MENU.filter(({ name }) => ["Billing", "Settings", "Help Center"].includes(name)).map(({ name, href, icon: Icon }) => (
            <Dropdown.Item key={href} id={href} textValue={name}>
              <Icon aria-hidden="true" className="size-4 text-muted" />
              <Label>{name}</Label>
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
