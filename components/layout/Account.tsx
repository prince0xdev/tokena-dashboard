"use client";

import { useRouter } from "next/navigation";
import { Avatar, Button, Dropdown, Label } from "@heroui/react";
import { ChevronDown, LogOut } from "lucide-react";
import { useDemo } from "@/lib/demo/use-demo";
import { MENU } from "@/lib/menu";

const LINKS = MENU.filter(({ name }) => ["Billing", "Settings", "Help Center"].includes(name));

export function Account({ onNavigate }: { onNavigate?: () => void }) {
  const router = useRouter();
  const [{ profile }] = useDemo();
  return (
    <Dropdown>
      <Button
        variant="outline"
        className="h-auto w-full justify-between rounded-lg p-3 text-left font-normal"
      >
        <span className="flex min-w-0 items-center gap-2">
          <Avatar className="size-10 shrink-0">
            <Avatar.Image src="/user.webp" alt="" />
            <Avatar.Fallback>{profile.name.slice(0, 1)}</Avatar.Fallback>
          </Avatar>
          <span className="flex min-w-0 flex-col text-base">
            <span className="truncate text-foreground">{profile.name}</span>
            <span className="truncate text-sm text-muted">{profile.email}</span>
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
          {LINKS.map(({ name, href, icon: Icon }) => (
            <Dropdown.Item key={href} id={href} textValue={name}>
              <Icon aria-hidden="true" className="size-4 text-muted" />
              <Label>{name}</Label>
            </Dropdown.Item>
          ))}
          <Dropdown.Item id="/SignIn" textValue="Sign out">
            <LogOut aria-hidden="true" className="size-4 text-muted" />
            <Label>Sign out</Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
