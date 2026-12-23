"use client";

import { useEffect, useMemo } from "react";
import { useTheme } from "next-themes";
import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import { Refusal } from "@/lib/account/check";
import { closeSession } from "@/lib/account/session";
import { refresh } from "@/lib/account/use-send";
import { getMember } from "@/lib/stores/account";
import { setKnown } from "@/lib/stores/known";
import { WalletContext } from "./context";
import { useReown } from "./useReown";

/** Signs people in and out. Reown is loaded only when someone needs it. */
export function WalletProvider({ children }: { children: React.ReactNode }) {
  const { resolvedTheme } = useTheme();
  const { t } = useTranslation();
  const { load, leave, enter, setName, isEntering } = useReown();

  useEffect(() => {
    refresh()
      .catch((error) => {
        if (!(error instanceof Refusal) || error.code !== "signedOut") return;
        toast.info(t("errors.signedOut"));
        leave().catch(() => {});
      })
      // Without an answer, the copy of the browser is shown.
      .finally(setKnown);
  }, [t, leave]);

  const value = useMemo(
    () => ({
      enter,
      isEntering,
      signIn: async (name = "") => {
        setName(name);
        await load();
        return import("@/lib/sign-in");
      },
      open: async () => {
        try {
          const modal = await load();
          modal.setThemeMode(resolvedTheme === "dark" ? "dark" : "light");
          await (await import("@/lib/reown")).whenBack();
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
    [load, leave, enter, isEntering, setName, resolvedTheme, t],
  );
  return <WalletContext value={value}>{children}</WalletContext>;
}
