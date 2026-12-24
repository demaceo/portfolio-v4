/**
 * The shape of a case study. Everything a visitor reads or sees on /projects/<slug> comes from
 * one of these objects, so adding a project is a data file plus a folder of screens:
 *
 *   public/case-studies/<slug>/<screen>-dark.webp and <screen>-light.webp (786 x 1704)
 *
 * Only state what the project can back up. Leave a fact out rather than writing a placeholder.
 */
export type ScreenTheme = "dark" | "light";

export interface Hotspot {
  /** Position of the marker, as a percentage of the screen's width and height. */
  x: number;
  y: number;
  title: string;
  note: string;
}

export interface CaseStudyScreen {
  /** File name without the theme suffix. */
  id: string;
  /** What the screen shows, for people who can't see it. */
  alt: string;
}

export interface WalkthroughStep {
  title: string;
  body: string;
  screen: CaseStudyScreen;
  hotspots?: Hotspot[];
}

export interface WalkthroughChapter {
  title: string;
  steps: WalkthroughStep[];
}

export interface Decision {
  title: string;
  body: string;
  /** The simpler route, and what it would have cost. */
  easier: string;
  /** Evidence: a crop of one screen, centred on `focusY` percent of its height. */
  crop: CaseStudyScreen & { focusY: number };
}

export interface CaseStudy {
  slug: string;
  project: string;
  title: string;
  /** Search and link-preview description. */
  description: string;
  summary: string[];
  facts: { label: string; value: string }[];
  /** Leave empty when there is nothing public to open. */
  links: { label: string; href: string; kind: "appstore" | "website" }[];
  hero: { front: CaseStudyScreen; back: CaseStudyScreen };
  /** Two hues from the product itself, used for rules and markers. */
  accent: { from: string; to: string };
  problem: { title: string; body: string[] };
  walkthrough: { title: string; intro: string; chapters: WalkthroughChapter[] };
  decisions: { title: string; items: Decision[] };
  iteration: {
    title: string;
    stat: { value: string; label: string };
    body: string[];
    changes: string[];
    before: { src: string; alt: string };
    after: { src: string; alt: string };
    caption: string;
  };
  engineering: { title: string; items: { title: string; body: string }[] };
  outcome: { title: string; body: string[]; next: string[] };
  /** How the screens were made. Shown on the page. */
  provenance: string;
}
