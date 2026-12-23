"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import { Button } from "@/components/ui/Button";
import { Choice } from "@/components/ui/Choice";
import { Filter } from "@/components/ui/Filter";
import { Panel } from "@/components/ui/Panel";
import { Window } from "@/components/ui/Window";
import { PLANS, priceOf, type Plan } from "@/data/plans";
import { useSend } from "@/lib/account/use-send";
import { useMoney } from "@/lib/currency";
import type { PaymentCard } from "@/lib/demo/types";
import { useAccount } from "@/lib/stores/account";
import { PlanCard } from "./PlanCard";

export function Billing() {
  const write = useMoney();
  const { t } = useTranslation();
  const { plan: current, cards } = useAccount();
  const send = useSend();
  const [rhythm, setRhythm] = useState<"month" | "year">(current.yearly ? "year" : "month");
  const [chosen, setChosen] = useState<Plan | null>(null);
  const [isBusy, setBusy] = useState(false);
  const yearly = rhythm === "year";
  const card = cards.find(({ id }) => id === current.cardId) ?? cards[0];
  const names = Object.fromEntries(
    cards.map(({ id, number }) => [
      id,
      t("billing.cardEnding", { card: t(`methods.${id}`), number: number.slice(-4) }),
    ]),
  ) as Record<PaymentCard["id"], string>;
  const cardName = t(`methods.${card.id}`).toLowerCase();

  const confirm = async () => {
    if (!chosen) return;
    setBusy(true);
    if (await send("changePlan", { id: chosen.id, yearly }))
      toast.success(t("billing.changed", { plan: t(`demo.${chosen.id}`) }));
    setBusy(false);
    setChosen(null);
  };

  return (
    <>
      <Filter
        label={t("billing.rhythm")}
        options={t("billing.rhythms", { returnObjects: true })}
        value={rhythm}
        onChange={setRhythm}
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {PLANS.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            yearly={yearly}
            isCurrent={plan.id === current.id && (yearly === current.yearly || plan.price === 0)}
            onChoose={() => setChosen(plan)}
          />
        ))}
      </div>
      <Panel title={t("billing.method")}>
        <Choice
          label={t("billing.cardUsed")}
          options={names}
          value={current.cardId}
          onChange={(planCard) => send("saveSettings", { planCard })}
          className="w-full max-w-sm"
        />
      </Panel>
      <Window
        title={chosen ? t("billing.change", { plan: t(`demo.${chosen.id}`) }) : ""}
        isOpen={chosen !== null}
        onClose={() => setChosen(null)}
        footer={
          <Button isPending={isBusy} onPress={confirm}>
            {t("billing.confirm")}
          </Button>
        }
      >
        {chosen && (
          <p>
            {chosen.price
              ? t("billing.willPay", { amount: write(priceOf(chosen, yearly)), card: cardName })
              : t("billing.free")}
          </p>
        )}
      </Window>
    </>
  );
}
