import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Status } from "@/components/ui/Status";
import { priceOf, type Plan } from "@/data/plans";
import { useMoney } from "@/lib/currency";

interface Props {
  plan: Plan;
  yearly: boolean;
  isCurrent: boolean;
  isNext: boolean;
  onChoose: () => void;
}

export function PlanCard({ plan, yearly, isCurrent, isNext, onChoose }: Props) {
  const write = useMoney();
  const { t } = useTranslation();

  return (
    <div className={`flex flex-col rounded-lg border p-5 ${isCurrent ? "border-accent" : "border-border"}`}>
      <div className="flex h-7 items-center justify-between">
        <h3 className="text-lg font-bold">{t(`demo.${plan.id}`)}</h3>
        {isCurrent && <Status tone="info">{t("billing.yours")}</Status>}
      </div>
      <p className="mt-1 text-muted">{t(`billing.plans.${plan.id}.text`)}</p>
      <p className="mt-4">
        <span className="text-3xl font-bold">{write(priceOf(plan, yearly))}</span>{" "}
        <span className="text-muted">{yearly ? t("billing.perYear") : t("billing.perMonth")}</span>
      </p>
      <ul className="mt-4 mb-6 flex-1 space-y-2">
        {t(`billing.plans.${plan.id}.features`, { returnObjects: true }).map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <Check aria-hidden="true" className="size-5 shrink-0 text-up" />
            {feature}
          </li>
        ))}
      </ul>
      <Button
        fullWidth
        variant={isCurrent ? "outline" : "primary"}
        isDisabled={isCurrent || isNext}
        onPress={onChoose}
      >
        {isCurrent
          ? t("billing.current")
          : isNext
            ? t("billing.next")
            : t("billing.choose", { plan: t(`demo.${plan.id}`) })}
      </Button>
    </div>
  );
}
