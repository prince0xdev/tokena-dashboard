import { Spinner, ToggleButton } from "@heroui/react";
import type { LucideIcon } from "lucide-react";
import { useWaiting } from "@/lib/use-waiting";

interface Props {
  label: string;
  isOn: boolean;
  onChange: () => unknown;
  icon: LucideIcon;
}

/** An icon that is filled once pressed. */
export function Mark({ label, isOn, onChange, icon: Icon }: Props) {
  const [isWaiting, follow] = useWaiting();
  return (
    <ToggleButton
      isIconOnly
      variant="ghost"
      aria-label={label}
      isSelected={isOn}
      onChange={() => follow(onChange())}
    >
      {isWaiting ? <Spinner size="sm" color="current" /> : <Icon className={isOn ? "fill-current" : ""} />}
    </ToggleButton>
  );
}
