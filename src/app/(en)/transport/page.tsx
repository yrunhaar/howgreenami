import { sectionMetadata } from "@/lib/page-meta";
import SectionPage from "@/site/section-pages";

export const metadata = sectionMetadata("en", "transport");

export default function Page() {
  return <SectionPage section="transport" locale="en" />;
}
