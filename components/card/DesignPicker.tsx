import { Radio, RadioGroup } from "@heroui/react";
import { DESIGNS, type DesignId } from "@/data/card-designs";
import { useText } from "@/lib/i18n/text";
import { CardSurface } from "./CardSurface";

interface Props {
  value: DesignId;
  onChange: (design: DesignId) => void;
}

export function DesignPicker({ value, onChange }: Props) {
  const texts = useText().t.card;
  return (
    <RadioGroup
      aria-label={texts.cardDesign}
      orientation="horizontal"
      value={value}
      onChange={(design) => onChange(design as DesignId)}
      className="grid grid-cols-4 gap-3"
    >
      {Object.entries(DESIGNS).map(([id, design]) => (
        <Radio key={id} value={id} className="m-0 w-full cursor-pointer">
          <Radio.Content className="flex w-full flex-col items-center gap-2 text-sm">
            <span
              className={`@container relative block aspect-[1.586] w-full rounded-md outline-offset-3 ${id === value ? "outline-2 outline-accent" : ""}`}
            >
              <CardSurface design={design} />
            </span>
            <span className={id === value ? "font-semibold" : "text-muted"}>
              {texts.designs[id as DesignId]}
            </span>
          </Radio.Content>
        </Radio>
      ))}
    </RadioGroup>
  );
}
