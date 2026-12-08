import { sectionMetadata } from "@/lib/page-meta";
import SectionPage from "@/site/section-pages";

export const metadata = sectionMetadata("en", "report");

export default function Page() {
  return <SectionPage section="report" locale="en" />;
}
