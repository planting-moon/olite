import type { Metadata } from "next";

import { ToolPage } from "@/components/tool-page";

export const metadata: Metadata = {
  title: "Free Privacy Policy Checker for Websites",
  description:
    "Free privacy policy checker. Enter a website to see which GDPR and CCPA topics its policy covers and what may be missing. No sign-up.",
  alternates: { canonical: "https://olite.dev/tools/privacy" },
  openGraph: {
    title: "Free Privacy Policy Checker for Websites | Olite",
    description:
      "Enter a website to see which GDPR and CCPA topics its privacy policy covers and what may be missing.",
    url: "https://olite.dev/tools/privacy"
  }
};

export default function PrivacyToolPage() {
  return <ToolPage tool="privacy" />;
}