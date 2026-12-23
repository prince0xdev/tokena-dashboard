"use client";

import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { Dropdown, Label, Spinner, toast } from "@heroui/react";
import { ChevronDown, LogOut } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { useWallet } from "@/components/wallet/context";
import { Refusal } from "@/lib/account/check";
import { MENU } from "@/lib/menu";
import { PATHS } from "@/lib/routes";
import { useAccount } from "@/lib/stores/account";
import { useKnown } from "@/lib/stores/known";
import { useWaiting } from "@/lib/use-waiting";
import { AccountSkeleton } from "./AccountSkeleton";

const LINKS = MENU.filter(({ id }) => ["billing", "settings", "help"].includes(id));
const SIGN_OUT = PATHS.signIn;

export function Account({ onNavigate }: { onNavigate?: () => void }) {
  const router = useRouter();
  const { t } = useTranslation();
  const { signOut } = useWallet();
  const { profile } = useAccount();
  const isKnown = useKnown();
  const [isLeaving, follow] = useWaiting();
  const go = (href: string) => {
    onNavigate?.();
    router.push(href);
  };
  const leave = () =>
    signOut().then(
      () => go(SIGN_OUT),
      (error) => void toast.danger(t(`errors.${error instanceof Refusal ? error.code : "notSaved"}`)),
    );
  if (!isKnown) return <AccountSkeleton />;
  return (
    <Dropdown>
      <Button
        variant="outline"
        className="h-auto w-full justify-between rounded-lg p-3 text-left font-normal"
      >
        <span className="flex min-w-0 items-center gap-2">
          <Photo profile={profile} className="size-10" />
          <span className="flex min-w-0 flex-col text-base">
            <span className="truncate text-foreground">{profile.name}</span>
            <span className="truncate text-sm text-muted">{profile.email}</span>
          </span>
        </span>
        {isLeaving ? <Spinner size="sm" /> : <ChevronDown aria-hidden="true" />}
      </Button>
      <Dropdown.Popover placement="top">
        <Dropdown.Menu
          aria-label={t("common.account")}
          onAction={(href) => (href === SIGN_OUT ? follow(leave()) : go(String(href)))}
        >
          {LINKS.map(({ id, href, icon: Icon }) => (
            <Dropdown.Item key={href} id={href} textValue={t(`pages.${id}.title`)}>
              <Icon aria-hidden="true" className="size-4 text-muted" />
              <Label>{t(`pages.${id}.title`)}</Label>
            </Dropdown.Item>
          ))}
          <Dropdown.Item id={SIGN_OUT} textValue={t("common.signOut")}>
            <LogOut aria-hidden="true" className="size-4 text-muted" />
            <Label>{t("common.signOut")}</Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
