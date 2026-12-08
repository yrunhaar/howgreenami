import { sectionMetadata } from "@/lib/page-meta";
import SectionPage from "@/site/section-pages";

export const metadata = sectionMetadata("en", "diet");

export default function Page() {
  return <SectionPage section="diet" locale="en" />;
}
