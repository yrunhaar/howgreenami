import Link from "next/link";
import { localePath } from "@family/i18n/urls";
import type { LocaleCode } from "@family/i18n/locales";
import { GUIDE_LABELS } from "@family/guides/labels";
import { guides } from "@/lib/guides";

/** Links from a country page to the explainer guides (same locale). */
export default function CountryGuides({ locale }: { readonly locale: LocaleCode }) {
  const list = guides(locale);
  if (list.length === 0) return null;
  return (
    <section aria-label={GUIDE_LABELS[locale].countryGuides} className="mx-auto max-w-5xl px-4 pb-10">
      <h2 className="font-[family-name:var(--font-heading)] text-xl mb-3">{GUIDE_LABELS[locale].countryGuides}</h2>
      <ul className="flex flex-wrap gap-2 text-sm">
        {list.map((g) => (
          <li key={g.slug}>
            <Link href={localePath(locale, `/guides/${g.slug}`)} className="inline-block rounded-full border border-border-subtle bg-bg-card px-3 py-1.5 hover:underline">{g.short}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
