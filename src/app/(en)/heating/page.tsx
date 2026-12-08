import { sectionMetadata } from "@/lib/page-meta";
import SectionPage from "@/site/section-pages";

export const metadata = sectionMetadata("en", "heating");

export default function Page() {
  return <SectionPage section="heating" locale="en" />;
}
