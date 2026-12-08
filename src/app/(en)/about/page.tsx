import { sectionMetadata } from "@/lib/page-meta";
import SectionPage from "@/site/section-pages";

export const metadata = sectionMetadata("en", "about");

export default function Page() {
  return <SectionPage section="about" locale="en" />;
}
