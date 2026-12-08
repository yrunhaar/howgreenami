/** Live GB grid carbon intensity (National Grid ESO / Carbon Intensity API). Client-side only. */
export const LIVE_GB_URL = "https://api.carbonintensity.org.uk/intensity";

export interface LiveIntensity {
  readonly gCO2PerKWh: number;
  readonly kind: "actual" | "forecast";
  readonly from: string;
}

/** Parses the API payload; prefers the measured value, falls back to the forecast. Null if unusable. */
export function parseLiveIntensity(json: unknown): LiveIntensity | null {
  const entry = (json as { data?: { from?: string; intensity?: { actual?: number | null; forecast?: number | null } }[] } | null)?.data?.[0];
  const i = entry?.intensity;
  if (!entry || !i) return null;
  if (typeof i.actual === "number" && Number.isFinite(i.actual)) return { gCO2PerKWh: Math.round(i.actual), kind: "actual", from: entry.from ?? "" };
  if (typeof i.forecast === "number" && Number.isFinite(i.forecast)) return { gCO2PerKWh: Math.round(i.forecast), kind: "forecast", from: entry.from ?? "" };
  return null;
}

export async function fetchLiveIntensity(signal?: AbortSignal): Promise<LiveIntensity | null> {
  try {
    const res = await fetch(LIVE_GB_URL, { signal, headers: { Accept: "application/json" } });
    return res.ok ? parseLiveIntensity(await res.json()) : null;
  } catch {
    return null;
  }
}
