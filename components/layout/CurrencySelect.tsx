"use client";

import { ListBox, Select } from "@heroui/react";
import { CURRENCIES } from "@/lib/format";
import { useCurrency } from "@/lib/currency";
import type { Currency } from "@/lib/types";

export function CurrencySelect() {
  const [currency, setCurrency] = useCurrency();
  return (
    <Select aria-label="Currency" value={currency} onChange={(value) => value && setCurrency(value as Currency)}>
      <Select.Trigger className="min-w-24">
        <Select.Value>{currency}</Select.Value>
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover placement="bottom end" className="min-w-56">
        <ListBox>
          {Object.entries(CURRENCIES).map(([code, name]) => (
            <ListBox.Item key={code} id={code} textValue={`${code} ${name}`}>
              <span className="w-10 font-semibold">{code}</span>
              <span className="text-muted">{name}</span>
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  );
}
