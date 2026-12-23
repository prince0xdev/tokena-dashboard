import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "@heroui/react";
import { AmountInput } from "@/components/ui/AmountInput";
import { Choice } from "@/components/ui/Choice";
import { FormWindow } from "@/components/ui/FormWindow";
import { refusalOf, type Shop } from "@/lib/account/money";
import { useSend } from "@/lib/account/use-send";
import { useMoney } from "@/lib/currency";
import type { PaymentCard } from "@/lib/demo/types";
import { useAccount } from "@/lib/stores/account";

interface Props {
  card: PaymentCard;
  isOpen: boolean;
  onClose: () => void;
}

export function PayWindow({ card, isOpen, onClose }: Props) {
  const write = useMoney();
  const { t } = useTranslation();
  const account = useAccount();
  const send = useSend();
  const [amount, setAmount] = useState(NaN);
  const [shop, setShop] = useState<Shop>("shop");

  const names = {
    shop: t("demo.shop"),
    subscription: t("demo.subscription"),
    restaurant: t("demo.restaurant"),
    fuel: t("demo.fuel"),
  };

  const pay = async () => {
    const refusal = refusalOf(account, card.id, shop, amount);
    if (!(await send("payByCard", { id: card.id, shop, amount }))) return false;
    if (refusal) toast.danger(t("card.refused", { reason: t(`demo.${refusal}`) }));
    else toast.success(t("notices.cardPayment.text", { amount: write(amount), shop: names[shop] }));
    return true;
  };

  return (
    <FormWindow
      title={t("card.pay")}
      submit={t("card.submit")}
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={pay}
      isReady={amount > 0}
    >
      <Choice label={t("card.where")} options={names} value={shop} onChange={setShop} />
      <AmountInput
        onChange={setAmount}
        hint={t("card.paidWith", { card: t(`methods.${card.id}`).toLowerCase() })}
      />
    </FormWindow>
  );
}
