import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  path: "/tools/privacy",
  title: "Free Privacy Policy Checker for Websites",
  description:
    "Free privacy policy checker. Enter a website to see which GDPR and CCPA topics its policy covers and what may be missing. No sign-up."
});

export default function PrivacyToolPage() {
  return <ToolPage tool="privacy" />;
}