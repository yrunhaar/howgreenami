/** Guides hub copy (kept free of component imports so build scripts can read it). */
export { GUIDES_HUB as guidesHubCopy } from "@family/guides/labels";
export const guidesHub = {
  title: "Guides",
  description: "Plain-language guides to how carbon footprints and emissions are measured, with numbered sources.",
  intro: "Plain-language explainers on how emissions are measured. Every claim cites a numbered source.",
} as const;
