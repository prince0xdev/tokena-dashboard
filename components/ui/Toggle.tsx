import { Spinner, Switch } from "@heroui/react";
import { useWaiting } from "@/lib/use-waiting";

interface Props {
  name: string;
  text: string;
  value: boolean;
  onChange: (value: boolean) => unknown;
}

/** A setting that is on or off. */
export function Toggle({ name, text, value, onChange }: Props) {
  const [isWaiting, follow] = useWaiting();
  return (
    <Switch isSelected={value} onChange={(on) => follow(onChange(on))} className="w-full py-3">
      <Switch.Content className="flex w-full items-center justify-between gap-4 text-base">
        <span>
          <span className="block font-medium">{name}</span>
          <span className="block text-sm text-muted">{text}</span>
        </span>
        <span className="flex shrink-0 items-center gap-2">
          {isWaiting && <Spinner size="sm" />}
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
        </span>
      </Switch.Content>
    </Switch>
  );
}
