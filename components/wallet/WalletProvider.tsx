"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import { toast } from "@heroui/react";
import { useTheme } from "next-themes";
import { useDemo } from "@/lib/demo/use-demo";
import { connectWallet, disconnectWallet } from "@/lib/demo/wallet";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";
import { WalletContext } from "./context";

/** Loads the wallet window when it is asked for, or when a wallet was connected during the last visit. */
export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [{ wallet }, change] = useDemo();
  const { resolvedTheme } = useTheme();
  const texts = useText().t.money.wallet;
  const typedName = useRef<string>(undefined);
  const isLeaving = useRef(false);
  const loading = useRef<Promise<(typeof import("@/lib/reown"))["wallet"]> | null>(null);

  const load = useCallback(() => {
    loading.current ??= import("@/lib/reown").then(({ wallet: modal }) => {
      modal.subscribeAccount(({ status, address, embeddedWalletInfo }) => {
        if (status !== "connected" && status !== "disconnected") return;
        if (status === "connected" && isLeaving.current) return;
        const { email, username } = embeddedWalletInfo?.user ?? {};
        change((demo) => {
          if (status === "disconnected" || !address) return disconnectWallet(demo);
          const next = connectWallet(
            demo,
            address,
            email ? { email, username, typed: typedName.current } : undefined,
          );
          if (email && email !== demo.wallet?.email)
            toast.success(fill(texts.signedIn, { name: next.profile.name }));
          else if (!demo.wallet) toast.success(texts.connected);
          return next;
        });
      });
      return modal;
    });
    return loading.current;
  }, [change, texts]);

  const signIn = useCallback(
    async (name?: string) => {
      typedName.current = name;
      try {
        const modal = await load();
        await modal.ready();
        return await import("@/lib/sign-in");
      } catch (error) {
        loading.current = null;
        throw error;
      }
    },
    [load],
  );

  const isConnected = wallet !== null;
  useEffect(() => {
    if (isConnected) load().catch(() => {});
  }, [isConnected, load]);

  const value = useMemo(
    () => ({
      signIn,
      open: async () => {
        try {
          const modal = await load();
          // Opened too early, the window never loads its email and Google screens.
          await modal.ready();
          modal.setThemeMode(resolvedTheme === "dark" ? "dark" : "light");
          await modal.open();
        } catch {
          loading.current = null;
          toast.danger(texts.failed);
        }
      },
      signOut: async () => {
        if (!isConnected) return;
        isLeaving.current = true;
        change(disconnectWallet);
        try {
          const modal = await load();
          await modal.ready();
          const { leave } = await import("@/lib/sign-in");
          await leave(() => modal.disconnect());
        } finally {
          isLeaving.current = false;
        }
      },
    }),
    [load, signIn, change, isConnected, resolvedTheme, texts],
  );
  return <WalletContext value={value}>{children}</WalletContext>;
}
