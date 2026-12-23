"use client";

import { useTranslation } from "react-i18next";
import { Snowflake } from "lucide-react";
import { DESIGNS } from "@/data/card-designs";
import type { PaymentCard } from "@/lib/demo/types";
import { CardBack } from "./CardBack";
import { CardFront } from "./CardFront";
import { CardSurface } from "./CardSurface";
import { useSpin } from "./use-spin";

/** Layers between the two faces, which give the card its thickness. */
const LAYERS = [-6, -3, 0, 3, 6];

interface Props {
  card: PaymentCard;
  owner: string;
  isFlipped: boolean;
  isVisible: boolean;
  onFlip: (isFlipped: boolean) => void;
}

export function Card3D({ card, owner, isFlipped, isVisible, onFlip }: Props) {
  const { scene, turns, handlers } = useSpin(isFlipped, onFlip);
  const design = DESIGNS[card.design];
  const { t } = useTranslation();
  const frost = card.frozen && (
    <div className="card-frost absolute inset-0 flex items-center justify-center gap-[2cqw] rounded-[4.2cqw] text-[7cqw] font-bold">
      <Snowflake aria-hidden="true" className="size-[9cqw]" />
      {t("card.frozen")}
    </div>
  );
  const faces = [
    { side: "front", hidden: isFlipped, content: <CardFront card={card} owner={owner} /> },
    { side: "back", hidden: !isFlipped, content: <CardBack card={card} isVisible={isVisible} /> },
  ];

  return (
    <div className="card-stage" {...handlers}>
      <div ref={scene} className="card-scene">
        <div className="card-double">
          <div className="card-tilt" style={{ color: design.ink }}>
            <div className="card-flip" style={{ "--turns": turns } as React.CSSProperties}>
              {LAYERS.map((z) => (
                <div
                  key={z}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-[4.2cqw]"
                  style={{ transform: `translateZ(${z}px)`, background: design.edge }}
                />
              ))}
              {faces.map(({ side, hidden, content }) => (
                <div key={side} className={`card-face card-${side}`} aria-hidden={hidden}>
                  <CardSurface design={design} isQuiet={side === "back"} />
                  {content}
                  {frost}
                </div>
              ))}
            </div>
          </div>
        </div>{" "}
        <div aria-hidden="true" className="card-shadow" />
      </div>
    </div>
  );
}
