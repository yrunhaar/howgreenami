import { describe, expect, it } from "vitest";
import { selectFactors, SELECTORS } from "../fetch/desnz";
import { parseTable3, perYearTonnes } from "../fetch/diet";

const header = { A: "ID", B: "Scope", C: "Level 1", D: "Level 2", E: "Level 3", F: "Level 4", G: "Column Text", H: "UOM", I: "GHG/Unit", J: "GHG Conversion Factor 2026" };
const rowFor = (s: (typeof SELECTORS)[number], value: string, id: string) => ({
  A: id, C: s.l1, D: s.l2, E: s.l3, ...(s.l4 ? { F: s.l4 } : {}), ...(s.text ? { G: s.text } : {}), H: s.uom, I: "kg CO2e", J: value,
});

describe("desnz selectFactors", () => {
  const rows = [header, ...SELECTORS.map((s, i) => rowFor(s, String(0.1 + i / 100), `id${i}`))];
  it("picks one row per calculator factor", () => {
    const out = selectFactors(rows);
    expect(out).toHaveLength(SELECTORS.length);
    expect(out[0]).toEqual({ id: "id0", metric: SELECTORS[0].metric, value: 0.1 });
  });
  it("ignores per-gas rows and fails on ambiguity or absence", () => {
    expect(() => selectFactors([...rows, { ...rows[1], A: "dup" }])).toThrow(/matched 2 rows/);
    expect(() => selectFactors(rows.slice(0, 5))).toThrow(/matched 0 rows/);
    expect(selectFactors([...rows, { ...rows[1], A: "gas", I: "kg CO2e of CH4 per unit" }])).toHaveLength(SELECTORS.length);
  });
});

describe("diet Table 3", () => {
  const tr = (label: string, v: number) => `<tr><td>${label}</td><td>${v} (1, 2)</td><td>1</td></tr>`;
  const xml = `<table-wrap id="Tab3"><label>Table 3</label><caption>GWP100 CO2e</caption><table>${[
    ["Vegans", 2.47], ["Vegetarians", 4.16], ["Fish-eaters", 4.74], ["Low meat-eaters", 5.37], ["Medium meat-eaters", 7.04], ["High meat-eaters", 10.24],
  ].map(([l, v]) => tr(l as string, v as number)).join("")}</table></table-wrap>`;
  it("parses GWP100 per day and converts to tonnes per year", () => {
    const d = parseTable3(xml);
    expect(d.vegan).toBe(2.47);
    expect(d.heavy_meat).toBe(10.24);
    expect(perYearTonnes(2.47)).toBe(0.9016);
  });
  it("fails loudly when the table is missing", () => {
    expect(() => parseTable3("<table-wrap><label>Table 2</label></table-wrap>")).toThrow(/Table 3/);
  });
});
