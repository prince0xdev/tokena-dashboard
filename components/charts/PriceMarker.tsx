interface Props {
  x: number;
  y: number;
  color: string;
  value: string;
  date: string;
}

export function PriceMarker({ x, y, color, value, date }: Props) {
  return (
    <div aria-hidden="true" className="pointer-events-none">
      <div className="absolute inset-y-0 w-px bg-muted" style={{ left: `${x}%` }} />
      <div
        className="absolute size-3 -translate-1/2 rounded-full ring-2 ring-overlay"
        style={{ left: `${x}%`, top: `${y}%`, background: color }}
      />
      <div
        className="absolute -top-2 z-10 rounded-lg bg-foreground px-3 py-1.5 text-sm whitespace-nowrap text-background"
        style={{ left: `${x}%`, transform: `translate(-${x}%, -100%)` }}
      >
        <strong className="font-semibold">{value}</strong> <span className="opacity-75">{date}</span>
      </div>
    </div>
  );
}
