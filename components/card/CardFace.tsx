import { Coins, Snowflake } from "lucide-react";
import type { PaymentCard } from "@/lib/demo/types";

interface Props {
  card: PaymentCard;
  owner: string;
  isVisible: boolean;
}

export function CardFace({ card, owner, isVisible }: Props) {
  const number = isVisible ? card.number : `•••• •••• •••• ${card.number.slice(-4)}`;
  return (
    <div
      style={{ background: card.color }}
      className="relative flex aspect-[1.586] w-full max-w-sm flex-col justify-between overflow-hidden rounded-2xl p-5 text-white"
    >
      <div className="flex items-center justify-between">
        <span className="font-semibold">{card.name}</span>
        <Coins aria-hidden="true" className="size-8" />
      </div>
      <div>
        <p className="text-xl font-semibold tracking-wide whitespace-nowrap">{number}</p>
        <div className="mt-3 flex items-end justify-between gap-4">
          <span className="truncate">{owner}</span>
          <span className="flex shrink-0 gap-4 text-sm">
            <span>{card.expires}</span>
            <span>CVC {isVisible ? card.code : "•••"}</span>
          </span>
        </div>
      </div>
      {card.frozen && (
        <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/60 text-lg font-bold">
          <Snowflake aria-hidden="true" />
          Frozen
        </div>
      )}
    </div>
  );
}
