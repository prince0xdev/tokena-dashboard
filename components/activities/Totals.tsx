import { useTranslation } from "react-i18next";
import { Stat } from "@/components/ui/Stat";
import { useMoney } from "@/lib/currency";
import { lastDays, moneyIn, moneyOut } from "@/lib/demo/reports";
import type { Transaction } from "@/lib/demo/types";

/** The last 30 days in three numbers. */
export function Totals({ transactions }: { transactions: Transaction[] }) {
  const write = useMoney();
  const { t } = useTranslation();
  const month = lastDays(transactions, 30);
  const [received, spent] = [moneyIn(month), moneyOut(month)];
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Stat name={t("activities.received")} value={write(received)} />
      <Stat name={t("activities.spent")} value={write(spent)} />
      <Stat
        name={received >= spent ? t("activities.kept") : t("activities.lost")}
        value={write(Math.abs(received - spent))}
      />
    </div>
  );
}
