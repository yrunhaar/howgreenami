import { sectionMetadata } from "@/lib/page-meta";
import SectionPage from "@/site/section-pages";

export const metadata = sectionMetadata("en", "faq");

export default function Page() {
  return <SectionPage section="faq" locale="en" />;
}
