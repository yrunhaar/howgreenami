import LandingPage from "@/components/LandingPage";
import { landingMetadata } from "@/lib/landing-meta";

const SLUG = "is-an-electric-car-greener";
export const metadata = landingMetadata(SLUG, "en");

export default function Page() {
  return <LandingPage slug={SLUG} locale="en" />;
}
