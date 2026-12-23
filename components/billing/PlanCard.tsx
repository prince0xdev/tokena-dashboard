import { Button } from "@heroui/react";
import { Check } from "lucide-react";
import { Status } from "@/components/ui/Status";
import { priceOf, type Plan } from "@/data/plans";
import { useMoney } from "@/lib/currency";

interface Props {
  plan: Plan;
  yearly: boolean;
  isCurrent: boolean;
  onChoose: () => void;
}

export function PlanCard({ plan, yearly, isCurrent, onChoose }: Props) {
  const write = useMoney();
  return (
    <div className={`flex flex-col rounded-lg border p-5 ${isCurrent ? "border-accent" : "border-border"}`}>
      <div className="flex h-7 items-center justify-between">
        <h3 className="text-lg font-bold">{plan.name}</h3>
        {isCurrent && <Status tone="info">Your plan</Status>}
      </div>
      <p className="mt-1 text-muted">{plan.text}</p>
      <p className="mt-4">
        <span className="text-3xl font-bold">{write(priceOf(plan, yearly))}</span>{" "}
        <span className="text-muted">for a {yearly ? "year" : "month"}</span>
      </p>
      <ul className="mt-4 mb-6 flex-1 space-y-2">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <Check aria-hidden="true" className="size-5 shrink-0 text-up" />
            {feature}
          </li>
        ))}
      </ul>
      <Button
        fullWidth
        variant={isCurrent ? "secondary" : "primary"}
        isDisabled={isCurrent}
        onPress={onChoose}
      >
        {isCurrent ? "Current plan" : `Choose ${plan.name}`}
      </Button>
    </div>
  );
}
