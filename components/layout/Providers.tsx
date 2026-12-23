"use client";

import { ThemeProvider } from "next-themes";
import { Toast } from "@heroui/react";
import { WalletProvider } from "@/components/wallet/WalletProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute={["class", "data-theme"]}
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      <WalletProvider>{children}</WalletProvider>
      <Toast.Provider placement="bottom" />
    </ThemeProvider>
  );
}
