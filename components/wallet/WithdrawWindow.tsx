"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import { AmountInput } from "@/components/ui/AmountInput";
import { Choice } from "@/components/ui/Choice";
import { FormWindow } from "@/components/ui/FormWindow";
import { useSend } from "@/lib/account/use-send";
import { useMoney, useRates } from "@/lib/currency";
import { useAccount } from "@/lib/stores/account";
import { useCurrency } from "@/lib/stores/preferences";

type Way = "bank" | "card" | "mobile";

export function WithdrawWindow({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const write = useMoney();
  const { t } = useTranslation();
  const ways = { bank: t("methods.bank"), card: t("methods.card"), mobile: t("methods.mobile") };
  const demo = useAccount();
  const send = useSend();
  const [typed, setAmount] = useState(NaN);
  const [method, setMethod] = useState<Way>("bank");
  const rate = useRates()[useCurrency()];
  // The balance on the screen is rounded: typing it means taking everything.
  const amount = Math.abs(typed - demo.balance) * rate < 1 ? demo.balance : typed;
  const tooMuch = amount > demo.balance;

  const submit = async () => {
    const isDone = await send("withdraw", { amount, method });
    if (isDone) toast.success(t("notices.withdrawn.text", { amount: write(amount) }));
    return isDone;
  };

  return (
    <FormWindow
      title={t("money.withdraw.title")}
      submit={t("money.withdraw.submit")}
      isOpen={isOpen}
      onClose={() => {
        setAmount(NaN);
        onClose();
      }}
      onSubmit={submit}
      isReady={amount > 0 && !tooMuch}
    >
      <AmountInput
        onChange={setAmount}
        isWrong={tooMuch}
        hint={
          tooMuch
            ? t("money.withdraw.tooMuch")
            : t("money.withdraw.balance", { balance: write(demo.balance) })
        }
      />
      <Choice label={t("money.withdraw.to")} options={ways} value={method} onChange={setMethod} />
    </FormWindow>
  );
}
