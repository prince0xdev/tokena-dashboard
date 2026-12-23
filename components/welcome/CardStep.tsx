import { useState } from "react";
import { Card3D } from "@/components/card/Card3D";
import { DesignPicker } from "@/components/card/DesignPicker";
import { useAccount } from "@/lib/stores/account";
import type { StepProps } from "./answers";

export function CardStep({ answers, onChange }: StepProps) {
  const { cards, profile } = useAccount();
  const [isFlipped, setFlipped] = useState(false);
  return (
    <>
      <Card3D
        card={{ ...cards[0], design: answers.design, frozen: false }}
        owner={profile.name}
        isFlipped={isFlipped}
        isVisible={false}
        onFlip={setFlipped}
      />
      <DesignPicker value={answers.design} onChange={(design) => onChange({ design })} />
    </>
  );
}
