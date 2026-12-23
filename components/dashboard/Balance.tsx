"use client";

import { Button, Card, toast } from "@heroui/react";
import { MoveDown, MoveUp } from "lucide-react";
import { useMoney } from "@/lib/currency";
import type { Rates } from "@/lib/types";
import { Change } from "./Change";

/** Example figures from the design. The site has no accounts, so there is no real balance to show. */
const BALANCE = 63_375_200;
const LAST_MONTH = 2.38;

export function Balance({ rates }: { rates: Rates }) {
  const write = useMoney(rates);
  const demo = () => toast.info("Payments are not available in this demo");
  return (
    <Card className="w-full gap-3 rounded-lg border border-border p-3 xl:w-[36%]">
      <Card.Header>
        <Card.Title className="text-xl font-bold">Balance</Card.Title>
      </Card.Header>
      <Card.Content className="flex-row flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <p className="text-2xl font-bold md:text-3xl">{write(BALANCE).replace(/\.00$/, "")}</p>
        <p className="flex items-center gap-1.5 text-sm">
          <Change value={LAST_MONTH} />
          vs Last Month
        </p>
      </Card.Content>
      <Card.Footer className="gap-5">
        <Button variant="secondary" className="h-12 flex-1 text-base" onPress={demo}>
          <MoveUp className="size-6" />
          Deposit
        </Button>
        <Button variant="secondary" className="h-12 flex-1 text-base" onPress={demo}>
          <MoveDown className="size-6" />
          Withdraw
        </Button>
      </Card.Footer>
    </Card>
  );
}
