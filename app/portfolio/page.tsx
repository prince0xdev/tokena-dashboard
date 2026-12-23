import type { Metadata } from "next";
import { Portfolio } from "@/components/portfolio/Portfolio";
import { getMarket } from "@/lib/coingecko";

export const revalidate = 120;
export const metadata: Metadata = {
  title: "Portfolio",
  description: "Add the coins you own and follow what they are worth. The list stays in your browser.",
};

export default async function PortfolioPage() {
  return <Portfolio market={await getMarket()} />;
}
