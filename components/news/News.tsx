"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { ArrowDown } from "lucide-react";
import { Empty } from "@/components/ui/Empty";
import { Filter } from "@/components/ui/Filter";
import { SearchBox } from "@/components/ui/SearchBox";
import { Window } from "@/components/ui/Window";
import { NEWS, TOPICS, type Article } from "@/data/news";
import { toggle } from "@/lib/demo/actions";
import { useDemo } from "@/lib/demo/use-demo";
import { ArticleCard } from "./ArticleCard";
import { Cover } from "./Cover";

const FILTERS = { all: "All", ...TOPICS, saved: "Saved" };
const FIRST = 8;

export function News() {
  const [{ likedNews, savedNews }, change] = useDemo();
  const [filter, setFilter] = useState<keyof typeof FILTERS>("all");
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [open, setOpen] = useState<Article | null>(null);

  const words = search.trim().toLowerCase();
  const found = NEWS.filter(
    ({ id, topic, title, text }) =>
      (filter === "all" || filter === topic || (filter === "saved" && savedNews.includes(id))) &&
      [title, ...text].join(" ").toLowerCase().includes(words),
  );
  const shown = showAll ? found : found.slice(0, FIRST);

  return (
    <>
      <h2 className="text-xl font-bold lg:text-2xl">Latest Crypto News</h2>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Filter label="Topic" options={FILTERS} value={filter} onChange={setFilter} />
        <SearchBox label="Search news" value={search} onChange={setSearch} />
      </div>
      {shown.length === 0 && (
        <Empty>
          {filter === "saved" && !words ? "You have not saved any article yet." : "No article matches."}
        </Empty>
      )}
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
        <Button variant="secondary" size="lg" className="mx-auto" onPress={() => setShowAll(true)}>
          Load More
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
