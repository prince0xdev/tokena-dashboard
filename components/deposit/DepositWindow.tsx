"use client";

import { useState } from "react";
import { toast } from "@heroui/react";
import { AmountInput } from "@/components/ui/AmountInput";
import { FormWindow } from "@/components/ui/FormWindow";
import { useMoney, useRates } from "@/lib/currency";
import { amount } from "@/lib/format";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";
import { useDeposit } from "@/lib/deposit";
import { MAX_FRANCS, MIN_FRANCS } from "@/lib/deposit-limits";

export function DepositWindow({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const write = useMoney();
  const { lang, t } = useText();
  const texts = t.money.deposit;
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
      const reason = error instanceof Error ? error.message : "";
      toast.danger(
        reason in texts.errors ? texts.errors[reason as keyof typeof texts.errors] : texts.errors.unknown,
      );
    }
  };

  return (
    <FormWindow
      title={texts.title}
      submit={isSending ? texts.opening : texts.submit}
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
            ? fill(texts.between, { min: write(MIN_FRANCS / rate), max: write(MAX_FRANCS / rate) })
            : francs > 0
              ? fill(texts.francs, { francs: amount(francs, lang) })
              : texts.hint
        }
      />
      <div className="space-y-1 rounded-lg bg-brand-soft p-3 text-sm">
        <p className="font-semibold text-brand-text">{texts.test}</p>
        <p>{texts.numbers}</p>
      </div>
    </FormWindow>
  );
}
