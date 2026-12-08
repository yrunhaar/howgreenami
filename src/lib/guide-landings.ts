/** Which intent landings each guide answers, for the guide pages' "Related questions" block. */
import type { LocaleCode } from "@family/i18n/locales";
import { LANDING_SLUGS, titlesFor } from "@/lib/landings";

export const GUIDE_LANDINGS: Readonly<Record<string, readonly string[]>> = {
  "carbon-footprint-of-food": ["does-going-vegan-reduce-carbon-footprint", "how-to-reduce-my-carbon-footprint", "lifestyle-check"],
  "co2-vs-co2e": ["how-much-do-i-pollute", "is-my-footprint-high", "which-country-emits-most-per-person"],
  "do-carbon-offsets-work": ["how-to-reduce-my-carbon-footprint", "how-much-co2-does-a-flight-emit", "how-much-do-i-pollute"],
  "is-flying-worse-than-driving": ["how-much-co2-does-a-flight-emit", "is-an-electric-car-greener", "how-to-reduce-my-carbon-footprint"],
  "production-vs-consumption-emissions": ["which-country-emits-most-per-person", "how-clean-is-my-electricity", "is-my-footprint-high"],
  "what-is-an-average-carbon-footprint": ["is-my-footprint-high", "how-much-do-i-pollute", "which-country-emits-most-per-person", "lifestyle-check"],
};

export const RELATED_QUESTIONS: Readonly<Record<LocaleCode, string>> = {
  en: "Related questions", es: "Preguntas relacionadas", de: "Verwandte Fragen", fr: "Questions liées",
  "zh-cn": "相关问题", ja: "関連する質問", pt: "Perguntas relacionadas", it: "Domande correlate",
};

export interface LandingLink {
  readonly slug: string;
  readonly title: string;
}

/** Landings linked from a guide, titled in `locale`; unknown guides or slugs yield nothing. */
export function landingsForGuide(guide: string, locale: LocaleCode): readonly LandingLink[] {
  const titles = titlesFor(locale);
  return (GUIDE_LANDINGS[guide] ?? []).filter((s) => LANDING_SLUGS.includes(s)).map((slug) => ({ slug, title: titles[slug] }));
}
