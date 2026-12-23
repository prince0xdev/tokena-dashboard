import { Switch } from "@heroui/react";

interface Props {
  name: string;
  text: string;
  value: boolean;
  onChange: (value: boolean) => void;
}

/** A setting that is on or off. */
export function Toggle({ name, text, value, onChange }: Props) {
  return (
    <Switch isSelected={value} onChange={onChange} className="w-full py-3">
      <Switch.Content className="flex w-full items-center justify-between gap-4 text-base">
        <span>
          <span className="block font-medium">{name}</span>
          <span className="block text-sm text-muted">{text}</span>
        </span>
        <Switch.Control className="shrink-0">
          <Switch.Thumb />
        </Switch.Control>
      </Switch.Content>
    </Switch>
  );
}
