import { CardSurface } from "@/components/card/CardSurface";
import { DESIGNS } from "@/data/card-designs";

/** The four card designs, cut into simple shapes. */
const SHAPES = [
  { design: DESIGNS.ivory, shape: "rounded-lg" },
  { design: DESIGNS.cobalt, shape: "rounded-full" },
  { design: DESIGNS.terracotta, shape: "rounded-t-full" },
  { design: DESIGNS.graphite, shape: "rounded-lg rounded-br-full" },
];

export function Shapes() {
  return (
    <div aria-hidden="true" className="mx-auto grid w-fit grid-cols-2 gap-1">
      {SHAPES.map(({ design, shape }) => (
        <div key={design.edge} className={`@container relative size-12 overflow-hidden ${shape}`}>
          <CardSurface design={design} />
        </div>
      ))}
    </div>
  );
}
