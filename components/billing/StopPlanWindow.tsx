import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/Button";
import { Window } from "@/components/ui/Window";
import { useSend } from "@/lib/account/use-send";
import { useDates } from "@/lib/demo/dates";
import { useAccount } from "@/lib/stores/account";

export function StopPlanWindow({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { t } = useTranslation();
  const { longDate } = useDates();
  const { id, until } = useAccount().plan;
  const send = useSend();
  const stop = async () => {
    await send("changePlan", { id: "free", yearly: false });
    onClose();
  };
  return (
    <Window
      title={t("billing.stopTitle")}
      isOpen={isOpen}
      onClose={onClose}
      footer={
        <Button variant="danger" onPress={stop}>
          {t("billing.stop")}
        </Button>
      }
    >
      <p>{t("billing.stopText", { plan: t(`demo.${id}`), date: until ? longDate(until) : "" })}</p>
    </Window>
  );
}
