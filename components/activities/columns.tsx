import type { TFunction } from "i18next";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import type { Column } from "@/components/ui/DataTable";
import { Money } from "@/components/ui/Money";
import type { useSay } from "@/lib/demo/say";
import type { Transaction } from "@/lib/demo/types";
import type { Messages } from "@/messages";

export const columns = (
  t: TFunction,
  say: ReturnType<typeof useSay>["say"],
  longDate: (date: string) => string,
): Column<Transaction>[] => [
  {
    name: t("activities.activity"),
    cell: ({ label, category, amount }) => {
      const Icon = amount > 0 ? ArrowDownLeft : ArrowUpRight;
      return (
        <span className="flex items-center gap-3">
          <span className={`rounded-full p-2 ${amount > 0 ? "bg-up-soft text-up" : "bg-default text-muted"}`}>
            <Icon aria-hidden="true" className="size-5" />
          </span>
          <span>
            <span className="block font-medium">{say(label)}</span>
            <span className="block text-sm text-muted">{t(`categories.${category}`)}</span>
          </span>
        </span>
      );
    },
  },
  { name: t("activities.date"), className: "max-md:hidden", cell: ({ date }) => longDate(date) },
  { name: t("activities.method"), className: "max-lg:hidden", cell: ({ method }) => t(`methods.${method}`) },
  { name: t("activities.amount"), className: "text-right", cell: ({ amount }) => <Money amount={amount} /> },
];
