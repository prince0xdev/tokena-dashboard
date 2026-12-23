"use client";

import { Button } from "@heroui/react";
import { WalletMinimal } from "lucide-react";
import { useAccount } from "@/lib/account/store";
import { useWallet } from "./context";
import { useText } from "@/lib/i18n/text";

export function WalletButton({ className, onOpen }: { className: string; onOpen?: () => void }) {
  const { open } = useWallet();
  const { wallet } = useAccount();
  const { connect } = useText().t.money.wallet;
  return (
    <Button
      className={className}
      onPress={() => {
        onOpen?.();
        open();
      }}
    >
      <WalletMinimal />
      {wallet ? `${wallet.address.slice(0, 6)}…${wallet.address.slice(-4)}` : connect}
    </Button>
  );
}
