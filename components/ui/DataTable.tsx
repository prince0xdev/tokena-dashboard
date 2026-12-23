import { Table } from "@heroui/react";
import { Empty } from "./Empty";

export interface Column<T> {
  name: string;
  cell: (item: T) => React.ReactNode;
  className?: string;
}

interface Props<T> {
  label: string;
  columns: Column<T>[];
  items: T[];
  emptyText: string;
  onOpen: (item: T) => void;
}

/** A list of things that open when they are pressed. The first column names the row. */
export function DataTable<T extends { id: string }>({ label, columns, items, emptyText, onOpen }: Props<T>) {
  if (items.length === 0) return <Empty>{emptyText}</Empty>;
  return (
    <Table variant="secondary">
      <Table.ScrollContainer>
        <Table.Content
          aria-label={label}
          onRowAction={(id) => {
            const item = items.find((other) => other.id === id);
            if (item) onOpen(item);
          }}
        >
          <Table.Header>
            {columns.map(({ name, className = "" }, i) => (
              <Table.Column
                key={name}
                isRowHeader={i === 0}
                className={`h-12 rounded-none! text-base font-bold text-foreground ${className}`}
              >
                {name}
              </Table.Column>
            ))}
          </Table.Header>
          <Table.Body>
            {items.map((item) => (
              <Table.Row key={item.id} id={item.id} className="h-16 cursor-pointer text-base">
                {columns.map(({ name, cell, className = "" }) => (
                  <Table.Cell key={name} className={className}>
                    {cell(item)}
                  </Table.Cell>
                ))}
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
}
