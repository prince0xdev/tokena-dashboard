import { Chip } from "@heroui/react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { percent } from "@/lib/format";
import { useLang } from "@/lib/i18n/use-lang";

/** A change in percent on a green or red pill. The sign says the same thing as the colour. */
export function Change({ value, withIcon }: { value: number; withIcon?: boolean }) {
  const lang = useLang();
  const up = value >= 0;
  const Icon = up ? TrendingUp : TrendingDown;
  return (
    <Chip
      className={`h-7 gap-1 rounded-full px-1.5 text-sm font-medium whitespace-nowrap ${up ? "bg-up-soft text-up" : "bg-down-soft text-down"}`}
    >
      <Chip.Label className="p-0">{`${up ? "+" : "−"}${percent(Math.abs(value), lang, 2)}`}</Chip.Label>
      {withIcon && <Icon aria-hidden="true" className="size-4 shrink-0" />}
    </Chip>
  );
}
