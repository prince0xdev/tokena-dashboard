import { useTranslation } from "react-i18next";
import { Dropdown, Label, type SortDescriptor } from "@heroui/react";
import { EllipsisVertical } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Messages } from "@/messages";

const ORDERS: { id: keyof Messages["dashboard"]["orders"]; sort: SortDescriptor }[] = [
  { id: "largest", sort: { column: "rank", direction: "ascending" } },
  { id: "rise", sort: { column: "change24h", direction: "descending" } },
  { id: "fall", sort: { column: "change24h", direction: "ascending" } },
  { id: "traded", sort: { column: "volume", direction: "descending" } },
];
export const FIRST_ORDER = ORDERS[0].sort;

export function SortMenu({ onSort }: { onSort: (sort: SortDescriptor) => void }) {
  const { t } = useTranslation();
  return (
    <Dropdown>
      <Button isIconOnly variant="outline" aria-label={t("dashboard.sort")}>
        <EllipsisVertical />
      </Button>
      <Dropdown.Popover placement="bottom end">
        <Dropdown.Menu aria-label={t("dashboard.sort")} onAction={(i) => onSort(ORDERS[Number(i)].sort)}>
          {ORDERS.map(({ id }, i) => (
            <Dropdown.Item key={id} id={String(i)} textValue={t(`dashboard.orders.${id}`)}>
              <Label>{t(`dashboard.orders.${id}`)}</Label>
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
