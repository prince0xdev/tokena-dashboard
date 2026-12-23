"use client";

import { useState } from "react";
import { toast } from "@heroui/react";
import { AmountInput } from "@/components/ui/AmountInput";
import { Choice } from "@/components/ui/Choice";
import { FormWindow } from "@/components/ui/FormWindow";
import { useMoney } from "@/lib/currency";
import { notify, record } from "@/lib/demo/actions";
import { useDemo } from "@/lib/demo/use-demo";

const METHODS = { bank: "Bank transfer", card: "Debit card", mobile: "Mobile money" };

export function WithdrawWindow({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const write = useMoney();
  const [demo, change] = useDemo();
  const [amount, setAmount] = useState(NaN);
  const [method, setMethod] = useState<keyof typeof METHODS>("bank");
  const tooMuch = amount > demo.balance;

  const submit = () => {
    const text = `${write(amount)} sent to you.`;
    change((account) => {
      const sent = record(account, {
        label: "Withdrawal",
        category: "Transfer",
        kind: "withdrawal",
        amount: -amount,
        method: METHODS[method],
      });
      return notify(sent, { kind: "payments", title: "Withdrawal sent", text, href: "/Activities" });
    });
    toast.success(text);
  };

  return (
    <FormWindow
      title="Withdraw money"
      submit="Withdraw"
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
        hint={tooMuch ? "This is more than your balance." : `Your balance: ${write(demo.balance)}`}
      />
      <Choice label="To" options={METHODS} value={method} onChange={setMethod} />
    </FormWindow>
  );
}
