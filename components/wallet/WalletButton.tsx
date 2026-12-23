"use client";

import { Button } from "@heroui/react";
import { WalletMinimal } from "lucide-react";
import { useDemo } from "@/lib/demo/use-demo";
import { useWallet } from "./WalletProvider";
import { useText } from "@/lib/i18n/text";

export function WalletButton({ className, onOpen }: { className: string; onOpen?: () => void }) {
  const { open } = useWallet();
  const [{ wallet }] = useDemo();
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
