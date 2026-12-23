"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { Eye, EyeOff, ShoppingBag } from "lucide-react";
import { Empty } from "@/components/ui/Empty";
import { Filter } from "@/components/ui/Filter";
import { Money } from "@/components/ui/Money";
import { Panel } from "@/components/ui/Panel";
import { updateCard } from "@/lib/demo/actions";
import { fullDate } from "@/lib/demo/dates";
import { lastDays, moneyOut } from "@/lib/demo/reports";
import type { PaymentCard } from "@/lib/demo/types";
import { useDemo } from "@/lib/demo/use-demo";
import { CardControls } from "./CardControls";
import { Card3D } from "./Card3D";
import { DesignPicker } from "./DesignPicker";
import { PayWindow } from "./PayWindow";

export function Cards() {
  const [{ cards, transactions, profile }, change] = useDemo();
  const [id, setId] = useState(cards[0].id);
  const [isVisible, setVisible] = useState(false);
  const [isPaying, setPaying] = useState(false);

  const card = cards.find((other) => other.id === id) ?? cards[0];
  const payments = transactions.filter(({ cardId }) => cardId === card.id);
  const spent = moneyOut(lastDays(payments, 30));
  const names = Object.fromEntries(cards.map(({ id, name }) => [id, name]));
  const update = (edit: Partial<PaymentCard>) => change((demo) => updateCard(demo, card.id, edit));
  const choose = (next: string) => {
    setId(next);
    setVisible(false);
  };

  return (
    <>
      <Filter label="Card" options={names} value={card.id} onChange={choose} />
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel className="flex flex-col justify-center">
          <Card3D card={card} owner={profile.name} isFlipped={isVisible} />
          <div className="flex flex-wrap justify-center gap-3">
            <Button onPress={() => setPaying(true)}>
              <ShoppingBag />
              Try a payment
            </Button>
            <Button variant="outline" onPress={() => setVisible(!isVisible)}>
              {isVisible ? <EyeOff /> : <Eye />}
              {isVisible ? "Hide the numbers" : "Show the numbers"}
            </Button>
          </div>
        </Panel>
        <div className="flex flex-col gap-6 [&>:last-child]:flex-1">
          <Panel title="Design">
            <DesignPicker value={card.design} onChange={(design) => update({ design })} />
          </Panel>
          <CardControls card={card} spent={spent} onChange={update} />
        </div>
      </div>
      <Panel title="Latest payments">
        {payments.length === 0 && <Empty>This card has not been used yet.</Empty>}
        <ul className="divide-y divide-separator">
          {payments.slice(0, 6).map(({ id, label, date, amount }) => (
            <li key={id} className="flex items-center justify-between gap-4 py-3">
              <span>
                <span className="block font-medium">{label}</span>
                <span className="block text-sm text-muted">{fullDate(date)}</span>
              </span>
              <Money amount={amount} />
            </li>
          ))}
        </ul>
      </Panel>
      <PayWindow card={card} spent={spent} isOpen={isPaying} onClose={() => setPaying(false)} />
    </>
  );
}
