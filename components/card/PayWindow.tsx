import { useState } from "react";
import { toast } from "@heroui/react";
import { AmountInput } from "@/components/ui/AmountInput";
import { Choice } from "@/components/ui/Choice";
import { FormWindow } from "@/components/ui/FormWindow";
import { useMoney } from "@/lib/currency";
import { notify, record } from "@/lib/demo/actions";
import type { PaymentCard } from "@/lib/demo/types";
import { useDemo } from "@/lib/demo/use-demo";

const SHOPS = {
  shop: { name: "Online shop", category: "Shopping", online: true },
  software: { name: "Software subscription", category: "Software", online: true },
  restaurant: { name: "Restaurant", category: "Food", online: false },
  fuel: { name: "Petrol station", category: "Transport", online: false },
};
type Shop = keyof typeof SHOPS;
const NAMES = Object.fromEntries(Object.entries(SHOPS).map(([id, { name }]) => [id, name])) as Record<
  Shop,
  string
>;

interface Props {
  card: PaymentCard;
  spent: number;
  isOpen: boolean;
  onClose: () => void;
}

export function PayWindow({ card, spent, isOpen, onClose }: Props) {
  const write = useMoney();
  const [{ balance }, change] = useDemo();
  const [amount, setAmount] = useState(NaN);
  const [shop, setShop] = useState<Shop>("shop");
  const { name, category, online } = SHOPS[shop];

  const refusal = card.frozen
    ? "The card is frozen."
    : online && !card.online
      ? "Online payments are off."
      : spent + amount > card.limit
        ? "This is over the limit of the card."
        : amount > balance
          ? "Your balance is too low."
          : null;

  const pay = () => {
    const href = "/Card";
    if (refusal) {
      toast.danger(`Payment refused. ${refusal}`);
      change((demo) =>
        notify(demo, { kind: "security", title: "Payment refused", text: `${name}: ${refusal}`, href }),
      );
      return;
    }
    const text = `${write(amount)} paid at ${name.toLowerCase()}.`;
    const payment = {
      label: name,
      category,
      kind: "card",
      amount: -amount,
      method: card.name,
      cardId: card.id,
    } as const;
    change((demo) => notify(record(demo, payment), { kind: "payments", title: "Card payment", text, href }));
    toast.success(text);
  };

  return (
    <FormWindow
      title="Try a payment"
      submit="Pay"
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={pay}
      isReady={amount > 0}
    >
      <Choice label="Where" options={NAMES} value={shop} onChange={setShop} />
      <AmountInput onChange={setAmount} hint={`Paid with your ${card.name.toLowerCase()}.`} />
    </FormWindow>
  );
}
