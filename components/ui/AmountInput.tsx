import { Description, Label, NumberField } from "@heroui/react";
import { useCurrency, useRates } from "@/lib/currency";

interface Props {
  label?: string;
  /** Called with US dollars, or NaN when the field is empty. */
  onChange: (dollars: number) => void;
  hint?: string;
}

/** An amount typed in the visitor's currency. */
export function AmountInput({ label = "Amount", onChange, hint }: Props) {
  const [currency] = useCurrency();
  const rate = useRates()[currency];
  return (
    <NumberField
      fullWidth
      minValue={0}
      formatOptions={{ maximumFractionDigits: 2 }}
      onChange={(value) => onChange(value / rate)}
    >
      <Label>
        {label} in {currency}
      </Label>
      <NumberField.Group className="h-10 md:h-9">
        <NumberField.Input placeholder="0" className="px-3 text-base md:text-sm" />
      </NumberField.Group>
      {hint && <Description>{hint}</Description>}
    </NumberField>
  );
}
