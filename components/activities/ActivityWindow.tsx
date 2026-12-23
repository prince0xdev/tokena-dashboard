import { Facts } from "@/components/ui/Facts";
import { Money } from "@/components/ui/Money";
import { Window } from "@/components/ui/Window";
import { useDates } from "@/lib/demo/dates";
import { useSay } from "@/lib/demo/say";
import type { Transaction } from "@/lib/demo/types";
import { useText } from "@/lib/i18n/text";

export function ActivityWindow({ activity, onClose }: { activity: Transaction | null; onClose: () => void }) {
  const { activities: texts, categories, methods } = useText().t;
  const { say } = useSay();
  const { fullDate } = useDates();
  return (
    <Window title={activity ? say(activity.label) : ""} isOpen={activity !== null} onClose={onClose}>
      {activity && (
        <Facts
          facts={[
            [texts.amount, <Money key="amount" amount={activity.amount} />],
            [texts.date, fullDate(activity.date)],
            [texts.category, categories[activity.category]],
            [texts.method, methods[activity.method]],
            [texts.status, texts.completed],
            [texts.reference, activity.id.toUpperCase()],
          ]}
        />
      )}
    </Window>
  );
}
