import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import "../globals.css";
import { Providers } from "@/components/layout/Providers";
import { asLang, LANGS } from "@/lib/i18n/lang";
import { TextProvider } from "@/lib/i18n/text";
import { messagesOf } from "@/messages";

const mona = Mona_Sans({ subsets: ["latin"], variable: "--font-mona" });

export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

/** An address such as /robots.txt is not a language: it does not exist. */
export const dynamicParams = false;

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { title, text } = messagesOf(asLang((await params).lang)).pages.home;
  return {
    metadataBase: new URL("https://tokena-alpha.vercel.app"),
    title: { default: title, template: "%s | Tokena" },
    description: text,
    openGraph: { siteName: "Tokena", type: "website", url: "/" },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#14181f" },
  ],
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const lang = asLang((await params).lang);
  return (
    // next-themes sets the theme on <html> before React starts, hence suppressHydrationWarning.
    <html lang={lang} className={mona.variable} suppressHydrationWarning>
      <body className="bg-background font-sans text-foreground antialiased">
        <TextProvider lang={lang} t={messagesOf(lang)}>
          <Providers>{children}</Providers>
        </TextProvider>
      </body>
    </html>
  );
}
