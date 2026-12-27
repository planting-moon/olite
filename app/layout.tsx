import type { Metadata } from "next";

import "@/app/globals.css";
import { JsonLd } from "@/app/components/json-ld";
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
    "Olite turns your AI coding agent into a compliance scanner. Free checks for privacy policies, cookies, accessibility, app age verification laws and social media ad disclosures."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <JsonLd
          data={{
            "@type": "Organization",
            "@id": "https://olite.dev/#organization",
            name: "Olite",
            legalName: "Planting Moon LLC",
            url: "https://olite.dev",
            logo: "https://olite.dev/logo.png",
            description: "Free, open source compliance checks for apps, websites and social media posts.",
            email: "hello@olite.dev",
            contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "hello@olite.dev" },
            sameAs: ["https://github.com/planting-moon/olite", "https://www.npmjs.com/package/olite-mcp"]
          }}
        />
        <div className="site-shell">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}