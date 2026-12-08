"use client";

import CarbonCalculator from "@/components/CarbonCalculator";
import { CalculatorShell } from "@family/ui/CalculatorShell";
import { UI_COPY } from "@family/i18n/ui-copy";
import { useDictionary, useLanguage } from "@/components/LanguageProvider";
import type { PresetKey } from "@/lib/landings/presets";

/** Calculator preset for an intent landing: the real calculator, opened on the relevant step. */
export default function LandingCalculator({ country, preset }: { readonly country: string; readonly preset: PresetKey }) {
  const t = useDictionary();
  const { locale } = useLanguage();
  return (
    <CalculatorShell eyebrow={t.calculator.heading} privacy={UI_COPY[locale].privacy}>
      <CarbonCalculator initialCountry={country} preset={preset} />
    </CalculatorShell>
  );
}
