import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { Status } from "@/components/ui/Status";
import { useDates } from "@/lib/demo/dates";
import { useAccount } from "@/lib/stores/account";

interface Props {
  onExtend: () => void;
  onStop: () => void;
}

/** The plan in use: until when it is paid, and what happens then. */
export function Subscription({ onExtend, onStop }: Props) {
  const { t } = useTranslation();
  const { longDate } = useDates();
  const { id, until, way, renews } = useAccount().plan;
  const plan = t(`demo.${id}`);
  const after = renews ? "renews" : way === "fedapay" ? "byHand" : "stops";
  const isStopped = after === "stops";
  return (
    <Panel
      title={t("billing.mine", { plan })}
      action={
        until && (
          <div className="flex flex-wrap gap-2">
            {!isStopped && (
              <Button variant="outline" onPress={onStop}>
                {t("billing.stop")}
              </Button>
            )}
            <Button onPress={onExtend}>{t("billing.extend")}</Button>
          </div>
        )
      }
    >
      {until ? (
        <div className="space-y-2">
          <Status tone={isStopped ? "info" : "good"}>{t("billing.until", { date: longDate(until) })}</Status>
          <p className="text-muted">{t(`billing.after.${after}`)}</p>
        </div>
      ) : (
        <p className="text-muted">{t("billing.noPlan")}</p>
      )}
    </Panel>
  );
}
