import { Button, toast } from "@heroui/react";
import { Copy, Eye, EyeOff, RotateCw, ShoppingBag } from "lucide-react";
import { useText } from "@/lib/i18n/text";

interface Props {
  number: string;
  isVisible: boolean;
  onPay: () => void;
  onTurn: () => void;
  onShow: (isVisible: boolean) => void;
}

export function CardActions({ number, isVisible, onPay, onTurn, onShow }: Props) {
  const texts = useText().t.card;
  const copy = () =>
    navigator.clipboard.writeText(number.replaceAll(" ", "")).then(
      () => toast.success(texts.copied),
      () => toast.danger(texts.notCopied),
    );
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button onPress={onPay}>
        <ShoppingBag />
        {texts.pay}
      </Button>
      <Button variant="outline" onPress={() => onShow(!isVisible)}>
        {isVisible ? <EyeOff /> : <Eye />}
        {isVisible ? texts.hide : texts.show}
      </Button>
      {isVisible ? (
        <Button isIconOnly variant="outline" aria-label={texts.copy} onPress={copy}>
          <Copy />
        </Button>
      ) : (
        <Button isIconOnly variant="outline" aria-label={texts.turn} onPress={onTurn}>
          <RotateCw />
        </Button>
      )}
    </div>
  );
}
