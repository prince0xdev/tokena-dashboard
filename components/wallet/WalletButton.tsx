"use client";

import { useTranslation } from "react-i18next";
import { Skeleton } from "@heroui/react";
import { WalletMinimal } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAccount } from "@/lib/stores/account";
import { useKnown } from "@/lib/stores/known";
import { useWallet } from "./context";

export function WalletButton({ className, onOpen }: { className: string; onOpen?: () => void }) {
  const { open } = useWallet();
  const { wallet } = useAccount();
  const { t } = useTranslation();
  if (!useKnown()) return <Skeleton className={`h-10 w-36 rounded-lg md:h-9 ${className}`} />;
  return (
    <Button
      className={className}
      onPress={() => {
        onOpen?.();
        return open();
      }}
    >
      <WalletMinimal />
      {wallet ? `${wallet.address.slice(0, 6)}…${wallet.address.slice(-4)}` : t("money.wallet.connect")}
    </Button>
  );
}
