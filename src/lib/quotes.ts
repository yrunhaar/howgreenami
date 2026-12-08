/** Verified pull quotes (PASS in the quote-proof run, 2026-12-08). Texts are verbatim and stay in their original language. */
import type { PullQuoteProps } from "@family/ui/PullQuote";

const SPM = "https://www.ipcc.ch/report/ar6/syr/downloads/report/IPCC_AR6_SYR_SPM.pdf";
const WHO = "IPCC, AR6 Synthesis Report, Summary for Policymakers";

export const QUOTES = {
  unequivocal: { text: "Human activities, principally through emissions of greenhouse gases, have unequivocally caused global warming", attribution: WHO, year: 2023, sourceUrl: SPM },
  decade: { text: "The choices and actions implemented in this decade will have impacts now and for thousands of years", attribution: WHO, year: 2023, sourceUrl: SPM },
  deep: { text: "Deep, rapid, and sustained reductions in greenhouse gas emissions would lead to a discernible slowdown in global warming within around two decades", attribution: WHO, year: 2023, sourceUrl: SPM },
  top10: { text: "The 10% of households with the highest per capita emissions contribute 34–45% of global consumption-based household GHG emissions, while the bottom 50% contribute 13–15%", attribution: WHO, year: 2023, sourceUrl: SPM },
  guterres: { text: "the era of global boiling has arrived", attribution: "António Guterres, UN Secretary-General (UN News)", year: 2023, sourceUrl: "https://news.un.org/en/story/2023/07/1139162" },
} as const satisfies Record<string, PullQuoteProps>;
