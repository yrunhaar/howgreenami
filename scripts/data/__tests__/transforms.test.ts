import { describe, expect, it } from "vitest";
import type { Row } from "@family/data";
import { parseCsv, latestBy } from "../fetch/csv";
import { iso2FromIso3 } from "../fetch/common";
import { buildCountry, edgarDivergence, latestTable } from "../transform";
import { SPECS } from "../schemas";
import { parseLiveIntensity } from "../../../src/lib/live-grid";

const row = (geo: string, metric: string, year: number, value: number): Row => ({ geo, year, metric, value });

describe("parseCsv", () => {
  it("handles quotes, escaped quotes, CRLF and empty fields", () => {
    const rows = parseCsv('a,b,c\r\n"x,1","he said ""hi""",\r\n2,,3\r\n');
    expect(rows).toEqual([
      { a: "x,1", b: 'he said "hi"', c: "" },
      { a: "2", b: "", c: "3" },
    ]);
  });
  it("latestBy keeps the newest year and ignores stale rows", () => {
    const m = latestBy([{ g: "A", year: 2010 }, { g: "A", year: 2023 }, { g: "B", year: 2001 }], (o) => o.g, 2015);
    expect([...m.keys()]).toEqual(["A"]);
    expect(m.get("A")?.year).toBe(2023);
  });
});

describe("iso mapping", () => {
  it("maps real countries, the world and Kosovo; drops aggregates", () => {
    expect(iso2FromIso3("DEU")).toBe("DE");
    expect(iso2FromIso3("OWID_WRL")).toBe("WO");
    expect(iso2FromIso3("OWID_KOS")).toBe("XK");
    expect(iso2FromIso3("OWID_AFR")).toBeNull();
    expect(iso2FromIso3("")).toBeNull();
  });
});

describe("buildCountry", () => {
  const co2 = latestTable([row("DE", "population", 2023, 8.4e7), row("DE", "co2_pc", 2023, 7.96), row("DE", "co2_total", 2023, 668.4), row("DE", "ghg_pc", 2023, 9.97), row("FR", "population", 2023, 6.8e7), row("FR", "co2_pc", 2023, 4.5)]);
  const grid = latestTable([row("DE", "grid_gco2_kwh", 2024, 344.4), row("FR", "grid_gco2_kwh", 2020, 50)]);
  const cons = latestTable([row("DE", "consumption_co2_pc", 2024, 9.13)]);
  const hist = [row("DE", "co2_pc_hist", 2000, 10.34), row("DE", "co2_pc_hist", 2023, 7.96), row("FR", "co2_pc_hist", 2000, 6)];

  it("rounds, keeps optional rows and builds a sorted history ending at the latest year", () => {
    const c = buildCountry("DE", co2, grid, cons, hist);
    expect(c).toMatchObject({ code: "DE", perCapitaCO2: 8, gridIntensityGCO2PerKWh: 344, totalMtCO2: 668, consumptionCO2PerCapita: 9.1, ghgPerCapita: 10 });
    expect(c?.history.map((p) => p.year)).toEqual([2000, 2023]);
  });
  it("does not publish a country whose grid value is stale", () => {
    expect(buildCountry("FR", co2, grid, cons, hist)).toBeNull();
  });
  it("hides optional rows that are missing or stale instead of estimating them", () => {
    const c = buildCountry("DE", co2, grid, latestTable([row("DE", "consumption_co2_pc", 2015, 9)]), hist);
    expect(c?.consumptionCO2PerCapita).toBeNull();
    expect(c?.consumptionYear).toBeNull();
  });
  it("derives total from per capita x population when OWID has none, and never invents unknown countries", () => {
    const c = buildCountry("FR", co2, latestTable([row("FR", "grid_gco2_kwh", 2024, 50)]), cons, hist);
    expect(c?.totalMtCO2).toBe(306);
    expect(buildCountry("ZZ", co2, grid, cons, hist)).toBeNull();
  });
});

describe("edgarDivergence", () => {
  it("reports only countries beyond the tolerance, largest first", () => {
    const co2 = latestTable([row("A", "co2_pc", 2023, 10), row("B", "co2_pc", 2023, 10), row("C", "co2_pc", 2023, 10)]);
    const edgar = latestTable([row("A", "co2_pc_edgar", 2023, 10.5), row("B", "co2_pc_edgar", 2023, 20), row("C", "co2_pc_edgar", 2023, 5)]);
    expect(edgarDivergence(co2, edgar, ["A", "B", "C"]).map((d) => d.code)).toEqual(["B", "C"]);
  });
});

describe("dataset bounds", () => {
  it("covers open-ended metric families by prefix and rejects unknown metrics", () => {
    expect(SPECS["owid-food"].bounds.food_kg_beef_beef_herd).toBeDefined();
    expect(SPECS["owid-co2"].bounds.not_a_metric).toBeUndefined();
  });
});

describe("parseLiveIntensity", () => {
  it("prefers the measured value, falls back to the forecast, rejects junk", () => {
    expect(parseLiveIntensity({ data: [{ from: "t", intensity: { actual: 101.4, forecast: 90 } }] })).toMatchObject({ gCO2PerKWh: 101, kind: "actual" });
    expect(parseLiveIntensity({ data: [{ intensity: { actual: null, forecast: 90 } }] })).toMatchObject({ gCO2PerKWh: 90, kind: "forecast" });
    expect(parseLiveIntensity({ data: [] })).toBeNull();
    expect(parseLiveIntensity(null)).toBeNull();
  });
});
