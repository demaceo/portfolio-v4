import { fengShui } from "./fengShui";
import { payback } from "./payback";
import { pinpoint } from "./pinpoint";
import type { CaseStudy, ScreenTheme } from "./types";
import { yapUnited } from "./yapUnited";

export type * from "./types";

/** Every published case study. A slug here gets a page at /projects/<slug> and a sitemap entry. */
export const caseStudies: readonly CaseStudy[] = [pinpoint, payback, yapUnited, fengShui];

export const getCaseStudy = (slug: string | null | undefined) =>
  caseStudies.find((study) => study.slug === slug);

export const screenSrc = (slug: string, screenId: string, theme: ScreenTheme) =>
  `/case-studies/${slug}/${screenId}-${theme}.webp`;
