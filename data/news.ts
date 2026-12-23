import { daysAgo } from "@/lib/demo/dates";
import articles from "./news.json";

export const TOPICS = {
  basics: "Basics",
  security: "Security",
  markets: "Markets",
  technology: "Technology",
};
export type Topic = keyof typeof TOPICS;

export interface Article {
  id: string;
  topic: Topic;
  date: string;
  title: string;
  text: string[];
}

export const NEWS: Article[] = articles.map(({ daysAgo: days, topic, ...article }) => ({
  ...article,
  topic: topic as Topic,
  date: daysAgo(days),
}));
