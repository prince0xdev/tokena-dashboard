import { Button, toast } from "@heroui/react";
import { Copy, Eye, EyeOff, RotateCw, ShoppingBag } from "lucide-react";

interface Props {
  number: string;
  isVisible: boolean;
  onPay: () => void;
  onTurn: () => void;
  onShow: (isVisible: boolean) => void;
}

export function CardActions({ number, isVisible, onPay, onTurn, onShow }: Props) {
  const copy = () =>
    navigator.clipboard.writeText(number.replaceAll(" ", "")).then(
      () => toast.success("Card number copied"),
      () => toast.danger("Your browser refused the copy"),
    );
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button onPress={onPay}>
        <ShoppingBag />
        Try a payment
      </Button>
      <Button variant="outline" onPress={() => onShow(!isVisible)}>
        {isVisible ? <EyeOff /> : <Eye />}
        {isVisible ? "Hide the numbers" : "Show the numbers"}
      </Button>
      {isVisible ? (
        <Button isIconOnly variant="outline" aria-label="Copy the number" onPress={copy}>
          <Copy />
        </Button>
      ) : (
        <Button isIconOnly variant="outline" aria-label="Turn the card" onPress={onTurn}>
          <RotateCw />
        </Button>
      )}
    </div>
  );
}
