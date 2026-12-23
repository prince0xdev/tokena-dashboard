import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import { Copy, Eye, EyeOff, RotateCw, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface Props {
  number: string;
  isVisible: boolean;
  onPay: () => void;
  onTurn: () => void;
  onShow: (isVisible: boolean) => void;
}

export function CardActions({ number, isVisible, onPay, onTurn, onShow }: Props) {
  const { t } = useTranslation();
  const copy = () =>
    navigator.clipboard.writeText(number.replaceAll(" ", "")).then(
      () => toast.success(t("card.copied")),
      () => toast.danger(t("card.notCopied")),
    );
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button onPress={onPay}>
        <ShoppingBag />
        {t("card.pay")}
      </Button>
      <Button variant="outline" onPress={() => onShow(!isVisible)}>
        {isVisible ? <EyeOff /> : <Eye />}
        {isVisible ? t("card.hide") : t("card.show")}
      </Button>
      {isVisible ? (
        <Button isIconOnly variant="outline" aria-label={t("card.copy")} onPress={copy}>
          <Copy />
        </Button>
      ) : (
        <Button isIconOnly variant="outline" aria-label={t("card.turn")} onPress={onTurn}>
          <RotateCw />
        </Button>
      )}
    </div>
  );
}
