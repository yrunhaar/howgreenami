import { describe, expect, it } from "vitest";
import { COUNTRIES } from "@/data/carbon-data";
import { curveRange, densityPath, fitFootprint, homeEstimate, quipTier, xFraction } from "@/lib/home-viz";

describe("home-viz", () => {
  const us = COUNTRIES.US;
  it("a vegan with no flights emits less than a heavy-meat frequent flyer", () => {
    const low = homeEstimate(us, "vegan", 0);
    const high = homeEstimate(us, "heavy_meat", 12);
    expect(low.total).toBeLessThan(high.total);
    expect(low.pctBelow).toBeLessThan(high.pctBelow);
  });
  it("clamps flights", () => {
    expect(homeEstimate(us, "vegan", -3).total).toBe(homeEstimate(us, "vegan", 0).total);
  });
  it("picks quip tiers", () => {
    expect([quipTier(2, 4.7, 2.3), quipTier(4, 4.7, 2.3), quipTier(7, 4.7, 2.3), quipTier(14, 4.7, 2.3)]).toEqual([0, 1, 2, 3]);
  });
  it("fits and positions on the curve", () => {
    const fit = fitFootprint(5);
    expect(fit).not.toBeNull();
    if (!fit) return;
    const { lo, hi } = curveRange(fit);
    expect(hi).toBeGreaterThan(lo);
    expect(xFraction(fit, 1)).toBeLessThan(xFraction(fit, 5));
    expect(xFraction(fit, 5)).toBeLessThan(xFraction(fit, 50));
    expect(densityPath(fit, 400, 120)).toMatch(/^M/);
    expect(fitFootprint(0)).toBeNull();
  });
});
