import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComingSoon } from "@/components/layout/ComingSoon";
import { MENU } from "@/lib/menu";

/** The menu entries that are not built yet. To build one, give it its own folder next to this one. */

type Props = { params: Promise<{ section: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => MENU.slice(1).map(({ href }) => ({ section: href.slice(1) }));

const find = async (params: Props["params"]) => {
  const { section } = await params;
  return MENU.find(({ href }) => href === `/${section}`);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await find(params))?.name, robots: { index: false } };
}

export default async function SectionPage({ params }: Props) {
  const item = await find(params);
  if (!item) notFound();
  return <ComingSoon name={item.name} />;
}
