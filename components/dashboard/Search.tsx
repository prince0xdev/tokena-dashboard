"use client";

import { ListBox, SearchField, Select } from "@heroui/react";

const CATEGORIES = { all: "All coins", favorites: "Favorites", gainers: "Going up today", losers: "Going down today" };
export type Category = keyof typeof CATEGORIES;

interface Props {
  search: string;
  onSearch: (text: string) => void;
  category: Category;
  onCategory: (category: Category) => void;
}

export function Search({ search, onSearch, category, onCategory }: Props) {
  return (
    <div className="flex flex-wrap justify-between gap-5">
      <SearchField aria-label="Search crypto" value={search} onChange={onSearch} className="w-full lg:w-64">
        <SearchField.Group className="h-12">
          <SearchField.SearchIcon className="size-6 text-foreground" />
          <SearchField.Input placeholder="Search crypto..." className="text-base" />
          <SearchField.ClearButton />
        </SearchField.Group>
      </SearchField>
      <Select aria-label="Categories" value={category} onChange={(value) => value && onCategory(value as Category)} className="w-full lg:w-56">
        <Select.Trigger className="h-12 items-center px-3 text-base">
          <Select.Value>{category === "all" ? "Categories" : CATEGORIES[category]}</Select.Value>
          <Select.Indicator className="size-5" />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            {Object.entries(CATEGORIES).map(([id, name]) => (
              <ListBox.Item key={id} id={id} textValue={name}>
                {name}
                <ListBox.ItemIndicator />
              </ListBox.Item>
            ))}
          </ListBox>
        </Select.Popover>
      </Select>
    </div>
  );
}
