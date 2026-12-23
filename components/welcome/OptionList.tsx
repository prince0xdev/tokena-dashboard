import { Label, Radio, RadioGroup } from "@heroui/react";

export interface Option {
  id: string;
  name: string;
  icon: React.ReactNode;
}

interface Props {
  label: string;
  hideLabel?: boolean;
  options: Option[];
  value: string;
  onChange: (id: string) => void;
}

export function OptionList({ label, hideLabel, options, value, onChange }: Props) {
  return (
    <RadioGroup
      aria-label={hideLabel ? label : undefined}
      value={value}
      onChange={onChange}
      className="flex w-full flex-col gap-2"
    >
      {!hideLabel && <Label className="mb-1">{label}</Label>}
      {options.map(({ id, name, icon }) => (
        <Radio key={id} value={id} className="m-0 w-full">
          <Radio.Content
            className={`flex h-16 w-full gap-4 rounded-lg border px-5 text-base transition-colors ${id === value ? "border-accent bg-brand-soft" : "border-transparent bg-default hover:border-border"}`}
          >
            <span aria-hidden="true" className={id === value ? "text-brand-text" : "text-muted"}>
              {icon}
            </span>
            <span className="flex-1">{name}</span>
            <Radio.Control className={`size-5 rounded-full ${id === value ? "" : "ring-1 ring-muted/60"}`}>
              <Radio.Indicator className="before:rounded-full" />
            </Radio.Control>
          </Radio.Content>
        </Radio>
      ))}
    </RadioGroup>
  );
}
