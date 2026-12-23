import { Stat } from "@/components/ui/Stat";
import { useMoney } from "@/lib/currency";
import { lastDays, moneyIn, moneyOut } from "@/lib/demo/reports";
import type { Transaction } from "@/lib/demo/types";
import { useText } from "@/lib/i18n/text";

/** The last 30 days in three numbers. */
export function Totals({ transactions }: { transactions: Transaction[] }) {
  const write = useMoney();
  const texts = useText().t.activities;
  const month = lastDays(transactions, 30);
  const [received, spent] = [moneyIn(month), moneyOut(month)];
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Stat name={texts.received} value={write(received)} />
      <Stat name={texts.spent} value={write(spent)} />
      <Stat name={received >= spent ? texts.kept : texts.lost} value={write(Math.abs(received - spent))} />
    </div>
  );
}
