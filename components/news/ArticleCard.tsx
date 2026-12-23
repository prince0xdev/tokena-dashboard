import { Button, ToggleButton } from "@heroui/react";
import { Bookmark, Heart } from "lucide-react";
import { TOPICS, type Article } from "@/data/news";
import { timeAgo } from "@/lib/demo/dates";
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
  const { title, topic, date, text } = article;
  return (
    <article className="flex flex-col rounded-lg border border-border p-3">
      <Cover topic={topic} />
      <p className="mt-3 text-sm text-muted">
        {TOPICS[topic]}, {timeAgo(date)}
      </p>
      <h3 className="mt-1 text-lg leading-snug font-bold">{title}</h3>
      <p className="mt-2 line-clamp-3 flex-1 text-muted">{text[0]}</p>
      <div className="mt-3 flex items-center gap-1">
        <Button
          variant="secondary"
          size="sm"
          className="mr-auto"
          aria-label={`Read ${title}`}
          onPress={onOpen}
        >
          Read
        </Button>
        <ToggleButton
          isIconOnly
          variant="ghost"
          aria-label={`Like ${title}`}
          isSelected={isLiked}
          onChange={onLike}
        >
          <Heart className={isLiked ? "fill-current" : ""} />
        </ToggleButton>
        <ToggleButton
          isIconOnly
          variant="ghost"
          aria-label={`Save ${title}`}
          isSelected={isSaved}
          onChange={onSave}
        >
          <Bookmark className={isSaved ? "fill-current" : ""} />
        </ToggleButton>
      </div>
    </article>
  );
}
