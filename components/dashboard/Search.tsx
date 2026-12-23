"use client";

import { Choice } from "@/components/ui/Choice";
import { SearchBox } from "@/components/ui/SearchBox";
import { useText } from "@/lib/i18n/text";
import type { Messages } from "@/messages";

export type Category = keyof Messages["dashboard"]["category"];

interface Props {
  search: string;
  onSearch: (text: string) => void;
  category: Category;
  onCategory: (category: Category) => void;
}

export function Search({ search, onSearch, category, onCategory }: Props) {
  const texts = useText().t.dashboard;
  return (
    <div className="flex flex-wrap justify-between gap-5">
      <SearchBox label={texts.search} value={search} onChange={onSearch} />
      <Choice
        label={texts.categories}
        hideLabel
        options={texts.category}
        value={category}
        onChange={onCategory}
        text={category === "all" ? texts.categories : undefined}
        className="w-full lg:w-56"
      />
    </div>
  );
}
