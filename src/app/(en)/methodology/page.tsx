import { sectionMetadata } from "@/lib/page-meta";
import SectionPage from "@/site/section-pages";

export const metadata = sectionMetadata("en", "methodology");

export default function Page() {
  return <SectionPage section="methodology" locale="en" />;
}
