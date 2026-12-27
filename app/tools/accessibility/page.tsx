import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  path: "/tools/accessibility",
  title: "Free Website Accessibility Checker for WCAG",
  description:
    "Run a free public-page accessibility scan for missing alt text, labels, page titles, accessible names, iframe titles, and other visible WCAG warning signs."
});

export default function AccessibilityToolPage() {
  return <ToolPage tool="accessibility" />;
}