import { Chip } from "@heroui/react";

const COLORS = {
  good: "bg-up-soft text-up",
  bad: "bg-down-soft text-down",
  info: "bg-brand-soft text-brand-text",
  plain: "bg-default text-muted",
};
export type Tone = keyof typeof COLORS;

export function Status({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return <Chip className={`h-7 rounded-full px-2.5 text-sm font-medium ${COLORS[tone]}`}>{children}</Chip>;
}
