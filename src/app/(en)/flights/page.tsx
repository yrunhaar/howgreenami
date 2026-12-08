import { sectionMetadata } from "@/lib/page-meta";
import SectionPage from "@/site/section-pages";

export const metadata = sectionMetadata("en", "flights");

export default function Page() {
  return <SectionPage section="flights" locale="en" />;
}
