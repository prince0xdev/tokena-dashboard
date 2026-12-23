import { useState } from "react";
import { Label, Slider } from "@heroui/react";
import { Panel } from "@/components/ui/Panel";
import { Toggle } from "@/components/ui/Toggle";
import { LIMITS } from "@/lib/account/lists";
import { useMoney } from "@/lib/currency";
import type { PaymentCard } from "@/lib/demo/types";
import { fill } from "@/lib/i18n/fill";
import { percent } from "@/lib/format";
import { useText } from "@/lib/i18n/text";

interface Props {
  card: PaymentCard;
  /** Spent with this card in 30 days, in US dollars. */
  spent: number;
  onChange: (change: Partial<PaymentCard>) => void;
}

export function CardControls({ card, spent, onChange }: Props) {
  const write = useMoney();
  const { lang, t } = useText();
  const texts = t.card;
  // The limit is saved when the finger leaves the slider, not at each step.
  const [dragged, setDragged] = useState<number | null>(null);
  const share = Math.min(100, (spent / card.limit) * 100);
  return (
    <Panel title={texts.security}>
      <Toggle
        name={texts.freeze}
        text={texts.freezeText}
        value={card.frozen}
        onChange={(frozen) => onChange({ frozen })}
      />
      <Toggle
        name={texts.online}
        text={texts.onlineText}
        value={card.online}
        onChange={(online) => onChange({ online })}
      />
      <Slider
        className="mt-3 w-full"
        minValue={LIMITS.min}
        maxValue={LIMITS.max}
        step={5_000}
        value={dragged ?? card.limit}
        onChange={(limit) => setDragged(Number(limit))}
        onChangeEnd={(limit) => {
          onChange({ limit: Number(limit) });
          setDragged(null);
        }}
      >
        <Label className="text-base">{texts.limit}</Label>
        <Slider.Output className="text-base font-semibold normal-nums">
          {write(dragged ?? card.limit)}
        </Slider.Output>
        <Slider.Track>
          <Slider.Fill />
          <Slider.Thumb />
        </Slider.Track>
      </Slider>
      <p className={`mt-4 text-sm ${share >= 100 ? "text-down" : "text-muted"}`}>
        {fill(texts.spent, { amount: write(spent), share: percent(share, lang) })}
      </p>
    </Panel>
  );
}
