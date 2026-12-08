"use client";

import { useEffect, useState } from "react";
import { fetchLiveIntensity, LIVE_GB_URL, type LiveIntensity } from "@/lib/live-grid";

/** Live GB grid intensity next to the yearly figure. Renders nothing until (and unless) the API answers. */
export default function LiveGbGrid({ label, source }: { readonly label: string; readonly source: string }) {
  const [live, setLive] = useState<LiveIntensity | null>(null);
  useEffect(() => {
    const ctl = new AbortController();
    void fetchLiveIntensity(ctl.signal).then(setLive);
    return () => ctl.abort();
  }, []);
  if (!live) return null;
  return (
    <p className="mt-2 text-center font-mono text-[11px] text-fg-subtle" data-live-grid>
      {label}: {live.gCO2PerKWh} g/kWh <span aria-hidden="true">·</span>{" "}
      <a href={LIVE_GB_URL} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-2">
        {source}
      </a>
    </p>
  );
}
