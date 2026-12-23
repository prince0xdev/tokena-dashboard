"use client";

import { useState } from "react";
import { toast } from "@heroui/react";
import { AmountInput } from "@/components/ui/AmountInput";
import { FormWindow } from "@/components/ui/FormWindow";
import { useMoney, useRates } from "@/lib/currency";
import { useDeposit } from "@/lib/deposit";
import { MAX_FRANCS, MIN_FRANCS } from "@/lib/deposit-limits";

export function DepositWindow({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const write = useMoney();
  const rate = useRates().XOF;
  const [, remember] = useDeposit();
  const [dollars, setDollars] = useState(NaN);
  const [isSending, setSending] = useState(false);
  const francs = Math.round(dollars * rate);
  const isAllowed = francs >= MIN_FRANCS && francs <= MAX_FRANCS;
  const wrong = dollars > 0 && !isAllowed;

  const pay = async () => {
    setSending(true);
    try {
      const response = await fetch("/api/deposits", { method: "POST", body: JSON.stringify({ francs }) });
      const answer = (await response.json()) as { id: string; url: string; error?: string };
      if (!response.ok) throw new Error(answer.error);
      remember(() => ({ id: answer.id, dollars }));
      window.location.assign(answer.url);
    } catch (error) {
      setSending(false);
      toast.danger((error instanceof Error && error.message) || "The deposit could not start");
    }
  };

  return (
    <FormWindow
      title="Deposit money"
      submit={isSending ? "Opening FedaPay" : "Continue to FedaPay"}
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={pay}
      staysOpen
      isReady={isAllowed && !isSending}
    >
      <AmountInput
        onChange={setDollars}
        hint={
          wrong
            ? `Choose an amount between ${write(MIN_FRANCS / rate)} and ${write(MAX_FRANCS / rate)}.`
            : francs > 0
              ? `You pay ${francs.toLocaleString("en-US")} CFA francs with mobile money.`
              : "Paid with mobile money, in CFA francs."
        }
      />
      <div className="space-y-1 rounded-lg bg-brand-soft p-3 text-sm">
        <p className="font-semibold text-brand-text">This is a test payment, no real money moves.</p>
        <p>Use the number 0166000001 for a payment that works, any other number for one that is refused.</p>
      </div>
    </FormWindow>
  );
}
