import { Sparkline } from "@/components/charts/Sparkline";
import type { Coin } from "@/lib/types";
import { Change } from "./Change";
import { CoinIcon } from "./CoinIcon";

type Write = (dollars: number) => string;

interface Column {
  id: keyof Coin;
  name: string;
  className?: string;
  fixedOrder?: boolean;
  cell: (coin: Coin, write: Write) => React.ReactNode;
}

const whole = (dollars: number, write: Write) => write(Math.round(dollars)).replace(/\.00$/, "");

/** The columns of the market table. */
export const COLUMNS: Column[] = [
  { id: "rank", name: "#", className: "w-16", cell: (coin) => coin.rank },
  {
    id: "name",
    name: "Coins",
    cell: (coin) => (
      <span className="flex items-center gap-3 text-foreground">
        <CoinIcon coin={coin} />
        {coin.name} - {coin.symbol}
      </span>
    ),
  },
  { id: "price", name: "Price", cell: (coin, write) => write(coin.price) },
  { id: "change24h", name: "24H", cell: (coin) => <Change value={coin.change24h} /> },
  { id: "volume", name: "24H Volume", cell: (coin, write) => whole(coin.volume, write) },
  { id: "marketCap", name: "Market Cap", cell: (coin, write) => whole(coin.marketCap, write) },
  {
    id: "week",
    name: "Latest 7 Days",
    className: "text-right",
    fixedOrder: true,
    cell: (coin) => <Sparkline prices={coin.week} change={coin.change7d} className="ml-auto h-10 w-28" />,
  },
];
