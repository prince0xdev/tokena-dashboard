import { useState } from "react";
import { toast } from "@heroui/react";
import { AmountInput } from "@/components/ui/AmountInput";
import { Choice } from "@/components/ui/Choice";
import { FormWindow } from "@/components/ui/FormWindow";
import { useMoney } from "@/lib/currency";
import { notify, record } from "@/lib/demo/actions";
import type { PaymentCard } from "@/lib/demo/types";
import { useDemo } from "@/lib/demo/use-demo";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";

const SHOPS = {
  shop: { category: "shopping", online: true },
  subscription: { category: "software", online: true },
  restaurant: { category: "food", online: false },
  fuel: { category: "transport", online: false },
} as const;
type Shop = keyof typeof SHOPS;

interface Props {
  card: PaymentCard;
  spent: number;
  isOpen: boolean;
  onClose: () => void;
}

export function PayWindow({ card, spent, isOpen, onClose }: Props) {
  const write = useMoney();
  const { t } = useText();
  const texts = t.card;
  const [{ balance }, change] = useDemo();
  const [amount, setAmount] = useState(NaN);
  const [shop, setShop] = useState<Shop>("shop");
  const { category, online } = SHOPS[shop];
  const { subscription, restaurant, fuel } = t.demo;
  const names = { shop: t.demo.shop, subscription, restaurant, fuel };

  const refusal = card.frozen
    ? "frozen"
    : online && !card.online
      ? "offline"
      : spent + amount > card.limit
        ? "overLimit"
        : amount > balance
          ? "lowBalance"
          : null;

  const pay = () => {
    const href = "/Card";
    if (refusal) {
      toast.danger(fill(texts.refused, { reason: t.demo[refusal] }));
      change((demo) =>
        notify(demo, {
          kind: "security",
          note: "refused",
          values: { shop: { key: shop }, reason: { key: refusal } },
          href,
        }),
      );
      return;
    }
    const values = { amount, shop: { key: shop } } as const;
    const payment = {
      label: { key: shop },
      category,
      kind: "card",
      amount: -amount,
      method: card.id,
      cardId: card.id,
    } as const;
    change((demo) => notify(record(demo, payment), { kind: "payments", note: "cardPayment", values, href }));
    toast.success(fill(t.notices.cardPayment.text, { amount: write(amount), shop: names[shop] }));
  };

  return (
    <FormWindow
      title={texts.pay}
      submit={texts.submit}
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={pay}
      isReady={amount > 0}
    >
      <Choice label={texts.where} options={names} value={shop} onChange={setShop} />
      <AmountInput
        onChange={setAmount}
        hint={fill(texts.paidWith, { card: t.methods[card.id].toLowerCase() })}
      />
    </FormWindow>
  );
}
