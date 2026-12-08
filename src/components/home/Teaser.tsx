import { Reveal } from "@family/ui/motion/Reveal";
import { BILLIONAIRE_T_CO2 } from "@/lib/home-viz";
import { fillHome, type HomeBroadsheetCopy } from "@/lib/i18n/content/home-broadsheet";

export interface TeaserProps {
  readonly copy: HomeBroadsheetCopy;
  readonly total: number;
  readonly fmtInt: (n: number) => string;
}

/** Billionaire teaser: the reader's years against one billionaire's investment emissions (Oxfam, 2022). Links to howpoorami.org/how-long. */
export function Teaser({ copy, total, fmtInt }: TeaserProps) {
  const years = total > 0 ? Math.round(BILLIONAIRE_T_CO2 / total) : 0;
  return (
    <Reveal as="section" className="container-page pt-24" aria-labelledby="teaser-h">
      <div className="grid gap-x-12 gap-y-4 border-t-[3px] border-accent bg-accent-soft px-6 py-8 sm:px-10 md:grid-cols-2">
        <div>
          <p className="m-0 text-sm font-semibold text-accent-text">{copy.teaserEyebrow}</p>
          <h2 id="teaser-h" className="m-0 mt-3 max-w-[20ch] font-display text-3xl font-medium text-balance">{copy.teaserH2}</h2>
          <p className="m-0 mt-4 max-w-[40ch] text-fg-muted">{fillHome(copy.teaserBody, { n: fmtInt(years) })}</p>
          <a href="https://howpoorami.org/how-long" className="link-draw mt-4 inline-block text-sm font-semibold text-accent-text">{copy.teaserMore} →</a>
          <p className="m-0 mt-6 text-xs text-fg-subtle">{copy.teaserSource}</p>
        </div>
        <p className="m-0 flex flex-col justify-end text-accent-text md:items-end md:text-right">
          <span className="num font-display text-[length:var(--text-num)] font-light leading-[0.9] tracking-[-0.04em] [font-variation-settings:'opsz'_72]">{fmtInt(years)}</span>
          <span className="font-display text-xl italic">{copy.teaserUnit}</span>
        </p>
      </div>
    </Reveal>
  );
}
