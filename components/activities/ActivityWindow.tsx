import { useTranslation } from "react-i18next";
import { Facts } from "@/components/ui/Facts";
import { Money } from "@/components/ui/Money";
import { Window } from "@/components/ui/Window";
import { useDates } from "@/lib/demo/dates";
import { useSay } from "@/lib/demo/say";
import type { Transaction } from "@/lib/demo/types";

export function ActivityWindow({ activity, onClose }: { activity: Transaction | null; onClose: () => void }) {
  const { t } = useTranslation();
  const { say } = useSay();
  const { fullDate } = useDates();
  return (
    <Window title={activity ? say(activity.label) : ""} isOpen={activity !== null} onClose={onClose}>
      {activity && (
        <Facts
          facts={[
            [t("activities.amount"), <Money key="amount" amount={activity.amount} />],
            [t("activities.date"), fullDate(activity.date)],
            [t("activities.category"), t(`categories.${activity.category}`)],
            [t("activities.method"), t(`methods.${activity.method}`)],
            [t("activities.status"), t("activities.completed")],
            [t("activities.reference"), activity.id.toUpperCase()],
          ]}
        />
      )}
    </Window>
  );
}
