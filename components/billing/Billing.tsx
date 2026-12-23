"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Filter } from "@/components/ui/Filter";
import { PLANS, type Plan } from "@/data/plans";
import { useAccount } from "@/lib/stores/account";
import { PayPlanWindow } from "./PayPlanWindow";
import { PlanCard } from "./PlanCard";
import { StopPlanWindow } from "./StopPlanWindow";
import { Subscription } from "./Subscription";

export function Billing() {
  const { t } = useTranslation();
  const { plan: current } = useAccount();
  const [rhythm, setRhythm] = useState<"month" | "year">(current.yearly ? "year" : "month");
  const [chosen, setChosen] = useState<{ plan: Plan; yearly: boolean } | null>(null);
  const [isStopping, setStopping] = useState(false);
  const yearly = rhythm === "year";
  const isCurrent = (plan: Plan) => plan.id === current.id && (yearly === current.yearly || plan.price === 0);
  const extend = () => {
    const plan = PLANS.find(({ id }) => id === current.id);
    if (plan) setChosen({ plan, yearly: current.yearly });
  };

  return (
    <>
      <Subscription onExtend={extend} onStop={() => setStopping(true)} />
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
            isCurrent={isCurrent(plan)}
            // The free plan comes by itself after one that has been stopped.
            isNext={
              plan.price === 0 && current.until !== null && !current.renews && current.way === "balance"
            }
            onChoose={() => (plan.price ? setChosen({ plan, yearly }) : setStopping(true))}
          />
        ))}
      </div>
      {chosen && <PayPlanWindow {...chosen} onClose={() => setChosen(null)} />}
      <StopPlanWindow isOpen={isStopping} onClose={() => setStopping(false)} />
    </>
  );
}
