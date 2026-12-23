import { Button, Dropdown, Label, type SortDescriptor } from "@heroui/react";
import { EllipsisVertical } from "lucide-react";

const ORDERS: { name: string; sort: SortDescriptor }[] = [
  { name: "Largest first", sort: { column: "rank", direction: "ascending" } },
  { name: "Biggest rise today", sort: { column: "change24h", direction: "descending" } },
  { name: "Biggest fall today", sort: { column: "change24h", direction: "ascending" } },
  { name: "Most traded today", sort: { column: "volume", direction: "descending" } },
];
export const FIRST_ORDER = ORDERS[0].sort;

export function SortMenu({ onSort }: { onSort: (sort: SortDescriptor) => void }) {
  return (
    <Dropdown>
      <Button isIconOnly variant="outline" aria-label="Sort the market">
        <EllipsisVertical />
      </Button>
      <Dropdown.Popover placement="bottom end">
        <Dropdown.Menu aria-label="Sort the market" onAction={(i) => onSort(ORDERS[Number(i)].sort)}>
          {ORDERS.map(({ name }, i) => (
            <Dropdown.Item key={name} id={String(i)} textValue={name}>
              <Label>{name}</Label>
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
