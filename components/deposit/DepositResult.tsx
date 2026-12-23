"use client";

import { useRouter } from "next/navigation";
import { Button, Spinner } from "@heroui/react";
import { CircleCheck, CircleX, Clock } from "lucide-react";
import { Panel } from "@/components/ui/Panel";
import { useMoney } from "@/lib/currency";
import { useDeposit } from "@/lib/deposit";
import { getVisitor, setMember, setVisitor } from "@/lib/account/store";
import { deposited } from "@/lib/demo/actions";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";
import { usePayment } from "./use-payment";

const ICONS = {
  checking: <Spinner />,
  paid: <CircleCheck className="text-up" />,
  refused: <CircleX className="text-down" />,
  waiting: <Clock />,
  error: <CircleX className="text-down" />,
  none: <Clock />,
};

export function DepositResult() {
  const router = useRouter();
  const write = useMoney();
  const texts = useText().t.money.deposit;
  const [deposit] = useDeposit();

  const { state, again } = usePayment(deposit?.id, (account) => {
    // The API has already added the money of a member. A visitor keeps theirs in the browser.
    if (account) setMember(account);
    else if (deposit) setVisitor(deposited(getVisitor(), deposit.id, deposit.dollars));
  });

  const shown = deposit ? state : "none";
  const { icon, title, text } = { icon: ICONS[shown], ...texts.results[shown] };
  const canCheck = deposit && (state === "waiting" || state === "error");

  return (
    <Panel className="mx-auto flex w-full max-w-lg flex-col items-center gap-3 px-6 py-12 text-center">
      <div aria-hidden="true" className="flex h-12 items-center [&_svg]:size-12">
        {icon}
      </div>
      <div role="status" className="space-y-1">
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="text-muted">{fill(text, { amount: write(deposit?.dollars ?? 0) })}</p>
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        {canCheck && (
          <Button variant="outline" onPress={again}>
            {texts.again}
          </Button>
        )}
        <Button onPress={() => router.push("/Dashboard")}>{texts.back}</Button>
      </div>
    </Panel>
  );
}
