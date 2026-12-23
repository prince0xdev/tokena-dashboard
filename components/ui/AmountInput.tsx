import { useTranslation } from "react-i18next";
import { Description, Label, NumberField } from "@heroui/react";
import { useRates } from "@/lib/currency";
import { useCurrency } from "@/lib/stores/preferences";

interface Props {
  label?: string;
  /** Called with US dollars, or NaN when the field is empty. */
  onChange: (dollars: number) => void;
  hint?: string;
}

/** An amount typed in the visitor's currency. */
export function AmountInput({ label, onChange, hint }: Props) {
  const { t } = useTranslation();
  const currency = useCurrency();
  const rate = useRates()[currency];
  return (
    <NumberField
      fullWidth
      minValue={0}
      formatOptions={{ maximumFractionDigits: 2 }}
      onChange={(value) => onChange(value / rate)}
    >
      <Label>{t("common.amountIn", { label: label ?? t("common.amount"), currency })}</Label>
      <NumberField.Group className="h-10 md:h-9">
        <NumberField.Input placeholder="0" className="px-3 text-base md:text-sm" />
      </NumberField.Group>
      {hint && <Description>{hint}</Description>}
    </NumberField>
  );
}
