import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideArticle } from "@family/guides/GuideArticle";
import { relatedGuides } from "@family/guides/loader";
import { isLocaleCode, NON_DEFAULT_LOCALES } from "@family/i18n/locales";
import { guideChrome, guideMetadata, guides } from "@/lib/guides";

interface Props {
  readonly params: Promise<{ slug: string; guide: string }>;
}

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.flatMap((slug) => guides(slug).map((g) => ({ slug, guide: g.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, guide } = await params;
  if (!isLocaleCode(slug) || slug === "en") return {};
  const g = guides(slug).find((x) => x.slug === guide);
  return g ? guideMetadata(g, slug) : {};
}

export default async function LocaleGuidePage({ params }: Props) {
  const { slug, guide } = await params;
  if (!isLocaleCode(slug) || slug === "en") notFound();
  const g = guides(slug).find((x) => x.slug === guide);
  if (!g) notFound();
  return <GuideArticle guide={g} related={relatedGuides(guides(slug), g)} chrome={guideChrome(slug)} locale={slug} available={new Set(guides(slug).map((x) => x.slug))} />;
}
