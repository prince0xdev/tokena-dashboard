"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AmountInput } from "@/components/ui/AmountInput";
import { FormWindow } from "@/components/ui/FormWindow";
import { useMoney, useRates } from "@/lib/currency";
import { MAX_FRANCS, MIN_FRANCS } from "@/lib/deposit-limits";
import { amount } from "@/lib/format";
import { useLang } from "@/lib/i18n/use-lang";
import { TestNote } from "./TestNote";
import { useCheckout } from "./use-checkout";

export function DepositWindow({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const write = useMoney();
  const { t } = useTranslation();
  const lang = useLang();
  const rate = useRates().XOF;
  const [dollars, setDollars] = useState(NaN);
  const { pay, isLeaving } = useCheckout();
  const francs = Math.round(dollars * rate);
  const isAllowed = francs >= MIN_FRANCS && francs <= MAX_FRANCS;
  const wrong = dollars > 0 && !isAllowed;

  return (
    <FormWindow
      title={t("money.deposit.title")}
      submit={isLeaving ? t("money.deposit.opening") : t("money.deposit.submit")}
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={() => pay({ francs })}
      isReady={isAllowed && !isLeaving}
    >
      <AmountInput
        onChange={setDollars}
        isWrong={wrong}
        hint={
          wrong
            ? t("money.deposit.between", { min: write(MIN_FRANCS / rate), max: write(MAX_FRANCS / rate) })
            : francs > 0
              ? t("money.deposit.francs", { francs: amount(francs, lang) })
              : t("money.deposit.hint")
        }
      />
      <TestNote />
    </FormWindow>
  );
}
