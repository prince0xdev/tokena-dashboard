"use client";

import { useState } from "react";
import { toast } from "@heroui/react";
import { AmountInput } from "@/components/ui/AmountInput";
import { Choice } from "@/components/ui/Choice";
import { FormWindow } from "@/components/ui/FormWindow";
import { useMoney } from "@/lib/currency";
import { useAccount } from "@/lib/account/store";
import { useSend } from "@/lib/account/use-send";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";

type Way = "bank" | "card" | "mobile";

export function WithdrawWindow({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const write = useMoney();
  const { methods, money, notices } = useText().t;
  const texts = money.withdraw;
  const ways = { bank: methods.bank, card: methods.card, mobile: methods.mobile };
  const demo = useAccount();
  const send = useSend();
  const [amount, setAmount] = useState(NaN);
  const [method, setMethod] = useState<Way>("bank");
  const tooMuch = amount > demo.balance;

  const submit = async () => {
    const isDone = await send("withdraw", { amount, method });
    if (isDone) toast.success(fill(notices.withdrawn.text, { amount: write(amount) }));
    return isDone;
  };

  return (
    <FormWindow
      title={texts.title}
      submit={texts.submit}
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
        hint={tooMuch ? texts.tooMuch : fill(texts.balance, { balance: write(demo.balance) })}
      />
      <Choice label={texts.to} options={ways} value={method} onChange={setMethod} />
    </FormWindow>
  );
}
