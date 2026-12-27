import type { Metadata } from "next";

import "@/app/globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  metadataBase: new URL("https://olite.dev"),
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg"
  },
  title: {
    default: "Compliance Scanner AI Agent for Apps and Websites | Olite",
    template: "%s | Olite"
  },
  description:
    "Olite turns your AI coding agent into a compliance scanner. Free checks for privacy policies, cookies, accessibility, app age verification laws and social media ad disclosures.",
  openGraph: {
    title: "Olite",
    description:
      "Olite turns your AI coding agent into a compliance scanner. Free checks for privacy policies, cookies, accessibility, app age verification laws and social media ad disclosures.",
    url: "https://olite.dev",
    siteName: "Olite",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="site-shell">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}