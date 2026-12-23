import { Button } from "@heroui/react";
import { Check } from "lucide-react";
import { Status } from "@/components/ui/Status";
import { priceOf, type Plan } from "@/data/plans";
import { useMoney } from "@/lib/currency";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";

interface Props {
  plan: Plan;
  yearly: boolean;
  isCurrent: boolean;
  onChoose: () => void;
}

export function PlanCard({ plan, yearly, isCurrent, onChoose }: Props) {
  const write = useMoney();
  const { t } = useText();
  const texts = t.billing;
  const name = t.demo[plan.id];
  const { text, features } = texts.plans[plan.id];
  return (
    <div className={`flex flex-col rounded-lg border p-5 ${isCurrent ? "border-accent" : "border-border"}`}>
      <div className="flex h-7 items-center justify-between">
        <h3 className="text-lg font-bold">{name}</h3>
        {isCurrent && <Status tone="info">{texts.yours}</Status>}
      </div>
      <p className="mt-1 text-muted">{text}</p>
      <p className="mt-4">
        <span className="text-3xl font-bold">{write(priceOf(plan, yearly))}</span>{" "}
        <span className="text-muted">{yearly ? texts.perYear : texts.perMonth}</span>
      </p>
      <ul className="mt-4 mb-6 flex-1 space-y-2">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <Check aria-hidden="true" className="size-5 shrink-0 text-up" />
            {feature}
          </li>
        ))}
      </ul>
      <Button fullWidth variant={isCurrent ? "outline" : "primary"} isDisabled={isCurrent} onPress={onChoose}>
        {isCurrent ? texts.current : fill(texts.choose, { plan: name })}
      </Button>
    </div>
  );
}
