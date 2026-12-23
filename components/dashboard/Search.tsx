"use client";

import { Choice } from "@/components/ui/Choice";
import { SearchBox } from "@/components/ui/SearchBox";

const CATEGORIES = {
  all: "All coins",
  favorites: "Favorites",
  gainers: "Going up today",
  losers: "Going down today",
};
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
      <SearchBox label="Search crypto" value={search} onChange={onSearch} />
      <Choice
        label="Categories"
        hideLabel
        options={CATEGORIES}
        value={category}
        onChange={onCategory}
        text={category === "all" ? "Categories" : undefined}
        className="w-full lg:w-56"
      />
    </div>
  );
}
