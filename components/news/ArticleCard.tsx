import { Button, ToggleButton } from "@heroui/react";
import { Bookmark, Heart } from "lucide-react";
import type { Article } from "@/data/news";
import { useDates } from "@/lib/demo/dates";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";
import { Cover } from "./Cover";

interface Props {
  article: Article;
  isLiked: boolean;
  isSaved: boolean;
  onLike: () => void;
  onSave: () => void;
  onOpen: () => void;
}

export function ArticleCard({ article, isLiked, isSaved, onLike, onSave, onOpen }: Props) {
  const texts = useText().t.news;
  const { timeAgo } = useDates();
  const { title, topic, date, text } = article;
  return (
    <article className="flex flex-col rounded-lg border border-border p-3">
      <Cover topic={topic} />
      <p className="mt-3 text-sm text-muted">
        {texts.topics[topic]}, {timeAgo(date)}
      </p>
      <h3 className="mt-1 text-lg leading-snug font-bold">{title}</h3>
      <p className="mt-2 line-clamp-3 text-muted">{text[0]}</p>
      <div className="mt-auto flex items-center gap-1 pt-3">
        <Button
          variant="outline"
          className="mr-auto"
          aria-label={fill(texts.readArticle, { title })}
          onPress={onOpen}
        >
          {texts.read}
        </Button>
        <ToggleButton
          isIconOnly
          variant="ghost"
          aria-label={fill(texts.like, { title })}
          isSelected={isLiked}
          onChange={onLike}
        >
          <Heart className={isLiked ? "fill-current" : ""} />
        </ToggleButton>
        <ToggleButton
          isIconOnly
          variant="ghost"
          aria-label={fill(texts.save, { title })}
          isSelected={isSaved}
          onChange={onSave}
        >
          <Bookmark className={isSaved ? "fill-current" : ""} />
        </ToggleButton>
      </div>
    </article>
  );
}
