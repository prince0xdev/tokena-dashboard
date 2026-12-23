"use client";

import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { toast } from "@heroui/react";
import { useTheme } from "next-themes";
import { useDemo } from "@/lib/demo/use-demo";

const OpenContext = createContext<() => void>(() => {});
export const useOpenWallet = () => useContext(OpenContext);

/** Loads the wallet window when it is asked for, or when a wallet was connected during the last visit. */
export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [{ wallet }, change] = useDemo();
  const { resolvedTheme } = useTheme();
  const loading = useRef<Promise<(typeof import("@/lib/reown"))["wallet"]> | null>(null);

  const load = useCallback(() => {
    loading.current ??= import("@/lib/reown").then(({ wallet: modal }) => {
      modal.subscribeAccount(({ status, address, embeddedWalletInfo }) => {
        if (status !== "connected" && status !== "disconnected") return;
        const next =
          status === "connected" && address
            ? { name: embeddedWalletInfo ? "Email wallet" : "Wallet", address }
            : null;
        change((demo) => {
          if (demo.wallet?.address === next?.address) return demo;
          if (next) toast.success("Your wallet is connected");
          return { ...demo, wallet: next };
        });
      });
      return modal;
    });
    return loading.current;
  }, [change]);

  const wasConnected = wallet !== null;
  useEffect(() => {
    if (wasConnected) load().catch(() => {});
  }, [wasConnected, load]);

  const open = async () => {
    try {
      const modal = await load();
      // Opened too early, the window never loads its email and Google screens.
      await modal.ready();
      modal.setThemeMode(resolvedTheme === "dark" ? "dark" : "light");
      await modal.open();
    } catch {
      loading.current = null;
      toast.danger("The wallet window could not open");
    }
  };

  return <OpenContext value={open}>{children}</OpenContext>;
}
