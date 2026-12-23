import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/layout/Providers";

const mona = Mona_Sans({ subsets: ["latin"], variable: "--font-mona" });

export const metadata: Metadata = {
  metadataBase: new URL("https://figma2code-week3-ed2.vercel.app"),
  title: { default: "Tokena | Financial App", template: "%s | Tokena" },
  description: "A financial dashboard with live crypto prices, trending coins and the details of each coin.",
  openGraph: { siteName: "Tokena", type: "website", url: "/" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#14181f" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // next-themes sets the theme on <html> before React starts, hence suppressHydrationWarning.
    <html lang="en" className={mona.variable} suppressHydrationWarning>
      <body className="bg-background font-sans text-foreground antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
