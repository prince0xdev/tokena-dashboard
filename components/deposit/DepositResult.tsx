"use client";

import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { Spinner } from "@heroui/react";
import { CircleCheck, CircleX, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { useMoney } from "@/lib/currency";
import { deposited } from "@/lib/demo/actions";
import { PATHS } from "@/lib/routes";
import { getVisitor, setMember, setVisitor } from "@/lib/stores/account";
import { useDepositStore } from "@/lib/stores/deposit";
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
  const { t } = useTranslation();
  const { deposit } = useDepositStore();

  const { state, again } = usePayment(deposit?.id, (account) => {
    // The API has already added the money of a member. A visitor keeps theirs in the browser.
    if (account) setMember(account);
    else if (deposit) setVisitor(deposited(getVisitor(), deposit.id, deposit.dollars));
  });

  const shown = deposit ? state : "none";
  const amount = write(deposit?.dollars ?? 0);
  const canCheck = deposit && (state === "waiting" || state === "error");

  return (
    <Panel className="mx-auto flex w-full max-w-lg flex-col items-center gap-3 px-6 py-12 text-center">
      <div aria-hidden="true" className="flex h-12 items-center [&_svg]:size-12">
        {ICONS[shown]}
      </div>
      <div role="status" className="space-y-1">
        <h2 className="text-2xl font-bold">{t(`money.deposit.results.${shown}.title`)}</h2>
        <p className="text-muted">{t(`money.deposit.results.${shown}.text`, { amount })}</p>
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        {canCheck && (
          <Button variant="outline" onPress={again}>
            {t("money.deposit.again")}
          </Button>
        )}
        <Button onPress={() => router.push(PATHS.dashboard)}>{t("money.deposit.back")}</Button>
      </div>
    </Panel>
  );
}
