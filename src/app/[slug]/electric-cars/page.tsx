import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { sectionMetadata } from "@/lib/page-meta";
import { router } from "@/site.config";
import SectionPage from "@/site/section-pages";
import { isLocaleCode } from "@family/i18n/locales";

interface PageProps {
  readonly params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => router.localeParams();

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return isLocaleCode(slug) ? sectionMetadata(slug, "electric-cars") : {};
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  if (!isLocaleCode(slug)) notFound();
  return <SectionPage section="electric-cars" locale={slug} />;
}
