import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { Money } from "@/components/ui/Money";
import type { Column } from "@/components/ui/DataTable";
import type { useSay } from "@/lib/demo/say";
import type { Transaction } from "@/lib/demo/types";
import type { Messages } from "@/messages";

export const columns = (
  { activities, categories, methods }: Messages,
  say: ReturnType<typeof useSay>["say"],
  longDate: (date: string) => string,
): Column<Transaction>[] => [
  {
    name: activities.activity,
    cell: ({ label, category, amount }) => {
      const Icon = amount > 0 ? ArrowDownLeft : ArrowUpRight;
      return (
        <span className="flex items-center gap-3">
          <span className={`rounded-full p-2 ${amount > 0 ? "bg-up-soft text-up" : "bg-default text-muted"}`}>
            <Icon aria-hidden="true" className="size-5" />
          </span>
          <span>
            <span className="block font-medium">{say(label)}</span>
            <span className="block text-sm text-muted">{categories[category]}</span>
          </span>
        </span>
      );
    },
  },
  { name: activities.date, className: "max-md:hidden", cell: ({ date }) => longDate(date) },
  { name: activities.method, className: "max-lg:hidden", cell: ({ method }) => methods[method] },
  { name: activities.amount, className: "text-right", cell: ({ amount }) => <Money amount={amount} /> },
];
