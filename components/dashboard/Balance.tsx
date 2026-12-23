"use client";

import { useState } from "react";
import { Button, Card } from "@heroui/react";
import { MoveDown, MoveUp } from "lucide-react";
import { DepositWindow } from "@/components/deposit/DepositWindow";
import { WithdrawWindow } from "@/components/wallet/WithdrawWindow";
import { useMoney } from "@/lib/currency";
import { monthChange } from "@/lib/demo/reports";
import { useDemo } from "@/lib/demo/use-demo";
import { Change } from "./Change";

export function Balance() {
  const write = useMoney();
  const [demo] = useDemo();
  const [transfer, setTransfer] = useState<"deposit" | "withdrawal" | null>(null);
  return (
    <Card className="w-full gap-3 rounded-lg border border-border p-4 xl:w-[36%]">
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
      <Card.Footer className="mt-auto gap-3">
        <Button className="flex-1" onPress={() => setTransfer("deposit")}>
          <MoveUp />
          Deposit
        </Button>
        <Button variant="outline" className="flex-1" onPress={() => setTransfer("withdrawal")}>
          <MoveDown />
          Withdraw
        </Button>
      </Card.Footer>
      <DepositWindow isOpen={transfer === "deposit"} onClose={() => setTransfer(null)} />
      <WithdrawWindow isOpen={transfer === "withdrawal"} onClose={() => setTransfer(null)} />
    </Card>
  );
}
