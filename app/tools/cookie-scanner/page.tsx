import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  path: "/tools/cookie-scanner",
  title: "Free Website Cookie Scanner",
  description:
    "Scan a public page for cookie-policy visibility, banner cues, reject and manage controls, and obvious tracking signals before deeper consent verification."
});

export default function CookieScannerPage() {
  return <ToolPage tool="cookie" />;
}