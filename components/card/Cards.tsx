"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Empty } from "@/components/ui/Empty";
import { Filter } from "@/components/ui/Filter";
import { Money } from "@/components/ui/Money";
import { Panel } from "@/components/ui/Panel";
import { useSend } from "@/lib/account/use-send";
import { useDates } from "@/lib/demo/dates";
import { lastDays, moneyOut } from "@/lib/demo/reports";
import { useSay } from "@/lib/demo/say";
import type { PaymentCard } from "@/lib/demo/types";
import { useAccount } from "@/lib/stores/account";
import { Card3D } from "./Card3D";
import { CardActions } from "./CardActions";
import { CardControls } from "./CardControls";
import { DesignPicker } from "./DesignPicker";
import { PayWindow } from "./PayWindow";

export function Cards() {
  const { t } = useTranslation();
  const { say } = useSay();
  const { fullDate } = useDates();
  const { cards, transactions, profile } = useAccount();
  const send = useSend();
  const [id, setId] = useState(cards[0].id);
  const [isVisible, setVisible] = useState(false);
  const [isFlipped, setFlipped] = useState(false);
  const [isPaying, setPaying] = useState(false);

  const card = cards.find((other) => other.id === id) ?? cards[0];
  const payments = transactions.filter(({ cardId }) => cardId === card.id);
  const spent = moneyOut(lastDays(payments, 30));
  const names = Object.fromEntries(cards.map(({ id }) => [id, t(`methods.${id}`)])) as Record<
    PaymentCard["id"],
    string
  >;
  const update = (edit: Partial<PaymentCard>) => send("editCard", { ...edit, id: card.id });
  const show = (next: boolean) => {
    setVisible(next);
    setFlipped(next);
  };
  // The numbers are hidden again as soon as the front is back.
  const turn = (next: boolean) => {
    setFlipped(next);
    if (!next) setVisible(false);
  };
  const choose = (next: PaymentCard["id"]) => {
    setId(next);
    show(false);
  };

  return (
    <>
      <Filter label={t("card.card")} options={names} value={card.id} onChange={choose} />
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel className="flex flex-col justify-center">
          <Card3D
            card={card}
            owner={profile.name}
            isFlipped={isFlipped}
            isVisible={isVisible}
            onFlip={turn}
          />
          <CardActions
            number={card.number}
            isVisible={isVisible}
            onPay={() => setPaying(true)}
            onTurn={() => turn(!isFlipped)}
            onShow={show}
          />
        </Panel>
        <div className="flex flex-col gap-6 [&>:last-child]:flex-1">
          <Panel title={t("card.design")}>
            <DesignPicker value={card.design} onChange={(design) => update({ design })} />
          </Panel>
          <CardControls card={card} spent={spent} onChange={update} />
        </div>
      </div>
      <Panel title={t("card.latest")}>
        {payments.length === 0 && <Empty>{t("card.unused")}</Empty>}
        <ul className="divide-y divide-separator">
          {payments.slice(0, 6).map(({ id, label, date, amount }) => (
            <li key={id} className="flex items-center justify-between gap-4 py-3">
              <span>
                <span className="block font-medium">{say(label)}</span>
                <span className="block text-sm text-muted">{fullDate(date)}</span>
              </span>
              <Money amount={amount} />
            </li>
          ))}
        </ul>
      </Panel>
      <PayWindow card={card} isOpen={isPaying} onClose={() => setPaying(false)} />
    </>
  );
}
