import { Markets } from "@/components/market/Markets";
import { getMarket } from "@/lib/coingecko";

/** The page is rebuilt at most every 2 minutes, whatever the number of visitors. */
export const revalidate = 120;

export default async function MarketsPage() {
  return <Markets market={await getMarket()} />;
}
