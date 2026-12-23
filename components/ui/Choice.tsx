import { Label, ListBox, Select } from "@heroui/react";

interface Props<T extends string> {
  label: string;
  hideLabel?: boolean;
  options: Record<T, string>;
  value: T;
  onChange: (value: T) => void;
  /** Text shown in place of the chosen option. */
  text?: string;
  icon?: React.ReactNode;
  className?: string;
}

export function Choice<T extends string>(props: Props<T>) {
  const { label, hideLabel, options, value, onChange, text, icon, className = "w-full" } = props;
  return (
    <Select
      aria-label={hideLabel ? label : undefined}
      value={value}
      onChange={(next) => next && onChange(next as T)}
      className={className}
    >
      {!hideLabel && <Label>{label}</Label>}
      <Select.Trigger className="h-10 md:h-9 items-center px-3 text-sm">
        <Select.Value>{text ?? options[value]}</Select.Value>
        <Select.Indicator className="size-4">{icon}</Select.Indicator>
      </Select.Trigger>
      <Select.Popover placement="bottom end" className="min-w-52">
        <ListBox>
          {Object.entries<string>(options).map(([id, name]) => (
            <ListBox.Item key={id} id={id} textValue={name}>
              {name}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  );
}
