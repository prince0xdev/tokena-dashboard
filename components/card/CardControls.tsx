import { Label, Slider } from "@heroui/react";
import { Panel } from "@/components/ui/Panel";
import { Toggle } from "@/components/ui/Toggle";
import { useMoney } from "@/lib/currency";
import type { PaymentCard } from "@/lib/demo/types";

interface Props {
  card: PaymentCard;
  /** Spent with this card in 30 days, in US dollars. */
  spent: number;
  onChange: (change: Partial<PaymentCard>) => void;
}

export function CardControls({ card, spent, onChange }: Props) {
  const write = useMoney();
  const share = Math.min(100, (spent / card.limit) * 100);
  return (
    <Panel title="Security and limit">
      <Toggle
        name="Freeze the card"
        text="No payment goes through until you turn this off."
        value={card.frozen}
        onChange={(frozen) => onChange({ frozen })}
      />
      <Toggle
        name="Online payments"
        text="Let this card pay on websites and in apps."
        value={card.online}
        onChange={(online) => onChange({ online })}
      />
      <Slider
        className="mt-3 w-full"
        minValue={5_000}
        maxValue={200_000}
        step={5_000}
        value={card.limit}
        onChange={(limit) => onChange({ limit: Number(limit) })}
      >
        <Label className="text-base">Limit for 30 days</Label>
        <Slider.Output className="text-base font-semibold normal-nums">{write(card.limit)}</Slider.Output>
        <Slider.Track>
          <Slider.Fill />
          <Slider.Thumb />
        </Slider.Track>
      </Slider>
      <p className={`mt-4 text-sm ${share >= 100 ? "text-down" : "text-muted"}`}>
        {write(spent)} spent, {share.toFixed(0)}% of the limit.
      </p>
    </Panel>
  );
}
