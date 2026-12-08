import { describe, expect, it } from "vitest";
import { COUNTRIES } from "@/data/carbon-data";
import { gridContrast, hasImportGap, ratioDigits, since1990, type CalloutCountry } from "./country-callouts";

const mk = (code: string, grid: number, extra: Partial<CalloutCountry> = {}): CalloutCountry => ({
  code, perCapitaCO2: 5, co2Year: 2023, gridIntensityGCO2PerKWh: grid, consumptionCO2PerCapita: null, consumptionYear: null, history: [], ...extra,
});
const refs: Record<string, CalloutCountry> = { NO: mk("NO", 30), PL: mk("PL", 600) };
const by = (code: string) => refs[code] ?? null;

describe("gridContrast", () => {
  it("compares a dirty grid with Norway", () => {
    expect(gridContrast(mk("DE", 300), by)).toEqual({ other: "NO", ratio: 10, selfCleaner: false });
  });
  it("compares a clean grid with Poland, and the references with each other", () => {
    expect(gridContrast(mk("IS", 30), by)).toEqual({ other: "PL", ratio: 20, selfCleaner: true });
    expect(gridContrast(refs.NO, by)?.other).toBe("PL");
    expect(gridContrast(refs.PL, by)?.other).toBe("NO");
  });
  it("returns null without a usable grid figure", () => {
    expect(gridContrast(mk("XX", 0), by)).toBeNull();
    expect(gridContrast(mk("DE", 300), () => null)).toBeNull();
  });
});

describe("since1990 / hasImportGap / ratioDigits", () => {
  it("finds the 1990 point only", () => {
    expect(since1990(mk("GB", 1, { history: [{ year: 1990, perCapitaCO2: 10.5 }] }))).toEqual({ baseYear: 1990, baseValue: 10.5 });
    expect(since1990(mk("GB", 1, { history: [{ year: 1991, perCapitaCO2: 10.5 }] }))).toBeNull();
  });
  it("flags consumption above 1.5× territorial", () => {
    expect(hasImportGap(mk("CH", 1, { perCapitaCO2: 3.7, consumptionCO2PerCapita: 13.1, consumptionYear: 2024 }))).toBe(true);
    expect(hasImportGap(mk("CN", 1, { perCapitaCO2: 8, consumptionCO2PerCapita: 7, consumptionYear: 2024 }))).toBe(false);
  });
  it("rounds ratios for copy", () => {
    expect(ratioDigits(20.4)).toBe(0);
    expect(ratioDigits(1.8)).toBe(1);
  });
  it("matches the copy deck on real data (Switzerland import gap, UK 1990 point)", () => {
    expect(hasImportGap(COUNTRIES.CH)).toBe(true);
    expect(since1990(COUNTRIES.GB)?.baseYear).toBe(1990);
  });
});
