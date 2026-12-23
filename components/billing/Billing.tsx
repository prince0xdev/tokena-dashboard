"use client";

import { useState } from "react";
import { Button, toast } from "@heroui/react";
import { Choice } from "@/components/ui/Choice";
import { Filter } from "@/components/ui/Filter";
import { Panel } from "@/components/ui/Panel";
import { Window } from "@/components/ui/Window";
import { PLANS, priceOf, type Plan } from "@/data/plans";
import { useMoney } from "@/lib/currency";
import { useDemo } from "@/lib/demo/use-demo";
import { changePlan } from "@/lib/demo/plan";
import { PlanCard } from "./PlanCard";

const RHYTHMS = { month: "Monthly", year: "Yearly, 2 months free" };

export function Billing() {
  const write = useMoney();
  const [{ plan: current, cards }, change] = useDemo();
  const [rhythm, setRhythm] = useState<keyof typeof RHYTHMS>(current.yearly ? "year" : "month");
  const [chosen, setChosen] = useState<Plan | null>(null);
  const yearly = rhythm === "year";
  const card = cards.find(({ id }) => id === current.cardId) ?? cards[0];
  const names = Object.fromEntries(
    cards.map(({ id, name, number }) => [id, `${name}, ending in ${number.slice(-4)}`]),
  );

  const confirm = () => {
    if (!chosen) return;
    if (card.frozen && chosen.price > 0) {
      toast.danger(`Payment refused. Your ${card.name.toLowerCase()} is frozen.`);
    } else {
      change((demo) => changePlan(demo, chosen, yearly));
      toast.success(`You are now on the ${chosen.name} plan`);
    }
    setChosen(null);
  };

  return (
    <>
      <Filter label="Payment rhythm" options={RHYTHMS} value={rhythm} onChange={setRhythm} />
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
      <Panel title="Payment method">
        <Choice
          label="Card used for the plan"
          options={names}
          value={current.cardId}
          onChange={(cardId) => change((demo) => ({ ...demo, plan: { ...demo.plan, cardId } }))}
          className="w-full max-w-sm"
        />
      </Panel>
      <Window
        title={`Change to ${chosen?.name}`}
        isOpen={chosen !== null}
        onClose={() => setChosen(null)}
        footer={<Button onPress={confirm}>Confirm</Button>}
      >
        {chosen && (
          <p>
            {chosen.price
              ? `${write(priceOf(chosen, yearly))} will be paid now with your ${card.name.toLowerCase()}. The invoice will be in your invoices.`
              : "Nothing to pay. You keep your data."}
          </p>
        )}
      </Window>
    </>
  );
}
