"use client";

import { useEffect, useMemo } from "react";
import { toast } from "@heroui/react";
import { useTheme } from "next-themes";
import { closeSession } from "@/lib/account/session";
import { getMember } from "@/lib/account/store";
import { refresh } from "@/lib/account/use-send";
import { useText } from "@/lib/i18n/text";
import { WalletContext } from "./context";
import { useReown } from "./useReown";

/** Signs people in and out. Reown is loaded only when someone needs it. */
export function WalletProvider({ children }: { children: React.ReactNode }) {
  const { resolvedTheme } = useTheme();
  const { errors, money } = useText().t;
  const { load, leave, enter, setName } = useReown();

  useEffect(() => {
    if (!getMember()) return;
    refresh().catch(() => {
      if (getMember()) return;
      toast.info(errors.signedOut);
      leave().catch(() => {});
    });
  }, [errors, leave]);

  const value = useMemo(
    () => ({
      enter,
      signIn: async (name = "") => {
        setName(name);
        await load();
        return import("@/lib/sign-in");
      },
      open: async () => {
        try {
          const modal = await load();
          modal.setThemeMode(resolvedTheme === "dark" ? "dark" : "light");
          await modal.open();
        } catch {
          toast.danger(money.wallet.failed);
        }
      },
      signOut: async () => {
        if (!getMember()) return;
        await closeSession();
        // The page does not wait for Reown, which can take a few seconds.
        leave().catch(() => {});
      },
    }),
    [load, leave, enter, setName, resolvedTheme, money],
  );
  return <WalletContext value={value}>{children}</WalletContext>;
}
