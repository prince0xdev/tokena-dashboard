import { SearchField } from "@heroui/react";

interface Props {
  label: string;
  value: string;
  onChange: (text: string) => void;
}

export function SearchBox({ label, value, onChange }: Props) {
  return (
    <SearchField aria-label={label} value={value} onChange={onChange} className="w-full lg:w-64">
      <SearchField.Group className="h-10 md:h-9">
        <SearchField.SearchIcon className="size-4 text-foreground" />
        <SearchField.Input placeholder={`${label}...`} className="text-base md:text-sm" />
        <SearchField.ClearButton />
      </SearchField.Group>
    </SearchField>
  );
}
