import { Avatar } from "@heroui/react";

/** The logo of a coin, or its first letters while it loads or if it is missing. */
export function CoinIcon({
  coin,
  className = "size-8",
}: {
  coin: { image: string; symbol: string };
  className?: string;
}) {
  return (
    <Avatar className={`${className} shrink-0`} aria-hidden="true">
      <Avatar.Image src={coin.image} alt="" loading="lazy" />
      <Avatar.Fallback className="text-[0.625rem]">{coin.symbol.slice(0, 3)}</Avatar.Fallback>
    </Avatar>
  );
}
