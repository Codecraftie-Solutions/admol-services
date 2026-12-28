import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { site } from "@/content/site";
import { isIndexable } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Solar & Infrastructure Abuja`,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  robots: isIndexable
    ? { index: true, follow: true, "max-image-preview": "large" }
    : { index: false, follow: false },
  verification: { google: "zkwwZ9ak7GJGw9Aj0MjV3iyvSY15mwJdTGLeULuz9GQ" },
  openGraph: { type: "website", locale: "en_NG", siteName: site.name },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
