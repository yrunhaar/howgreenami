import { sectionMetadata } from "@/lib/page-meta";
import SectionPage from "@/site/section-pages";

export const metadata = sectionMetadata("en", "map");

export default function Page() {
  return <SectionPage section="map" locale="en" />;
}
