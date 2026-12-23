import { useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { Card3D } from "@/components/card/Card3D";
import { PATHS } from "@/lib/routes";
import { useAccount } from "@/lib/stores/account";

/** The main card, to spin by hand, and the way to its page. The numbers stay hidden here. */
export function MyCard() {
  const { t } = useTranslation();
  const { cards, profile } = useAccount();
  const [isFlipped, setFlipped] = useState(false);
  return (
    <section aria-labelledby="my-card" className="flex min-w-0 flex-col md:w-[52%]">
      <div className="flex items-center justify-between gap-4">
        <h2 id="my-card" className="text-xl font-bold">
          {t("dashboard.myCard")}
        </h2>
        <Link
          href={PATHS.card}
          className="group flex items-center gap-1.5 rounded-md text-sm font-medium outline-offset-4 outline-accent hover:text-brand-text focus-visible:outline-2"
        >
          {t("dashboard.manageCard")}
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
      <div className="my-auto [--stage:1.75rem_0.75rem_1.5rem]">
        <Card3D
          card={cards[0]}
          owner={profile.name}
          isFlipped={isFlipped}
          isVisible={false}
          onFlip={setFlipped}
        />
      </div>
    </section>
  );
}
