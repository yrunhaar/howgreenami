import { sectionMetadata } from "@/lib/page-meta";
import SectionPage from "@/site/section-pages";

export const metadata = sectionMetadata("en", "electric-cars");

export default function Page() {
  return <SectionPage section="electric-cars" locale="en" />;
}
