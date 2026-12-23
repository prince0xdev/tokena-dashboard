import { useTranslation } from "react-i18next";
import { useMoney } from "@/lib/currency";
import type { Category } from "@/lib/demo/types";
import { percent } from "@/lib/format";
import { useLang } from "@/lib/i18n/use-lang";

export function Categories({ items }: { items: { category: Category; total: number }[] }) {
  const write = useMoney();
  const { t } = useTranslation();
  const lang = useLang();
  const all = items.reduce((sum, { total }) => sum + total, 0);
  return (
    <ul className="space-y-4">
      {items.map(({ category, total }) => (
        <li key={category}>
          <div className="flex justify-between gap-4">
            <span>{t(`categories.${category}`)}</span>
            <span>
              <strong>{write(total)}</strong>{" "}
              <span className="inline-block w-14 text-right text-muted">
                {percent((total / all) * 100, lang, 1)}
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
