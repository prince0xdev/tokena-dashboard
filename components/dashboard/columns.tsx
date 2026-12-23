import { Sparkline } from "@/components/charts/Sparkline";
import type { Coin } from "@/lib/types";
import type { Messages } from "@/messages";
import { Change } from "./Change";
import { CoinIcon } from "./CoinIcon";

type Write = (dollars: number) => string;

interface Column {
  /** Its name is in messages/. */
  id: keyof Messages["dashboard"]["columns"];
  className?: string;
  fixedOrder?: boolean;
  cell: (coin: Coin, write: Write) => React.ReactNode;
}

const whole = (dollars: number, write: Write) => write(Math.round(dollars)).replace(/[.,]00(?!\d)/, "");

/** The columns of the market table. */
export const COLUMNS: Column[] = [
  { id: "rank", className: "w-16", cell: (coin) => coin.rank },
  {
    id: "name",

    cell: (coin) => (
      <span className="flex items-center gap-3 text-foreground">
        <CoinIcon coin={coin} />
        {coin.name} - {coin.symbol}
      </span>
    ),
  },
  { id: "price", cell: (coin, write) => write(coin.price) },
  { id: "change24h", cell: (coin) => <Change value={coin.change24h} /> },
  { id: "volume", cell: (coin, write) => whole(coin.volume, write) },
  { id: "marketCap", cell: (coin, write) => whole(coin.marketCap, write) },
  {
    id: "week",

    className: "text-right",
    fixedOrder: true,
    cell: (coin) => <Sparkline prices={coin.week} change={coin.change7d} className="ml-auto h-10 w-28" />,
  },
];
