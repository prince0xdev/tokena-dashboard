import { useMemo } from "react";
import { NumberParser } from "@internationalized/number";
import { useTranslation } from "react-i18next";
import { Description, FieldError, Label, NumberField } from "@heroui/react";
import { useRates } from "@/lib/currency";
import { NUMBERS } from "@/lib/i18n/lang";
import { useLang } from "@/lib/i18n/use-lang";
import { useCurrency } from "@/lib/stores/preferences";

interface Props {
  label?: string;
  /** Called at each key with US dollars, or NaN when the field is empty. */
  onChange: (dollars: number) => void;
  hint?: string;
  isWrong?: boolean;
}

const FORMAT = { maximumFractionDigits: 2 };

/** An amount typed in the visitor's currency. */
export function AmountInput({ label, onChange, hint, isWrong }: Props) {
  const { t } = useTranslation();
  const currency = useCurrency();
  const rate = useRates()[currency];
  const lang = useLang();
  const parser = useMemo(() => new NumberParser(NUMBERS[lang], FORMAT), [lang]);
  return (
    <NumberField
      fullWidth
      minValue={0}
      formatOptions={FORMAT}
      isInvalid={isWrong}
      onChange={(value) => onChange(value / rate)}
    >
      <Label>{t("common.amountIn", { label: label ?? t("common.amount"), currency })}</Label>
      <NumberField.Group
        className="h-10 md:h-9"
        // The field itself only tells its value once it is left: the button would wait for one more click.
        onInput={({ target }) => onChange(parser.parse((target as HTMLInputElement).value) / rate)}
      >
        <NumberField.Input placeholder="0" className="px-3 text-base md:text-sm" />
      </NumberField.Group>
      {hint && (isWrong ? <FieldError>{hint}</FieldError> : <Description>{hint}</Description>)}
    </NumberField>
  );
}
