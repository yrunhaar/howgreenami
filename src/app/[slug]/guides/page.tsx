import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideHub } from "@family/guides/GuideHub";
import { isLocaleCode, NON_DEFAULT_LOCALES } from "@family/i18n/locales";
import { guideChrome, guides, GUIDES_HUB, hubMetadata } from "@/lib/guides";

interface Props {
  readonly params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return isLocaleCode(slug) && slug !== "en" ? hubMetadata(slug) : {};
}

export default async function LocaleGuidesPage({ params }: Props) {
  const { slug } = await params;
  if (!isLocaleCode(slug) || slug === "en") notFound();
  const all = guides(slug);
  if (all.length === 0) notFound();
  return <GuideHub guides={all} chrome={guideChrome(slug)} title={GUIDES_HUB[slug].title} intro={GUIDES_HUB[slug].intro} locale={slug} />;
}
