"use client";

import { useState } from "react";
import { Button, toast } from "@heroui/react";
import { WalletMinimal } from "lucide-react";
import { Window } from "@/components/ui/Window";
import { useDemo } from "@/lib/demo/use-demo";

const WALLETS = ["MetaMask", "Trust Wallet", "Ledger"];

function randomAddress() {
  const bytes = crypto.getRandomValues(new Uint8Array(20));
  return `0x${[...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("")}`;
}

export function WalletButton({ className }: { className: string }) {
  const [{ wallet }, change] = useDemo();
  const [isOpen, setOpen] = useState(false);
  const connect = (name: string) => {
    change((demo) => ({ ...demo, wallet: { name, address: randomAddress() } }));
    setOpen(false);
    toast.success(`${name} is connected`);
  };
  const disconnect = () => {
    change((demo) => ({ ...demo, wallet: null }));
    setOpen(false);
    toast.info("Wallet disconnected");
  };
  return (
    <>
      <Button className={`h-12 px-3 text-base ${className}`} onPress={() => setOpen(true)}>
        <WalletMinimal className="size-6" />
        {wallet ? `${wallet.address.slice(0, 6)}…${wallet.address.slice(-4)}` : "Connect Wallet"}
      </Button>
      <Window
        title={wallet ? wallet.name : "Connect a wallet"}
        isOpen={isOpen}
        onClose={() => setOpen(false)}
      >
        {wallet ? (
          <>
            <p className="rounded-lg bg-default p-3 break-all">{wallet.address}</p>
            <Button fullWidth variant="danger-soft" onPress={disconnect}>
              Disconnect
            </Button>
          </>
        ) : (
          <>
            <p className="text-muted">This is a simulation: no real wallet is opened.</p>
            {WALLETS.map((name) => (
              <Button key={name} fullWidth variant="outline" className="h-12" onPress={() => connect(name)}>
                {name}
              </Button>
            ))}
          </>
        )}
      </Window>
    </>
  );
}
