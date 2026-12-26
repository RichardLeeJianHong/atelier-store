import type { Metadata } from "next";
import { Cormorant_Garamond, Inter_Tight } from "next/font/google";

import { SiteFooter } from "@/components/layout/site-footer";
import { AnnouncementBar, SiteHeader } from "@/components/layout/site-header";

import "./globals.css";

// UI + body text.
const sans = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

// Editorial display headings.
const serif = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Atelier Store",
    template: "%s | Atelier Store",
  },
  description:
    "Ready-to-wear, leather goods and fine jewelry, considered and made to last.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="btn btn-primary btn-sm fixed top-2 left-2 z-50 -translate-y-20 focus:translate-y-0"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
