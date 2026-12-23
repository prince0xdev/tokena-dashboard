import { Stat } from "@/components/ui/Stat";
import { useMoney } from "@/lib/currency";
import { lastDays, moneyIn, moneyOut } from "@/lib/demo/reports";
import type { Transaction } from "@/lib/demo/types";

/** The last 30 days in three numbers. */
export function Totals({ transactions }: { transactions: Transaction[] }) {
  const write = useMoney();
  const month = lastDays(transactions, 30);
  const [received, spent] = [moneyIn(month), moneyOut(month)];
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Stat name="Received in 30 days" value={write(received)} />
      <Stat name="Spent in 30 days" value={write(spent)} />
      <Stat
        name={received >= spent ? "Kept in 30 days" : "Lost in 30 days"}
        value={write(Math.abs(received - spent))}
      />
    </div>
  );
}
