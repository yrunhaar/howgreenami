import type { Metadata } from "next";
import { SITE_URL } from "@/site.config";

/** Site-wide metadata shared by both root layouts. Page titles and
 *  descriptions come from `lib/page-meta.ts`, never from here, so the brand
 *  is appended exactly once. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  keywords: [
    "how green am I",
    "carbon footprint calculator",
    "personal carbon footprint",
    "CO2 emissions per person",
    "Paris Agreement target",
    "1.5C target",
    "climate impact calculator",
    "diet carbon emissions",
    "flight carbon emissions",
    "household emissions",
    "carbon footprint by country",
    "Our World in Data",
    "DESNZ emission factors",
    "carbon inequality",
    "climate inequality",
  ],
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};
