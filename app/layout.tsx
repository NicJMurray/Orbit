import type { Metadata, Viewport } from "next";
import { SiteFooter, SiteHeader } from "../components/orbit/SiteChrome";
import { ALDER_CASE, SITE_ORIGIN } from "../lib/site-content";
import "./globals.css";

export const viewport: Viewport = { themeColor: "#141210" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: { default: "Aubit | Independent Google Ads & PPC Audits", template: "%s · Aubit" },
  description: "Independent Google Ads and paid search audits for agencies and in-house teams. Find wasted spend, tracking gaps and what to fix first in an interactive report you can keep.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "Aubit | Independent Google Ads audits",
    description: "See where your Google Search spend goes and what to fix first, in an interactive report you can keep.",
    siteName: "Aubit",
    type: "website",
    locale: "en_GB",
    images: [{ url: ALDER_CASE.image, alt: ALDER_CASE.imageAlt }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
