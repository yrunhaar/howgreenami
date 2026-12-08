export interface AboutCopy {
  readonly title: string;
  readonly description: string;
  readonly inShort: string;
  /** Default publisher text in this language (used when site.config publisher is the English default). */
  readonly publisherDefault: string;
  readonly sections: readonly { readonly id: string; readonly heading: string; readonly paragraphs?: readonly string[]; readonly bullets?: readonly string[] }[];
  /** Citation line, with {publisher} {year} bound by the renderer. */
  readonly cite: string;
  readonly citeHeading: string;
  readonly quoteLabel: string;
}
