import { Shell } from "@/components/layout/Shell";
import { getMarket } from "@/lib/coingecko/market";
import { RatesProvider } from "@/lib/currency";

export const revalidate = 120;

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { rates } = await getMarket();
  return (
    <RatesProvider value={rates}>
      <Shell>{children}</Shell>
    </RatesProvider>
  );
}
