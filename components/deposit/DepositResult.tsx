"use client";

import { useRouter } from "next/navigation";
import { Button, Spinner } from "@heroui/react";
import { CircleCheck, CircleX, Clock } from "lucide-react";
import { Panel } from "@/components/ui/Panel";
import { useMoney } from "@/lib/currency";
import { useDeposit } from "@/lib/deposit";
import { notify, record } from "@/lib/demo/actions";
import { useDemo } from "@/lib/demo/use-demo";
import { usePayment } from "./use-payment";

export function DepositResult() {
  const router = useRouter();
  const write = useMoney();
  const [, change] = useDemo();
  const [deposit] = useDeposit();
  const sum = write(deposit?.dollars ?? 0);

  const { state, again } = usePayment(deposit?.id, () => {
    if (!deposit) return;
    const id = `fedapay-${deposit.id}`;
    const text = `${sum} added to your balance.`;
    change((demo) => {
      // Opening the page again must not add the money twice.
      if (demo.transactions.some((known) => known.id === id)) return demo;
      const paid = record(demo, {
        id,
        label: "Deposit",
        category: "Transfer",
        kind: "deposit",
        amount: deposit.dollars,
        method: "Mobile money, FedaPay",
      });
      return notify(paid, { kind: "payments", title: "Deposit received", text, href: "/Activities" });
    });
  });

  const RESULTS = {
    checking: [<Spinner key="i" />, "Checking your payment", "FedaPay confirms it in a few seconds."],
    paid: [<CircleCheck key="i" className="text-up" />, "Deposit received", `${sum} added to your balance.`],
    refused: [<CircleX key="i" className="text-down" />, "Payment refused", "Your balance has not changed."],
    waiting: [<Clock key="i" />, "Still waiting", "The payment is not finished yet."],
    error: [<CircleX key="i" className="text-down" />, "No answer from FedaPay", "Check again in a moment."],
  } as const;
  const [icon, title, text] = deposit
    ? RESULTS[state]
    : [<Clock key="i" />, "No deposit to show", "Start one from the dashboard."];
  const canCheck = deposit && (state === "waiting" || state === "error");

  return (
    <Panel className="mx-auto flex w-full max-w-lg flex-col items-center gap-3 px-6 py-12 text-center">
      <div aria-hidden="true" className="flex h-12 items-center [&_svg]:size-12">
        {icon}
      </div>
      <div role="status" className="space-y-1">
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="text-muted">{text}</p>
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        {canCheck && (
          <Button variant="outline" onPress={again}>
            Check again
          </Button>
        )}
        <Button onPress={() => router.push("/Dashboard")}>Open the dashboard</Button>
      </div>
    </Panel>
  );
}
