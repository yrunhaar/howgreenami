/** Prebuild: committed snapshots -> src/generated/*.json (gitignored). Pure and offline. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { COUNTRIES } from "@family/i18n/countries";
import { readProvenance, readSnapshot, type Row } from "@family/data";
import { buildCountry, edgarDivergence, latestTable, pick } from "./transform";

const root = process.cwd();
const out = join(root, "src", "generated");
mkdirSync(out, { recursive: true });
const write = (name: string, v: unknown) => writeFileSync(join(out, name), JSON.stringify(v));

function load(id: string): readonly Row[] {
  const s = readSnapshot({ root }, id);
  if (!s) throw new Error(`generate: dataset ${id} has no snapshot; run pnpm data:refresh`);
  return s.snapshot.rows;
}

const co2Rows = load("owid-co2");
const co2 = latestTable(co2Rows);
const grid = latestTable(load("ember-grid"));
const cons = latestTable(load("owid-consumption"));
const edgar = latestTable(load("wb-edgar"));
const hist = co2Rows.filter((r) => r.metric === "co2_pc_hist");

/** Not on the World Bank real-country list that defines the 196-country set (data/howgreenami/countries.md). */
const NOT_IN_SCOPE: ReadonlySet<string> = new Set(["TW"]);

const countries = COUNTRIES.filter((c) => !NOT_IN_SCOPE.has(c.iso2)).flatMap((c) => {
  const rec = buildCountry(c.iso2, co2, grid, cons, hist);
  return rec ? [rec] : [];
});
write("countries.json", countries);

const world = {
  perCapitaCO2: pick(co2, "WO", "co2_pc"),
  consumptionCO2PerCapita: pick(cons, "WO", "consumption_co2_pc"),
  gridIntensity: pick(grid, "WO", "grid_gco2_kwh"),
  history: hist.filter((h) => h.geo === "WO").map((h) => ({ year: h.year, perCapitaCO2: Math.round(h.value * 10) / 10 })).sort((a, b) => a.year - b.year),
};
write("world.json", world);

const factorRows = load("desnz-factors");
write("factors.json", {
  desnz: Object.fromEntries(factorRows.map((r) => [r.metric, r.value])),
  diet: Object.fromEntries(load("diet-scarborough").map((r) => [r.metric.replace(/^diet_/, ""), r.value])),
  food: load("owid-food").map((r) => ({ food: r.tag ?? r.metric, kgCO2ePerKg: r.value, year: r.year })).sort((a, b) => b.kgCO2ePerKg - a.kgCO2ePerKg),
});

const published = new Set(countries.map((c) => c.code));
const excluded = COUNTRIES.filter((c) => !published.has(c.iso2)).map((c) => c.iso2);
write("edgar-divergence.json", edgarDivergence(co2, edgar, [...published]));

const LABELS: Readonly<Record<string, string>> = {
  "owid-co2": "Our World in Data / Global Carbon Project, territorial CO2",
  "owid-consumption": "Our World in Data / Global Carbon Project, consumption-based CO2",
  "ember-grid": "Ember via Our World in Data, electricity carbon intensity",
  "owid-food": "Poore & Nemecek (2018) via Our World in Data",
  "wb-edgar": "EDGAR via World Bank, CO2 per capita (cross-check)",
  "desnz-factors": "UK DESNZ factors",
  "diet-scarborough": "Scarborough et al. (2023)",
};
const provenance = Object.fromEntries(
  Object.keys(LABELS).flatMap((id) => {
    const p = readProvenance({ root }, id);
    return p ? [[id, { label: LABELS[id], year: p.latest_year, updated: p.updated_at, url: p.source_url, licence: p.licence }]] : [];
  }),
);
write("provenance.json", provenance);
console.log(`data:generate ok: ${countries.length} countries published, ${excluded.length} without a complete sourced set (${excluded.join(",")})`);
