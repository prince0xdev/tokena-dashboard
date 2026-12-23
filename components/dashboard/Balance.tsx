"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Card } from "@heroui/react";
import { MoveDown, MoveUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { DepositWindow } from "@/components/deposit/DepositWindow";
import { WithdrawWindow } from "@/components/wallet/WithdrawWindow";
import { useMoney } from "@/lib/currency";
import { monthChange } from "@/lib/demo/reports";
import { useAccount } from "@/lib/stores/account";
import { Change } from "./Change";
import { MyCard } from "./MyCard";

export function Balance() {
  const write = useMoney();
  const { t } = useTranslation();
  const demo = useAccount();
  const [transfer, setTransfer] = useState<"deposit" | "withdrawal" | null>(null);
  const change = monthChange(demo);
  const balance = write(demo.balance);
  return (
    <Card className="w-full flex-col gap-6 rounded-lg border border-border p-4 md:flex-row xl:w-[60%]">
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <Card.Header>
          <Card.Title className="text-xl font-bold">{t("dashboard.balance")}</Card.Title>
        </Card.Header>
        <Card.Content className="flex-none gap-2">
          {/* A balance in CFA francs can have twenty characters. */}
          <p className={`font-bold ${balance.length > 14 ? "text-2xl" : "text-3xl"}`}>{balance}</p>
          <p className="flex min-h-7 items-center gap-1.5 text-sm">
            {change === null ? (
              <span className="text-muted">{t("dashboard.start")}</span>
            ) : (
              <>
                <Change value={change} />
                {t("dashboard.lastMonth")}
              </>
            )}
          </p>
        </Card.Content>
        <Card.Footer className="mt-auto gap-3 md:flex-col md:items-stretch">
          <Button className="flex-1 md:w-full md:flex-none" onPress={() => setTransfer("deposit")}>
            <MoveUp />
            {t("dashboard.deposit")}
          </Button>
          <Button
            variant="outline"
            className="flex-1 md:w-full md:flex-none"
            onPress={() => setTransfer("withdrawal")}
          >
            <MoveDown />
            {t("dashboard.withdraw")}
          </Button>
        </Card.Footer>
      </div>
      <MyCard />
      <DepositWindow isOpen={transfer === "deposit"} onClose={() => setTransfer(null)} />
      <WithdrawWindow isOpen={transfer === "withdrawal"} onClose={() => setTransfer(null)} />
    </Card>
  );
}
