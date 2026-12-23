import { useMoney } from "@/lib/currency";

export function Categories({ items }: { items: { name: string; total: number }[] }) {
  const write = useMoney();
  const all = items.reduce((sum, { total }) => sum + total, 0);
  return (
    <ul className="space-y-4">
      {items.map(({ name, total }) => (
        <li key={name}>
          <div className="flex justify-between gap-4">
            <span>{name}</span>
            <span>
              <strong>{write(total)}</strong>{" "}
              <span className="inline-block w-12 text-right text-muted">
                {((total / all) * 100).toFixed(1)}%
              </span>
            </span>
          </div>
          <div aria-hidden="true" className="mt-1.5 h-2 rounded-full bg-default">
            <div
              className="h-full min-w-1 rounded-full bg-[var(--chart-out)]"
              style={{ width: `${(total / items[0].total) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
