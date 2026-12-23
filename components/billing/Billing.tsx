"use client";

import { useState } from "react";
import { Button, toast } from "@heroui/react";
import { Choice } from "@/components/ui/Choice";
import { Filter } from "@/components/ui/Filter";
import { Panel } from "@/components/ui/Panel";
import { Window } from "@/components/ui/Window";
import { PLANS, priceOf, type Plan } from "@/data/plans";
import { useMoney } from "@/lib/currency";
import type { PaymentCard } from "@/lib/demo/types";
import { useAccount } from "@/lib/account/store";
import { useSend } from "@/lib/account/use-send";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";
import { PlanCard } from "./PlanCard";

export function Billing() {
  const write = useMoney();
  const { t } = useText();
  const texts = t.billing;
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
      fill(texts.cardEnding, { card: t.methods[id], number: number.slice(-4) }),
    ]),
  ) as Record<PaymentCard["id"], string>;
  const cardName = t.methods[card.id].toLowerCase();

  const confirm = async () => {
    if (!chosen) return;
    setBusy(true);
    if (await send("changePlan", { id: chosen.id, yearly }))
      toast.success(fill(texts.changed, { plan: t.demo[chosen.id] }));
    setBusy(false);
    setChosen(null);
  };

  return (
    <>
      <Filter label={texts.rhythm} options={texts.rhythms} value={rhythm} onChange={setRhythm} />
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
      <Panel title={texts.method}>
        <Choice
          label={texts.cardUsed}
          options={names}
          value={current.cardId}
          onChange={(planCard) => send("saveSettings", { planCard })}
          className="w-full max-w-sm"
        />
      </Panel>
      <Window
        title={chosen ? fill(texts.change, { plan: t.demo[chosen.id] }) : ""}
        isOpen={chosen !== null}
        onClose={() => setChosen(null)}
        footer={
          <Button isPending={isBusy} onPress={confirm}>
            {texts.confirm}
          </Button>
        }
      >
        {chosen && (
          <p>
            {chosen.price
              ? fill(texts.willPay, { amount: write(priceOf(chosen, yearly)), card: cardName })
              : texts.free}
          </p>
        )}
      </Window>
    </>
  );
}
