"use client";

import { ToggleButton } from "@heroui/react";
import { Star } from "lucide-react";
import { useFavorites } from "@/lib/storage";

export function FavoriteButton({ coin, withText }: { coin: { id: string; name: string }; withText?: boolean }) {
  const { favorites, toggle } = useFavorites();
  const chosen = favorites.includes(coin.id);
  return (
    <ToggleButton isIconOnly={!withText} size={withText ? "md" : "sm"} variant={withText ? "default" : "ghost"} isSelected={chosen} onChange={() => toggle(coin.id)} aria-label={`${coin.name} in favorites`}>
      <Star className={chosen ? "fill-current" : ""} />
      {withText && (chosen ? "In favorites" : "Add to favorites")}
    </ToggleButton>
  );
}
