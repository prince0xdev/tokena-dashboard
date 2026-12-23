"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { ArrowDown } from "lucide-react";
import { Empty } from "@/components/ui/Empty";
import { Filter } from "@/components/ui/Filter";
import { SearchBox } from "@/components/ui/SearchBox";
import { Window } from "@/components/ui/Window";
import { newsIn, type Article, type Topic } from "@/data/news";
import { toggle } from "@/lib/demo/actions";
import { useDemo } from "@/lib/demo/use-demo";
import { useText } from "@/lib/i18n/text";
import { ArticleCard } from "./ArticleCard";
import { Cover } from "./Cover";

const FIRST = 8;

export function News() {
  const { t } = useText();
  const texts = t.news;
  const filters = { all: texts.all, ...texts.topics, saved: texts.saved };
  const [{ likedNews, savedNews }, change] = useDemo();
  const [filter, setFilter] = useState<Topic | "all" | "saved">("all");
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [open, setOpen] = useState<Article | null>(null);

  const words = search.trim().toLowerCase();
  const found = newsIn(t.articles).filter(
    ({ id, topic, title, text }) =>
      (filter === "all" || filter === topic || (filter === "saved" && savedNews.includes(id))) &&
      [title, ...text].join(" ").toLowerCase().includes(words),
  );
  const shown = showAll ? found : found.slice(0, FIRST);

  return (
    <>
      <h2 className="text-xl font-bold lg:text-2xl">{texts.title}</h2>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Filter label={texts.topic} options={filters} value={filter} onChange={setFilter} />
        <SearchBox label={texts.search} value={search} onChange={setSearch} />
      </div>
      {shown.length === 0 && <Empty>{filter === "saved" && !words ? texts.noSaved : texts.noArticle}</Empty>}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {shown.map((article) => (
          <ArticleCard
            key={article.id}
            article={article}
            isLiked={likedNews.includes(article.id)}
            isSaved={savedNews.includes(article.id)}
            onLike={() => change((demo) => ({ ...demo, likedNews: toggle(demo.likedNews, article.id) }))}
            onSave={() => change((demo) => ({ ...demo, savedNews: toggle(demo.savedNews, article.id) }))}
            onOpen={() => setOpen(article)}
          />
        ))}
      </div>
      {found.length > shown.length && (
        <Button variant="outline" className="mx-auto" onPress={() => setShowAll(true)}>
          {texts.more}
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
