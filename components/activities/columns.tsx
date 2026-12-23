import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { Money } from "@/components/ui/Money";
import type { Column } from "@/components/ui/DataTable";
import { longDate } from "@/lib/demo/dates";
import type { Transaction } from "@/lib/demo/types";

export const COLUMNS: Column<Transaction>[] = [
  {
    name: "Activity",
    cell: ({ label, category, amount }) => {
      const Icon = amount > 0 ? ArrowDownLeft : ArrowUpRight;
      return (
        <span className="flex items-center gap-3">
          <span className={`rounded-full p-2 ${amount > 0 ? "bg-up-soft text-up" : "bg-default text-muted"}`}>
            <Icon aria-hidden="true" className="size-5" />
          </span>
          <span>
            <span className="block font-medium">{label}</span>
            <span className="block text-sm text-muted">{category}</span>
          </span>
        </span>
      );
    },
  },
  { name: "Date", className: "max-md:hidden", cell: ({ date }) => longDate(date) },
  { name: "Method", className: "max-lg:hidden", cell: ({ method }) => method },
  { name: "Amount", className: "text-right", cell: ({ amount }) => <Money amount={amount} /> },
];
