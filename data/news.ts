import { daysAgo } from "@/lib/demo/days";
import type { Messages } from "@/messages";

export type Topic = keyof Messages["news"]["topics"];

/** Days ago and topic of each article. The titles and the texts are in messages/. */
const LIST: [keyof Messages["articles"], Topic, number][] = [
  ["stablecoins", "basics", 0.3],
  ["recovery-phrase", "security", 1.1],
  ["market-cap", "markets", 2.2],
  ["proof-of-stake", "technology", 3.4],
  ["fees", "basics", 4.6],
  ["fake-support", "security", 5.8],
  ["volatility", "markets", 7.5],
  ["layer-two", "technology", 9.2],
  ["halving", "markets", 11.4],
  ["cold-wallet", "security", 13.7],
  ["smart-contracts", "technology", 16.3],
  ["dca", "basics", 19.8],
];

export interface Article {
  id: string;
  topic: Topic;
  date: string;
  title: string;
  text: string[];
}
export const newsIn = (texts: Messages["articles"]): Article[] =>
  LIST.map(([id, topic, days]) => ({ id, topic, date: daysAgo(days), ...texts[id] }));
