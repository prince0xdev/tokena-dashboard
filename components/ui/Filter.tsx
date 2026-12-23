import { ToggleButton, ToggleButtonGroup } from "@heroui/react";

interface Props<T extends string> {
  label: string;
  options: Record<T, string>;
  value: T;
  onChange: (value: T) => void;
  size?: "sm" | "md";
}

/** A row of buttons where one is always chosen. */
export function Filter<T extends string>({ label, options, value, onChange, size }: Props<T>) {
  return (
    <div className="max-w-full overflow-x-auto">
      <ToggleButtonGroup
        aria-label={label}
        size={size}
        selectionMode="single"
        disallowEmptySelection
        selectedKeys={[value]}
        onSelectionChange={(keys) => onChange([...keys][0] as T)}
      >
        {Object.entries<string>(options).map(([id, name]) => (
          <ToggleButton key={id} id={id}>
            {name}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </div>
  );
}
