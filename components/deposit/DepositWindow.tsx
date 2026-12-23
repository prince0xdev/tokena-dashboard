"use client";

import { useState } from "react";
import { toast } from "@heroui/react";
import { AmountInput } from "@/components/ui/AmountInput";
import { FormWindow } from "@/components/ui/FormWindow";
import { useMoney, useRates } from "@/lib/currency";
import { amount } from "@/lib/format";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";
import { Refusal } from "@/lib/account/check";
import { request } from "@/lib/account/request";
import { useDeposit, type Deposit } from "@/lib/deposit";
import { MAX_FRANCS, MIN_FRANCS } from "@/lib/deposit-limits";

export function DepositWindow({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const write = useMoney();
  const { lang, t } = useText();
  const texts = t.money.deposit;
  const rate = useRates().XOF;
  const [, remember] = useDeposit();
  const [dollars, setDollars] = useState(NaN);
  const [isLeaving, setLeaving] = useState(false);
  const francs = Math.round(dollars * rate);
  const isAllowed = francs >= MIN_FRANCS && francs <= MAX_FRANCS;
  const wrong = dollars > 0 && !isAllowed;

  /** The window stays open while the page of FedaPay loads. */
  const pay = async () => {
    try {
      const answer = await request<Deposit & { url: string }>("POST", "/api/deposits", { francs });
      remember(() => ({ id: answer.id, dollars: answer.dollars }));
      setLeaving(true);
      window.location.assign(answer.url);
    } catch (error) {
      toast.danger(t.errors[error instanceof Refusal ? error.code : "notSaved"]);
    }
    return false;
  };

  return (
    <FormWindow
      title={texts.title}
      submit={isLeaving ? texts.opening : texts.submit}
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={pay}
      isReady={isAllowed && !isLeaving}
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
