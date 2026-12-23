import { useRef, useState } from "react";

/** A move shorter than this, in pixels, is a press and not a drag. */
const PRESS = 6;

/** Tilts the card under the pointer, spins it with a drag and turns it over with a press. */
export function useSpin(isFlipped: boolean, onFlip: (isFlipped: boolean) => void) {
  const scene = useRef<HTMLDivElement>(null);
  const drag = useRef<{ from: number; angle: number; moved: boolean } | null>(null);
  // Half turns since the start: an odd number shows the back.
  const [turns, setTurns] = useState(isFlipped ? 1 : 0);
  if ((turns % 2 !== 0) !== isFlipped) setTurns(turns + 1);

  const rest = () => {
    drag.current = null;
    scene.current?.removeAttribute("style");
    delete scene.current?.dataset.held;
    delete scene.current?.dataset.dragged;
  };

  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    const card = scene.current;
    if (!card) return;
    card.dataset.held = "true";
    card.style.setProperty("--light-x", `${x * 100}%`);
    card.style.setProperty("--light-y", `${y * 100}%`);
    card.style.setProperty("--lean", `${(0.5 - y) * 30}deg`);
    const held = drag.current;
    if (!held) return card.style.setProperty("--turn", `${(x - 0.5) * 44}deg`);
    const distance = event.clientX - held.from;
    if (!held.moved && Math.abs(distance) < PRESS) return;
    held.moved = true;
    held.angle = (distance / card.offsetWidth) * 180;
    card.dataset.dragged = "true";
    card.style.setProperty("--drag", `${held.angle}deg`);
  };

  const press = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { from: event.clientX, angle: 0, moved: false };
  };

  const release = () => {
    const held = drag.current;
    if (!held) return;
    // A third of the way is enough to reach the other side.
    const steps = held.moved ? Math.round(held.angle / 180 + Math.sign(held.angle) * 0.17) : 1;
    rest();
    setTurns(turns + steps);
    if (steps % 2 !== 0) onFlip(!isFlipped);
  };

  const handlers = {
    onPointerDown: press,
    onPointerMove: move,
    onPointerUp: release,
    onPointerCancel: rest,
    onPointerLeave: () => !drag.current && rest(),
  };
  return { scene, turns, handlers };
}
