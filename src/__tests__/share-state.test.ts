import { describe, expect, it } from "vitest";
import { COUNTRIES } from "@/data/carbon-data";
import { defaultInputs } from "@/lib/carbon-estimate";
import { decodeShareState, encodeShareState } from "@/lib/share-state";

describe("share state", () => {
  const code = Object.keys(COUNTRIES)[0] as keyof typeof COUNTRIES;
  it("round-trips a result through the query string", () => {
    const inputs = { ...defaultInputs(COUNTRIES[code]), diet: "vegan" as const };
    const decoded = decodeShareState(encodeShareState(code, inputs));
    expect(decoded?.country).toBe(code);
    expect(decoded?.inputs).toEqual(inputs);
  });
  it("rejects unknown countries and missing diet", () => {
    expect(decodeShareState("c=ZZ&d=vegan")).toBeNull();
    expect(decodeShareState(`c=${code}`)).toBeNull();
    expect(decodeShareState("")).toBeNull();
  });
  it("clamps and falls back on bad values", () => {
    const d = decodeShareState(`c=${code}&d=vegan&ck=-5&fs=abc&cf=rocket`);
    expect(d?.inputs.car.kmPerYear).toBe(12_000);
    expect(d?.inputs.car.fuel).toBe("petrol");
  });
});
