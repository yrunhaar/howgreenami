import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingPage from "@/components/LandingPage";
import { landingMetadata } from "@/lib/landing-meta";
import { router } from "@/site.config";
import { isLocaleCode } from "@family/i18n/locales";

const SLUG = "does-going-vegan-reduce-carbon-footprint";
interface PageProps {
  readonly params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => router.localeParams();
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return isLocaleCode(slug) ? landingMetadata(SLUG, slug) : {};
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  if (!isLocaleCode(slug) || slug === "en") notFound();
  return <LandingPage slug={SLUG} locale={slug} />;
}
