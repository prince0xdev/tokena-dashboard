"use client";

import { useState } from "react";
import { toast } from "@heroui/react";
import { AmountInput } from "@/components/ui/AmountInput";
import { Choice } from "@/components/ui/Choice";
import { FormWindow } from "@/components/ui/FormWindow";
import { useMoney } from "@/lib/currency";
import { notify, record } from "@/lib/demo/actions";
import { useDemo } from "@/lib/demo/use-demo";

export type Transfer = "deposit" | "withdrawal";

const METHODS = { bank: "Bank transfer", card: "Debit card", mobile: "Mobile money" };

export function TransferWindow({ transfer, onClose }: { transfer: Transfer | null; onClose: () => void }) {
  const write = useMoney();
  const [demo, change] = useDemo();
  const [amount, setAmount] = useState(NaN);
  const [method, setMethod] = useState<keyof typeof METHODS>("bank");
  const [kind, setKind] = useState<Transfer>("deposit");
  if (transfer && transfer !== kind) setKind(transfer);

  const deposit = kind === "deposit";
  const tooMuch = !deposit && amount > demo.balance;
  const close = () => {
    setAmount(NaN);
    onClose();
  };
  const submit = () => {
    const sum = write(amount);
    const text = deposit ? `${sum} added to your balance.` : `${sum} sent to you.`;
    change((account) =>
      notify(
        record(account, {
          label: deposit ? "Deposit" : "Withdrawal",
          category: "Transfer",
          kind,
          amount: deposit ? amount : -amount,
          method: METHODS[method],
        }),
        {
          kind: "payments",
          title: deposit ? "Deposit received" : "Withdrawal sent",
          text,
          href: "/Activities",
        },
      ),
    );
    toast.success(text);
  };

  return (
    <FormWindow
      title={deposit ? "Deposit money" : "Withdraw money"}
      submit={deposit ? "Deposit" : "Withdraw"}
      isOpen={transfer !== null}
      onClose={close}
      onSubmit={submit}
      isReady={amount > 0 && !tooMuch}
    >
      <AmountInput
        onChange={setAmount}
        hint={tooMuch ? "This is more than your balance." : `Your balance: ${write(demo.balance)}`}
      />
      <Choice label={deposit ? "From" : "To"} options={METHODS} value={method} onChange={setMethod} />
    </FormWindow>
  );
}
