import { useState } from "react";
import { toast } from "@heroui/react";
import { AmountInput } from "@/components/ui/AmountInput";
import { Choice } from "@/components/ui/Choice";
import { FormWindow } from "@/components/ui/FormWindow";
import { useMoney } from "@/lib/currency";
import { refusalOf, type Shop } from "@/lib/account/money";
import type { PaymentCard } from "@/lib/demo/types";
import { useAccount } from "@/lib/account/store";
import { useSend } from "@/lib/account/use-send";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";

interface Props {
  card: PaymentCard;
  isOpen: boolean;
  onClose: () => void;
}

export function PayWindow({ card, isOpen, onClose }: Props) {
  const write = useMoney();
  const { t } = useText();
  const texts = t.card;
  const account = useAccount();
  const send = useSend();
  const [amount, setAmount] = useState(NaN);
  const [shop, setShop] = useState<Shop>("shop");
  const { subscription, restaurant, fuel } = t.demo;
  const names = { shop: t.demo.shop, subscription, restaurant, fuel };

  const pay = async () => {
    const refusal = refusalOf(account, card.id, shop, amount);
    if (!(await send("payByCard", { id: card.id, shop, amount }))) return false;
    if (refusal) toast.danger(fill(texts.refused, { reason: t.demo[refusal] }));
    else toast.success(fill(t.notices.cardPayment.text, { amount: write(amount), shop: names[shop] }));
    return true;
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
