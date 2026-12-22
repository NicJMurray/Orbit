import type { Metadata, Viewport } from "next";
import { SiteFooter, SiteHeader } from "../components/orbit/SiteChrome";
import { ALDER_CASE, SITE_ORIGIN } from "../lib/site-content";
import "./globals.css";

export const viewport: Viewport = { themeColor: "#141210" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: { default: "Aubit | Independent Google Ads & PPC Audits", template: "%s · Aubit" },
  description: "Independent Google Ads audits for agencies and in-house teams. Get an interactive PPC report with visual evidence, prioritised fixes and a built-in presentation.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "Aubit | Independent Google Ads audits",
    description: "Start with the fixes that matter most, explore the evidence and present the findings from one interactive Google Ads audit.",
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
        <script defer src="https://collect.njmurray.com/tracker.js" />
        <a href="#main-content" className="skip-link">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
