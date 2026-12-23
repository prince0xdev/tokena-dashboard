import { BookOpen, ChartCandlestick, Cpu, ShieldCheck } from "lucide-react";
import type { Topic } from "@/data/news";

const LOOKS = {
  basics: { icon: BookOpen, className: "bg-[#006eff] text-white" },
  security: { icon: ShieldCheck, className: "bg-[#0f3d2e] text-[#8df0bd]" },
  markets: { icon: ChartCandlestick, className: "bg-[#ffd9a8] text-[#7a3b00]" },
  technology: { icon: Cpu, className: "bg-[#ded6ff] text-[#3b2a8c]" },
};

/** The picture of an article, drawn from its topic. */
export function Cover({ topic, className = "h-44" }: { topic: Topic; className?: string }) {
  const { icon: Icon, className: colors } = LOOKS[topic];
  return (
    <div aria-hidden="true" className={`relative overflow-hidden rounded-lg ${colors} ${className}`}>
      <Icon className="absolute -right-6 -bottom-8 size-44 opacity-25" strokeWidth={1.25} />
      <Icon className="absolute top-4 left-4 size-9" />
    </div>
  );
}
