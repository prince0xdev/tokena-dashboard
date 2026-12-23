import type { CardDesign } from "@/data/card-designs";

/** The metal of a card: its colour, the engraved pattern, and a light that follows the pointer. */
export function CardSurface({ design, isQuiet }: { design: CardDesign; isQuiet?: boolean }) {
  const [light, main, dark] = design.colors;
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden rounded-[4.2cqw]"
      style={{ background: `linear-gradient(128deg, ${light} -8%, ${main} 42%, ${dark} 108%)` }}
    >
      <div className="card-brushed absolute inset-0" />
      <svg
        viewBox="0 0 856 540"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute inset-0 size-full ${isQuiet ? "opacity-35" : ""}`}
      >
        <g fill="none" strokeWidth="1.5">
          <path d={design.pattern} stroke="rgb(0 0 0 / 0.28)" transform="translate(1.2 1.6)" />
          <path d={design.pattern} stroke={design.engraving} />
        </g>
      </svg>
      <div className="card-shine absolute inset-0" />
      <div className="card-rim absolute inset-0 rounded-[inherit]" />
    </div>
  );
}
