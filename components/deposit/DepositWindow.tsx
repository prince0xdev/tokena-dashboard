"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import { AmountInput } from "@/components/ui/AmountInput";
import { FormWindow } from "@/components/ui/FormWindow";
import { Refusal } from "@/lib/account/check";
import { request } from "@/lib/account/request";
import { useMoney, useRates } from "@/lib/currency";
import { MAX_FRANCS, MIN_FRANCS } from "@/lib/deposit-limits";
import { amount } from "@/lib/format";
import { useLang } from "@/lib/i18n/use-lang";
import { useDepositStore, type Deposit } from "@/lib/stores/deposit";

export function DepositWindow({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const write = useMoney();
  const { t } = useTranslation();
  const lang = useLang();
  const rate = useRates().XOF;
  const [dollars, setDollars] = useState(NaN);
  const [isLeaving, setLeaving] = useState(false);
  const francs = Math.round(dollars * rate);
  const isAllowed = francs >= MIN_FRANCS && francs <= MAX_FRANCS;
  const wrong = dollars > 0 && !isAllowed;

  /** The window stays open while the page of FedaPay loads. */
  const pay = async () => {
    try {
      const answer = await request<Deposit & { url: string }>("POST", "/api/deposits", { francs });
      useDepositStore.setState({ deposit: { id: answer.id, dollars: answer.dollars } });
      setLeaving(true);
      window.location.assign(answer.url);
      // The loader stays until FedaPay is there. The browser can bring this page back as it was.
      await new Promise((resolve) => window.addEventListener("pageshow", resolve, { once: true }));
      setLeaving(false);
    } catch (error) {
      toast.danger(t(`errors.${error instanceof Refusal ? error.code : "notSaved"}`));
    }
    return false;
  };

  return (
    <FormWindow
      title={t("money.deposit.title")}
      submit={isLeaving ? t("money.deposit.opening") : t("money.deposit.submit")}
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={pay}
      isReady={isAllowed && !isLeaving}
    >
      <AmountInput
        onChange={setDollars}
        hint={
          wrong
            ? t("money.deposit.between", { min: write(MIN_FRANCS / rate), max: write(MAX_FRANCS / rate) })
            : francs > 0
              ? t("money.deposit.francs", { francs: amount(francs, lang) })
              : t("money.deposit.hint")
        }
      />
      <div className="space-y-1 rounded-lg bg-brand-soft p-3 text-sm">
        <p className="font-semibold text-brand-text">{t("money.deposit.test")}</p>
        <p>{t("money.deposit.numbers")}</p>
      </div>
    </FormWindow>
  );
}
