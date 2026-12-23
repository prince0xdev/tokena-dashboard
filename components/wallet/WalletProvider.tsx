"use client";

import { useEffect, useMemo } from "react";
import { useTheme } from "next-themes";
import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import { closeSession } from "@/lib/account/session";
import { refresh } from "@/lib/account/use-send";
import { getMember } from "@/lib/stores/account";
import { WalletContext } from "./context";
import { useReown } from "./useReown";

/** Signs people in and out. Reown is loaded only when someone needs it. */
export function WalletProvider({ children }: { children: React.ReactNode }) {
  const { resolvedTheme } = useTheme();
  const { t } = useTranslation();
  const { load, leave, enter, setName } = useReown();

  useEffect(() => {
    if (!getMember()) return;
    refresh().catch(() => {
      if (getMember()) return;
      toast.info(t("errors.signedOut"));
      leave().catch(() => {});
    });
  }, [t, leave]);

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
          toast.danger(t("money.wallet.failed"));
        }
      },
      signOut: async () => {
        if (!getMember()) return;
        await closeSession();
        // The page does not wait for Reown, which can take a few seconds.
        leave().catch(() => {});
      },
    }),
    [load, leave, enter, setName, resolvedTheme, t],
  );
  return <WalletContext value={value}>{children}</WalletContext>;
}
