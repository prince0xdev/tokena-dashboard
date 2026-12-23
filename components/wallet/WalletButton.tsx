"use client";

import { useTranslation } from "react-i18next";
import { Button } from "@heroui/react";
import { WalletMinimal } from "lucide-react";
import { useAccount } from "@/lib/stores/account";
import { useWallet } from "./context";

export function WalletButton({ className, onOpen }: { className: string; onOpen?: () => void }) {
  const { open } = useWallet();
  const { wallet } = useAccount();
  const { t } = useTranslation();
  return (
    <Button
      className={className}
      onPress={() => {
        onOpen?.();
        open();
      }}
    >
      <WalletMinimal />
      {wallet ? `${wallet.address.slice(0, 6)}…${wallet.address.slice(-4)}` : t("money.wallet.connect")}
    </Button>
  );
}
