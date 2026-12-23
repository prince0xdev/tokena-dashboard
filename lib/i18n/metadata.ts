import type { Metadata } from "next";
import { messagesOf, type Messages } from "@/messages";
import { asLang } from "./lang";

interface Props {
  params: Promise<{ lang: string }>;
}

/** Makes the `generateMetadata` of a page: its title and description in the language asked for. */
export const pageMetadata =
  (page: keyof Messages["pages"], more?: Metadata) =>
  async ({ params }: Props): Promise<Metadata> => {
    const { title, text } = messagesOf(asLang((await params).lang)).pages[page];
    return { title, description: text, ...more };
  };
