import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import { Smartphone, WalletMinimal } from "lucide-react";
import { TestNote } from "@/components/deposit/TestNote";
import { useCheckout } from "@/components/deposit/use-checkout";
import { FormWindow } from "@/components/ui/FormWindow";
import { OptionList } from "@/components/ui/OptionList";
import { priceOf, type Plan } from "@/data/plans";
import { useSend } from "@/lib/account/use-send";
import { useMoney, useRates } from "@/lib/currency";
import type { PlanWay } from "@/lib/demo/demo";
import { amount } from "@/lib/format";
import { useLang } from "@/lib/i18n/use-lang";
import { useAccount } from "@/lib/stores/account";

interface Props {
  plan: Plan;
  yearly: boolean;
  onClose: () => void;
}

/** First how to pay, then the payment: at once with the balance, or on the page of FedaPay. */
export function PayPlanWindow({ plan, yearly, onClose }: Props) {
  const write = useMoney();
  const { t } = useTranslation();
  const lang = useLang();
  const { balance } = useAccount();
  const send = useSend();
  const { pay, isLeaving } = useCheckout();
  const dollars = priceOf(plan, yearly);
  const price = write(dollars);
  const francs = amount(Math.round(dollars * useRates().XOF), lang);
  const isPoor = dollars > balance;
  const [way, setWay] = useState<PlanWay>(isPoor ? "fedapay" : "balance");
  const name = t(`demo.${plan.id}`);

  const submit = async () => {
    if (way === "fedapay") return pay({ plan: plan.id, yearly });
    const isDone = await send("changePlan", { id: plan.id, yearly });
    if (isDone) toast.success(t("billing.changed", { plan: name }));
    return isDone;
  };
  const options = [
    {
      id: "balance",
      name: t("billing.ways.balance"),
      text: isPoor
        ? t("billing.ways.balanceLow", { balance: write(balance) })
        : t("billing.ways.balanceText", { balance: write(balance) }),
      icon: <WalletMinimal />,
      isDisabled: isPoor,
    },
    {
      id: "fedapay",
      name: t("billing.ways.fedapay"),
      text: t("billing.ways.fedapayText", { francs }),
      icon: <Smartphone />,
    },
  ];

  return (
    <FormWindow
      title={t("billing.pay", { plan: name })}
      submit={
        way === "balance"
          ? t("billing.payNow", { price })
          : isLeaving
            ? t("money.deposit.opening")
            : t("money.deposit.submit")
      }
      isOpen
      onClose={onClose}
      onSubmit={submit}
      isReady={!isLeaving}
    >
      <p className="flex items-baseline justify-between gap-4 border-b border-separator pb-4">
        <span className="text-muted">{yearly ? t("billing.oneYear") : t("billing.oneMonth")}</span>
        <span className="text-2xl font-bold">{price}</span>
      </p>
      <OptionList
        label={t("billing.how")}
        options={options}
        value={way}
        onChange={(id) => setWay(id as PlanWay)}
      />
      {way === "fedapay" ? <TestNote /> : <p className="text-sm text-muted">{t("billing.renewing")}</p>}
    </FormWindow>
  );
}
