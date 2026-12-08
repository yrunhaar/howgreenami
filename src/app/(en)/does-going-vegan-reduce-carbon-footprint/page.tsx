import LandingPage from "@/components/LandingPage";
import { landingMetadata } from "@/lib/landing-meta";

const SLUG = "does-going-vegan-reduce-carbon-footprint";
export const metadata = landingMetadata(SLUG, "en");

export default function Page() {
  return <LandingPage slug={SLUG} locale="en" />;
}
