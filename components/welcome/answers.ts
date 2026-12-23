import type { DesignId } from "@/data/card-designs";
import type { Currency } from "@/lib/types";

export interface Answers {
  use: string;
  team: string;
  size: string;
  currency: Currency;
  design: DesignId;
}

export interface StepProps {
  answers: Answers;
  onChange: (change: Partial<Answers>) => void;
}
