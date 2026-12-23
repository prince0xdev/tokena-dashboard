import { useTranslation } from "react-i18next";
import { Coins, Nfc } from "lucide-react";
import type { PaymentCard } from "@/lib/demo/types";
import { CardChip } from "./CardChip";

/** What is printed on the front. The parts stand a little above the metal. */
export function CardFront({ card, owner }: { card: PaymentCard; owner: string }) {
  const { t } = useTranslation();
  return (
    <div className="card-raised absolute inset-0 flex flex-col justify-between p-[6cqw]">
      <div className="flex items-start justify-between">
        <span className="flex items-center gap-[2cqw] text-[6.4cqw] leading-none font-bold tracking-tight">
          <Coins aria-hidden="true" className="size-[8cqw]" />
          Tokena
        </span>
        <span className="text-[3.6cqw] leading-[8cqw] font-medium">{t(`methods.${card.id}`)}</span>
      </div>
      <div className="flex items-center gap-[3cqw]">
        <CardChip className="w-[13cqw]" />
        <Nfc aria-hidden="true" className="size-[7cqw]" />
      </div>
      <div className="flex items-end justify-between gap-[4cqw] text-[4.4cqw] leading-tight font-semibold">
        <span className="truncate">{owner}</span>
        <span className="shrink-0">•••• {card.number.slice(-4)}</span>
      </div>
    </div>
  );
}
