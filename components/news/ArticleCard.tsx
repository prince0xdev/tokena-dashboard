import { useTranslation } from "react-i18next";
import { Bookmark, Heart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Article } from "@/data/news";
import { useDates } from "@/lib/demo/dates";
import { Cover } from "./Cover";
import { Mark } from "./Mark";

interface Props {
  article: Article;
  isLiked: boolean;
  isSaved: boolean;
  onLike: () => unknown;
  onSave: () => unknown;
  onOpen: () => void;
}

export function ArticleCard({ article, isLiked, isSaved, onLike, onSave, onOpen }: Props) {
  const { t } = useTranslation();
  const { timeAgo } = useDates();
  const { title, topic, date, text } = article;
  return (
    <article className="flex flex-col rounded-lg border border-border p-3">
      <Cover topic={topic} />
      <p className="mt-3 text-sm text-muted">
        {t(`news.topics.${topic}`)}, {timeAgo(date)}
      </p>
      <h3 className="mt-1 text-lg leading-snug font-bold">{title}</h3>
      <p className="mt-2 line-clamp-3 text-muted">{text[0]}</p>
      <div className="mt-auto flex items-center gap-1 pt-3">
        <Button
          variant="outline"
          className="mr-auto"
          aria-label={t("news.readArticle", { title })}
          onPress={onOpen}
        >
          {t("news.read")}
        </Button>
        <Mark label={t("news.like", { title })} isOn={isLiked} onChange={onLike} icon={Heart} />
        <Mark label={t("news.save", { title })} isOn={isSaved} onChange={onSave} icon={Bookmark} />
      </div>
    </article>
  );
}
