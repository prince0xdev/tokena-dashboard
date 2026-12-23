"use client";

import { useState } from "react";
import { Button, Card } from "@heroui/react";
import { MoveDown, MoveUp } from "lucide-react";
import { TransferWindow, type Transfer } from "@/components/wallet/TransferWindow";
import { useMoney } from "@/lib/currency";
import { monthChange } from "@/lib/demo/reports";
import { useDemo } from "@/lib/demo/use-demo";
import { Change } from "./Change";

export function Balance() {
  const write = useMoney();
  const [demo] = useDemo();
  const [transfer, setTransfer] = useState<Transfer | null>(null);
  return (
    <Card className="w-full gap-3 rounded-lg border border-border p-3 xl:w-[36%]">
      <Card.Header>
        <Card.Title className="text-xl font-bold">Balance</Card.Title>
      </Card.Header>
      <Card.Content className="flex-row flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <p className="text-2xl font-bold md:text-3xl">{write(demo.balance)}</p>
        <p className="flex items-center gap-1.5 text-sm">
          <Change value={monthChange(demo)} />
          vs Last Month
        </p>
      </Card.Content>
      <Card.Footer className="gap-5">
        <Button variant="secondary" className="h-12 flex-1 text-base" onPress={() => setTransfer("deposit")}>
          <MoveUp className="size-6" />
          Deposit
        </Button>
        <Button
          variant="secondary"
          className="h-12 flex-1 text-base"
          onPress={() => setTransfer("withdrawal")}
        >
          <MoveDown className="size-6" />
          Withdraw
        </Button>
      </Card.Footer>
      <TransferWindow transfer={transfer} onClose={() => setTransfer(null)} />
    </Card>
  );
}
