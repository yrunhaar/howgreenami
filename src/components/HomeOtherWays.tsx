import Link from "@family/ui/Link";
import type { LocaleCode } from "@family/i18n/locales";
import { localePath } from "@family/i18n/urls";
import { HOME_COPY } from "@/lib/i18n/content/home-copy";
import { LANDING_SLUGS, titlesFor } from "@/lib/landings";

interface HomeOtherWaysProps {
  readonly locale?: LocaleCode;
}

/** Home "Other ways to ask": the ten intent landings, titled in the reader's language. Server-rendered. */
export default function HomeOtherWays({ locale = "en" }: HomeOtherWaysProps) {
  const titles = titlesFor(locale);
  return (
    <section className="container-page border-t border-hairline py-16 sm:py-20" aria-labelledby="other-ways">
      <h2 id="other-ways" className="font-display mb-8 text-3xl font-semibold text-fg sm:text-4xl">{HOME_COPY[locale].otherWays}</h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {LANDING_SLUGS.map((slug) => (
          <li key={slug} className="rounded-xl border border-hairline bg-surface-raised p-4">
            <Link href={localePath(locale, `/${slug}`)} className="font-medium text-fg hover:underline">{titles[slug]}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
