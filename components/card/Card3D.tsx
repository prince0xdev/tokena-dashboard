"use client";

import { useRef } from "react";
import { Snowflake } from "lucide-react";
import { DESIGNS } from "@/data/card-designs";
import type { PaymentCard } from "@/lib/demo/types";
import { CardBack } from "./CardBack";
import { CardFront } from "./CardFront";
import { CardSurface } from "./CardSurface";

/** Layers between the two faces, which give the card its thickness. */
const LAYERS = [-6, -3, 0, 3, 6];

interface Props {
  card: PaymentCard;
  owner: string;
  isFlipped: boolean;
}

export function Card3D({ card, owner, isFlipped }: Props) {
  const scene = useRef<HTMLDivElement>(null);
  const design = DESIGNS[card.design];

  const tilt = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    const style = scene.current?.style;
    style?.setProperty("--turn", `${(x - 0.5) * 44}deg`);
    style?.setProperty("--lean", `${(0.5 - y) * 30}deg`);
    style?.setProperty("--light-x", `${x * 100}%`);
    style?.setProperty("--light-y", `${y * 100}%`);
    if (scene.current) scene.current.dataset.held = "true";
  };
  const rest = () => {
    scene.current?.removeAttribute("style");
    scene.current?.removeAttribute("data-held");
  };

  const frost = card.frozen && (
    <div className="card-frost absolute inset-0 flex items-center justify-center gap-[2cqw] rounded-[4.2cqw] text-[7cqw] font-bold">
      <Snowflake aria-hidden="true" className="size-[9cqw]" />
      Frozen
    </div>
  );
  const faces = [
    { side: "front", hidden: isFlipped, content: <CardFront card={card} owner={owner} /> },
    { side: "back", hidden: !isFlipped, content: <CardBack card={card} isVisible={isFlipped} /> },
  ];

  return (
    <div
      className="card-stage"
      onPointerMove={tilt}
      onPointerDown={tilt}
      onPointerLeave={rest}
      onPointerCancel={rest}
    >
      <div ref={scene} className="card-scene">
        <div className="card-double">
          <div className="card-tilt" style={{ color: design.ink }}>
            <div className="card-flip" data-flipped={isFlipped}>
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
