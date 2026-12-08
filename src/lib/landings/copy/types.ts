/** Copy for one landing in one locale. Numbers are `{placeholders}` bound to data at build time (see ../figures.ts). */
export interface LandingCopy {
  /** H1. */
  readonly t: string;
  /** SEO title. */
  readonly s: string;
  /** Meta description. */
  readonly d: string;
  /** Answer-first paragraph. */
  readonly a: string;
  /** Sections: [heading, ...paragraphs]. */
  readonly sec: readonly (readonly string[])[];
  /** FAQ: [question, answer]. */
  readonly faq: readonly (readonly [string, string])[];
}

export type LandingCopySet = Readonly<Record<string, LandingCopy>>;
