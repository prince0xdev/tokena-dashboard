"use client";

import { useRouter } from "next/navigation";
import { Avatar, Button, Dropdown, Label } from "@heroui/react";
import { ChevronDown, LogOut } from "lucide-react";
import { useWallet } from "@/components/wallet/WalletProvider";
import { useDemo } from "@/lib/demo/use-demo";
import { useText } from "@/lib/i18n/text";
import { MENU } from "@/lib/menu";

const LINKS = MENU.filter(({ id }) => ["billing", "settings", "help"].includes(id));
const SIGN_OUT = "/SignIn";

export function Account({ onNavigate }: { onNavigate?: () => void }) {
  const router = useRouter();
  const { t } = useText();
  const { signOut } = useWallet();
  const [{ profile }] = useDemo();
  const initials = profile.name.split(" ").map((word) => word.slice(0, 1));
  return (
    <Dropdown>
      <Button
        variant="outline"
        className="h-auto w-full justify-between rounded-lg p-3 text-left font-normal"
      >
        <span className="flex min-w-0 items-center gap-2">
          <Avatar className="size-10 shrink-0">
            {profile.photo && <Avatar.Image src={profile.photo} alt="" />}
            <Avatar.Fallback className="bg-brand-soft font-semibold text-brand-text">
              {initials.slice(0, 2).join("").toUpperCase()}
            </Avatar.Fallback>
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
          aria-label={t.common.account}
          onAction={(href) => {
            onNavigate?.();
            if (href === SIGN_OUT) signOut();
            router.push(String(href));
          }}
        >
          {LINKS.map(({ id, href, icon: Icon }) => (
            <Dropdown.Item key={href} id={href} textValue={t.pages[id].title}>
              <Icon aria-hidden="true" className="size-4 text-muted" />
              <Label>{t.pages[id].title}</Label>
            </Dropdown.Item>
          ))}
          <Dropdown.Item id={SIGN_OUT} textValue={t.common.signOut}>
            <LogOut aria-hidden="true" className="size-4 text-muted" />
            <Label>{t.common.signOut}</Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
