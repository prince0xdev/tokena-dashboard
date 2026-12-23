"use client";

import { useState } from "react";
import { Button, ComboBox, Description, Form, Input, Label, ListBox, Modal, NumberField, toast } from "@heroui/react";
import { CoinIcon } from "@/components/coin/CoinIcon";
import { useMoney } from "@/lib/currency";
import { amount } from "@/lib/format";
import { useHoldings } from "@/lib/storage";
import type { Market } from "@/lib/types";

interface Props {
  market: Market;
  /** The coin to add or change. Without it, the visitor picks one. */
  coinId?: string;
  isOpen: boolean;
  onClose: () => void;
}

export function HoldingModal({ isOpen, onClose, ...rest }: Props) {
  return (
    <Modal.Backdrop isOpen={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Modal.Container>
        <Modal.Dialog className="sm:max-w-md">
          <Modal.CloseTrigger />
          {isOpen && <HoldingForm {...rest} onClose={onClose} />}
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}

function HoldingForm({ market, coinId, onClose }: Omit<Props, "isOpen">) {
  const write = useMoney(market.rates);
  const [holdings, setHoldings] = useHoldings();
  const [id, setId] = useState(coinId ?? null);
  const [quantity, setQuantity] = useState(coinId ? (holdings[coinId] ?? NaN) : NaN);
  const coin = market.coins.find((other) => other.id === id);
  const valid = coin && quantity > 0;

  function save(event: React.FormEvent) {
    event.preventDefault();
    if (!valid) return;
    setHoldings((list) => ({ ...list, [coin.id]: quantity }));
    toast.success(`${amount(quantity)} ${coin.symbol} saved in your portfolio`);
    onClose();
  }

  return (
    <Form onSubmit={save} className="contents">
      <Modal.Header>
        <Modal.Heading className="wide text-xl font-bold">{coinId && coin ? `How much ${coin.name} do you own?` : "Add a coin"}</Modal.Heading>
      </Modal.Header>
      <Modal.Body className="space-y-5 p-1">
        {!coinId && (
          <ComboBox fullWidth variant="secondary" selectedKey={id} onSelectionChange={(key) => setId(key ? String(key) : null)} menuTrigger="focus">
            <Label>Coin</Label>
            <ComboBox.InputGroup>
              <Input placeholder="Search a coin" />
              <ComboBox.Trigger />
            </ComboBox.InputGroup>
            <ComboBox.Popover>
              <ListBox items={market.coins}>
                {(item) => (
                  <ListBox.Item id={item.id} textValue={`${item.name} ${item.symbol}`}>
                    <CoinIcon coin={item} className="size-6" />
                    <span className="truncate">{item.name}</span>
                    <span className="text-muted">{item.symbol}</span>
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                )}
              </ListBox>
            </ComboBox.Popover>
          </ComboBox>
        )}
        <NumberField fullWidth variant="secondary" value={quantity} onChange={setQuantity} minValue={0} formatOptions={{ maximumFractionDigits: 8 }} autoFocus={Boolean(coinId)}>
          <Label>Amount{coin ? ` in ${coin.symbol}` : ""}</Label>
          <NumberField.Group>
            <NumberField.Input placeholder="0.25" className="px-3" />
          </NumberField.Group>
          <Description>{valid ? `Worth ${write(coin.price * quantity)} now` : "The number of coins, not their price."}</Description>
        </NumberField>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="tertiary" onPress={onClose}>
          Cancel
        </Button>
        <Button type="submit" isDisabled={!valid}>
          Save
        </Button>
      </Modal.Footer>
    </Form>
  );
}
