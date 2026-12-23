"use client";

import { useTranslation } from "react-i18next";
import { Choice } from "@/components/ui/Choice";
import { SearchBox } from "@/components/ui/SearchBox";
import type { Messages } from "@/messages";

export type Category = keyof Messages["dashboard"]["category"];

interface Props {
  search: string;
  onSearch: (text: string) => void;
  category: Category;
  onCategory: (category: Category) => void;
}

export function Search({ search, onSearch, category, onCategory }: Props) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-wrap justify-between gap-5">
      <SearchBox label={t("dashboard.search")} value={search} onChange={onSearch} />
      <Choice
        label={t("dashboard.categories")}
        hideLabel
        options={t("dashboard.category", { returnObjects: true })}
        value={category}
        onChange={onCategory}
        text={category === "all" ? t("dashboard.categories") : undefined}
        className="w-full lg:w-56"
      />
    </div>
  );
}
