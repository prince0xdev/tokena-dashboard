"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Empty } from "@/components/ui/Empty";
import { Filter } from "@/components/ui/Filter";
import { SearchBox } from "@/components/ui/SearchBox";
import { Window } from "@/components/ui/Window";
import { newsIn, type Article, type Topic } from "@/data/news";
import { useSend } from "@/lib/account/use-send";
import { useAccount } from "@/lib/stores/account";
import { ArticleCard } from "./ArticleCard";
import { Cover } from "./Cover";

const FIRST = 8;

export function News() {
  const { t } = useTranslation();
  const filters = {
    all: t("news.all"),
    ...t("news.topics", { returnObjects: true }),
    saved: t("news.saved"),
  };
  const { likedNews, savedNews } = useAccount();
  const send = useSend();
  const [filter, setFilter] = useState<Topic | "all" | "saved">("all");
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [open, setOpen] = useState<Article | null>(null);

  const mark = (list: "likes" | "saved", id: string, on: boolean) => send("mark", { list, id, on });
  const words = search.trim().toLowerCase();
  const found = newsIn(t("articles", { returnObjects: true })).filter(
    ({ id, topic, title, text }) =>
      (filter === "all" || filter === topic || (filter === "saved" && savedNews.includes(id))) &&
      [title, ...text].join(" ").toLowerCase().includes(words),
  );
  const shown = showAll ? found : found.slice(0, FIRST);

  return (
    <>
      <h2 className="text-xl font-bold lg:text-2xl">{t("news.title")}</h2>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Filter label={t("news.topic")} options={filters} value={filter} onChange={setFilter} />
        <SearchBox label={t("news.search")} value={search} onChange={setSearch} />
      </div>
      {shown.length === 0 && (
        <Empty>{filter === "saved" && !words ? t("news.noSaved") : t("news.noArticle")}</Empty>
      )}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {shown.map((article) => (
          <ArticleCard
            key={article.id}
            article={article}
            isLiked={likedNews.includes(article.id)}
            isSaved={savedNews.includes(article.id)}
            onLike={() => mark("likes", article.id, !likedNews.includes(article.id))}
            onSave={() => mark("saved", article.id, !savedNews.includes(article.id))}
            onOpen={() => setOpen(article)}
          />
        ))}
      </div>
      {found.length > shown.length && (
        <Button variant="outline" className="mx-auto" onPress={() => setShowAll(true)}>
          {t("news.more")}
          <ArrowDown />
        </Button>
      )}
      <Window
        title={open?.title ?? ""}
        isOpen={open !== null}
        onClose={() => setOpen(null)}
        className="sm:max-w-xl"
      >
        {open && <Cover topic={open.topic} />}
        {open?.text.map((paragraph) => (
          <p key={paragraph} className="leading-relaxed">
            {paragraph}
          </p>
        ))}
      </Window>
    </>
  );
}
