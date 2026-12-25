---
title: Case studies (/projects/<slug>)
type: subsystem
created: 2026-12-24
updated: 2026-12-25
sources:
  - code: src/data/caseStudies/types.ts
  - code: src/data/caseStudies/index.ts
  - code: src/data/caseStudies/pinpoint.ts
  - code: src/data/caseStudies/payback.ts
  - code: src/data/caseStudies/yapUnited.ts
  - code: src/data/caseStudies/fengShui.ts
  - code: src/components/features/caseStudy/CaseStudyAppView.tsx
  - code: src/components/features/caseStudy/Walkthrough.tsx
  - code: src/components/features/caseStudy/PhoneScreen.tsx
  - code: src/components/features/caseStudy/BeforeAfter.tsx
  - code: src/components/features/caseStudy/CaseStudy.module.css
  - code: src/app/(desktop)/projects/[slug]/page.tsx
verified_at: 5751fd2
---

# Case studies

A case study is a full-screen page inside the Projects app at `/projects/<slug>`. "Read case
study" in [[project-detail-modal]] opens it when the project has a `caseStudySlug`; a project with
only a `deepDiveKey` still opens the resume breakdown. Published: Pinpoint, Payback Own,
The Yap App and Feng Shui.

**Everything on the page is data.** `CaseStudyAppView` renders one `CaseStudy` object and knows
nothing about any project. The order is fixed: opening, problem, walkthrough, three decisions (each
with the easier option that was turned down), what went wrong first, engineering, outcome.

**Walkthrough.** On wide screens one phone is sticky while the steps scroll past it, and an
`IntersectionObserver` with a thin band across the middle picks the step being read. At 860px and
below (`STACKED_QUERY`) each step shows its own phone instead. Only the current screen, its
neighbours and the chosen theme are requested.

## Adding one

1. Capture the screens at 393 x 852 points, dark and light, with sample data only. Look at every
   image. Export 786px-wide WebP to `public/case-studies/<slug>/<screen>-dark.webp` and
   `-light.webp`, plus `og.jpg` (1200 x 630).
2. Write `src/data/caseStudies/<slug>.ts` and add it to the array in `index.ts`. The page, its
   metadata, the sitemap entry and the text layer all follow from that.
3. Set `caseStudySlug` on the project in `src/data/projects.ts`.
4. Check it at 1440, 820 and 393 wide, and check that every marker sits on a blank part of its screen.

> ⚠️ Dark and light screens are captured separately, so their clock times can differ. When retaking
> one screen, give it the times shown on the other screens of the same theme: the opening shows two
> side by side. The Yap dark and light sets are one to two minutes apart on some messages.

> ⚠️ Never put a figure, quote or claim in a case study that the project cannot back up, and never a
> placeholder. Leave the line out. The comments in `pinpoint.ts` name the pull request behind each
> number. "18 of 25" is a before figure; there is no after figure, so the copy claims no improvement.

> ⚠️ Open every link before publishing it. Pinpoint's App Store page (id 6759683874) returned 404 on
> 2026-12-24, so its case study links only to the web app. Add the store link when the page loads.

> ⚠️ The Yap App's copy must not say chats stay on the phone. Signed-in users' messages are copied
> to the cloud (`services/conversation-sync.ts` in `yap-united`, read 2026-12-25).

> ⚠️ Feng Shui's suggested layouts screen is not shown: at `c37acb4` it crashes when it opens, and moved
> pieces are drawn outside the room (`components/rearrangement/animated-floor-plan.tsx` in `fengshui`,
> read 2026-12-25). Capture it, and drop the line about it in `outcome.next`, once that is fixed.

> ⚠️ `links` may be empty: the page then leaves out both link rows. Payback Own has none, because its
> store builds are being retired. Its role is design and engineering, not product, so its copy must not
> credit product decisions.

> ⚠️ The 860px breakpoint is written twice, in `STACKED_QUERY` (`Walkthrough.tsx`) and in the media
> query at the end of `CaseStudy.module.css`. Change both, or the phone vanishes in between.

> ⚠️ `.page` is a size container (`container-type: size`) and phones are sized in `cqh`, because the
> desktop "monitor" is shorter than the browser window. `vh` would make the sticky phone overflow.

> ⚠️ An open marker note joins `overlayStack`, so Escape closes the note first and the case study
> second. `stopPropagation` does not work here: `AppView` listens on `document`, as React does.

> ⚠️ The section jumps are buttons, not `#hash` links. A hash adds a history entry, and Back has to
> leave the case study.
