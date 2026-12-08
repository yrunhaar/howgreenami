/** Data-bound callouts for country pages (copy deck #6–8). Pure: inputs are generated country figures. */

export interface CalloutCountry {
  readonly code: string;
  readonly perCapitaCO2: number;
  readonly co2Year: number;
  readonly gridIntensityGCO2PerKWh: number;
  readonly consumptionCO2PerCapita: number | null;
  readonly consumptionYear: number | null;
  readonly history: readonly { readonly year: number; readonly perCapitaCO2: number }[];
}

/** Reference grids from the copy deck: Norway (clean) and Poland (coal-heavy). */
export const CLEAN_REF = "NO";
export const DIRTY_REF = "PL";
const MIN_RATIO = 1.5;

export interface GridContrast {
  readonly other: string;
  /** Dirtier grid divided by cleaner grid (≥ 1.5). */
  readonly ratio: number;
  /** True when the page's country has the cleaner grid of the two. */
  readonly selfCleaner: boolean;
}

/** Contrast the country's grid with Norway's or Poland's, whichever differs by at least 1.5×. */
export function gridContrast(c: CalloutCountry, byCode: (code: string) => CalloutCountry | null): GridContrast | null {
  const g = c.gridIntensityGCO2PerKWh;
  const clean = byCode(CLEAN_REF);
  const dirty = byCode(DIRTY_REF);
  if (!(g > 0) || !clean || !dirty) return null;
  if (c.code !== CLEAN_REF && clean.gridIntensityGCO2PerKWh > 0 && g / clean.gridIntensityGCO2PerKWh >= MIN_RATIO) {
    return { other: CLEAN_REF, ratio: g / clean.gridIntensityGCO2PerKWh, selfCleaner: false };
  }
  if (c.code !== DIRTY_REF && dirty.gridIntensityGCO2PerKWh / g >= MIN_RATIO) {
    return { other: DIRTY_REF, ratio: dirty.gridIntensityGCO2PerKWh / g, selfCleaner: true };
  }
  return null;
}

export interface SinceBaseline {
  readonly baseYear: number;
  readonly baseValue: number;
}

/** The 1990 per-capita CO₂ point (UNFCCC base year), when the history has one. */
export function since1990(c: CalloutCountry): SinceBaseline | null {
  const p = c.history.find((h) => h.year === 1990);
  return p && p.perCapitaCO2 > 0 && c.co2Year > 1990 ? { baseYear: 1990, baseValue: p.perCapitaCO2 } : null;
}

export const IMPORT_GAP_RATIO = 1.5;

/** True when consumption-based CO₂ exceeds territorial CO₂ by more than 1.5×. */
export const hasImportGap = (c: CalloutCountry): boolean =>
  c.consumptionCO2PerCapita !== null && c.consumptionYear !== null && c.perCapitaCO2 > 0 && c.consumptionCO2PerCapita / c.perCapitaCO2 > IMPORT_GAP_RATIO;

/** Ratio shown in copy: whole number from 3×, one decimal below. */
export const ratioDigits = (r: number): number => (r >= 3 ? 0 : 1);
