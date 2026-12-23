import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Providers } from "@/components/layout/Providers";

const mona = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona" });

export const metadata: Metadata = {
  metadataBase: new URL("https://figma2code-week3-ed2.vercel.app"),
  title: { default: "Tokena | The crypto market at a glance", template: "%s | Tokena" },
  description: "A map of the 40 largest cryptocurrencies, live prices in dollars, euros, CFA francs and naira, and a private portfolio kept in your browser.",
  openGraph: { siteName: "Tokena", type: "website", url: "/" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f6fa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0f1d" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // next-themes sets the theme on <html> before React starts, hence suppressHydrationWarning.
    <html lang="en" className={mona.variable} suppressHydrationWarning>
      <body className="flex min-h-svh flex-col bg-background font-sans text-foreground antialiased">
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
