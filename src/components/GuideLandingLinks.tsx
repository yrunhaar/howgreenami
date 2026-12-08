import Link from "@family/ui/Link";
import type { LocaleCode } from "@family/i18n/locales";
import { localePath } from "@family/i18n/urls";
import { RELATED_QUESTIONS, landingsForGuide } from "@/lib/guide-landings";

interface GuideLandingLinksProps {
  readonly guide: string;
  readonly locale?: LocaleCode;
}

/** "Related questions" under a guide: the intent landings it answers, in the reader's language. */
export default function GuideLandingLinks({ guide, locale = "en" }: GuideLandingLinksProps) {
  const links = landingsForGuide(guide, locale);
  if (links.length === 0) return null;
  return (
    <aside className="container-page mx-auto max-w-3xl pb-16" aria-labelledby="related-questions">
      <h2 id="related-questions" className="font-display mb-4 text-2xl font-semibold text-fg">{RELATED_QUESTIONS[locale]}</h2>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.slug}><Link href={localePath(locale, `/${l.slug}`)} className="text-accent-text underline underline-offset-2">{l.title}</Link></li>
        ))}
      </ul>
    </aside>
  );
}
