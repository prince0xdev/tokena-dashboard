import { ArrowDown, ArrowUp } from "lucide-react";
import { direction, percent } from "@/lib/format";

const COLORS = { up: "text-up", down: "text-down", flat: "text-flat" };

/** A change in percent. The arrow and the hidden text say what the colour says. */
export function Change({ value, digits, className = "" }: { value: number; digits?: number; className?: string }) {
  const way = direction(value);
  const Arrow = way === "up" ? ArrowUp : ArrowDown;
  return (
    <span className={`inline-flex items-center gap-0.5 font-semibold whitespace-nowrap ${COLORS[way]} ${className}`}>
      {way !== "flat" && <Arrow aria-hidden="true" className="size-[1em]" strokeWidth={2.75} />}
      <span className="sr-only">{way === "up" ? "up " : way === "down" ? "down " : ""}</span>
      {percent(value, digits)}
    </span>
  );
}
