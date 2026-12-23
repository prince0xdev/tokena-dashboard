import { Dashboard } from "@/components/dashboard/Dashboard";
import { getMarket } from "@/lib/coingecko/market";

/** The page is rebuilt at most every 2 minutes, whatever the number of visitors. */
export const revalidate = 120;

export default async function DashboardPage() {
  return <Dashboard market={await getMarket()} />;
}
