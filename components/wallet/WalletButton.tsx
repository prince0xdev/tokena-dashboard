"use client";

import { Button } from "@heroui/react";
import { WalletMinimal } from "lucide-react";
import { useDemo } from "@/lib/demo/use-demo";
import { useOpenWallet } from "./WalletProvider";

export function WalletButton({ className, onOpen }: { className: string; onOpen?: () => void }) {
  const openWallet = useOpenWallet();
  const [{ wallet }] = useDemo();
  return (
    <Button
      className={className}
      onPress={() => {
        onOpen?.();
        openWallet();
      }}
    >
      <WalletMinimal />
      {wallet ? `${wallet.address.slice(0, 6)}…${wallet.address.slice(-4)}` : "Connect Wallet"}
    </Button>
  );
}
