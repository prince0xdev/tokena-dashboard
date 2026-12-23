import { SearchField } from "@heroui/react";

interface Props {
  label: string;
  value: string;
  onChange: (text: string) => void;
}

export function SearchBox({ label, value, onChange }: Props) {
  return (
    <SearchField aria-label={label} value={value} onChange={onChange} className="w-full lg:w-64">
      <SearchField.Group className="h-12">
        <SearchField.SearchIcon className="size-6 text-foreground" />
        <SearchField.Input placeholder={`${label}...`} className="text-base" />
        <SearchField.ClearButton />
      </SearchField.Group>
    </SearchField>
  );
}
