import { sectionMetadata } from "@/lib/page-meta";
import SectionPage from "@/site/section-pages";

export const metadata = sectionMetadata("en", "compare");

export default function Page() {
  return <SectionPage section="compare" locale="en" />;
}
