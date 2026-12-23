import Link from "next/link";
import { Coins } from "lucide-react";

const TILE = "flex h-10 items-center rounded-lg bg-brand-soft text-brand-text";

export function Brand() {
  return (
    <Link href="/Dashboard" aria-label="Tokena, open the dashboard" className="flex w-fit gap-0.5 font-bold">
      <span className={`${TILE} w-10 justify-center`}>
        <Coins aria-hidden="true" className="size-5" />
      </span>
      <span className={`${TILE} px-3`}>Tokena</span>
    </Link>
  );
}
