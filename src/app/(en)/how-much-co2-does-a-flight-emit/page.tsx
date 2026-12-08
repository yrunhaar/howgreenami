import LandingPage from "@/components/LandingPage";
import { landingMetadata } from "@/lib/landing-meta";

const SLUG = "how-much-co2-does-a-flight-emit";
export const metadata = landingMetadata(SLUG, "en");

export default function Page() {
  return <LandingPage slug={SLUG} locale="en" />;
}
