# Work log

Append-only. Newest entries at the bottom.

---

## [2026-11-05] setup | docs/ wiki scaffolded

- Categories: concepts - architecture - subsystems - decisions - reference - operations - history
- Baseline commit: `0b8fabb`
- Created: `docs/{CLAUDE,index,log}.md`, `raw/`, 4 `.claude/commands/docs-*`,
  and `.claude/scripts/docs-lint.py`

## [2026-11-05] grow | started in grow mode

- Wrote [[glass-overlays]] from the code of the overlay redesign (PR #79):
  tokens, token bridge, shells, palette, icon-sizing and containing-block traps.
- Other areas intentionally undocumented until work touches them.

## [2026-11-05] grow | Glass migration of every overlay

- [[glass-overlays]] extended: opaque-surface trap, Toolbelt d3 theming, résumé PDF
  export and html2canvas `color-mix()` traps, dead résumé selectors.

## [2026-11-05] grow | résumé PDF pagination

- [[glass-overlays]]: Letter pagination of the résumé export and its two traps
  (measure on the clone; extend `PDF_BREAK_SELECTOR` for new block types).

## [2026-11-05] grow | dead résumé CSS removed

- [[glass-overlays]]: replaced the "dead selectors" note with the global-stylesheet and
  undefined-`var()` traps found while deleting 820 lines of dead résumé CSS.

## [2026-11-05] grow | résumé now serves the owner's PDF

- [[glass-overlays]]: replaced the html2canvas/pagination notes (code removed) with the
  static-PDF setup and its sync and phone-redaction traps.

## [2026-11-05] grow | code-review fixes

- [[glass-overlays]]: palette re-pick (`projectRequestKey`), diacritic-folding search and
  IME guard, AppView palette button via `PaletteContext`, and the contact-form clipping trap.

## [2026-11-06] config | Squabble Up served at squabble.demaceo.com

- `next.config.ts`: Host-scoped `beforeFiles` rewrite proxies `squabble.demaceo.com/*` to the
  `hasanv-web` Cloudflare Worker; `/squabble` on the main domain 307s there. public/ caching
  rules are kept off that host with `missing`. A subdomain rather than a path because the game
  assumes it is at the root of its origin; a Cloudflare custom domain was ruled out because
  demaceo.com's DNS is at name.com.

## [2026-11-10] config | sitemap.xml and robots.txt added

- `src/app/sitemap.ts` (lists `/` only) and `src/app/robots.ts` (allow all but `/api/`, points at
  the sitemap) are served by Next's metadata routes; both take the host from
  `src/lib/constants/site.ts` (`SITE_URL`).
- `SITE_URL` is `https://www.demaceo.com`: the apex 308s to `www`. `metadataBase` in
  `src/app/layout.tsx` previously pointed at `demaceovincent.com`, so every canonical/OG URL
  resolved against a host that is not this site; it now uses `SITE_URL`.
- The canonical link is set in `src/app/page.tsx`, not the root layout, so `/woozyx3` does not
  inherit a canonical pointing at the home page.
- See [[seo-indexing]]. Left out of the sitemap on purpose: `/woozyx3` (secret-code gate), `/versus` (other project,
  sends `noindex`), `squabble.demaceo.com` (different host). Not listed in robots.txt either,
  since a `Disallow` line is public.

## [2026-11-10] grow | apps get real URLs and a crawlable text layer

- New [[app-routes]]: `/mindset`, `/skillset`, `/projects`, `/scrapbook` now exist. `useModalState`
  reads the open app from the URL and pushes history entries; the desktop moved into a `(desktop)`
  route group so it stays mounted between apps. Overlays remain client-only (hydration-gated).
- Each route server-renders an inert, visually hidden text layer from the same data modules as the
  overlays (before: ~390 characters, no `<h1>`, no links). `profileHighlights` moved to
  `src/data/aboutMePills.ts` so both read it.
- [[seo-indexing]] rewritten: per-route metadata via `pageMetadata()`, JSON-LD, sitemap now driven by
  `APP_ROUTES`, canonical trap updated (set per page; the home page file moved into the `(desktop)` group).
- Title/description copy was rewritten from claims the site already makes; it is meant to be tuned in
  `src/lib/constants/site.ts` and `src/lib/constants/appRoutes.ts`.


## [2026-11-10] ui | Services slides: oversized illustration layout

- `SkillsetAppView`: each service's illustration is now shown oversized, tilted and cropped off
  the top-right (`.plateArt`, masked on its left edge so it fades before the copy), with a
  left-aligned copy column (large counter, uppercase title). It eases in per service and drifts
  slowly (CSS keyframes, off under `prefers-reduced-motion`). Phones (≤640px): illustration behind,
  copy in a frosted card near the bottom. The vertical panel rail got a frosted backing so it stays
  visible over the art. Chosen from mockups (layout C, phone M2).

## [2026-11-10] ui | An App Idea logo replaced

- Skillset byline now uses `public/logos/an-app-idea.svg` (the new bulb logo) instead of
  `public/logos/mhi-logo.png`, which nothing references any more (left in place, not deleted).
- See [[services-slides]] for the contrast trap: the logo is thin strokes designed for a dark
  surface, so it sits on a dark chip.

## [2026-11-10] ui | ⌘K search button moved out of the top bar

- The ⌘K button left the MenuBar (it sat beside the clock). `MobileSearchButton` became the single
  `SearchButton` for every device: a compact pill in the taskbar strip (bottom-right) on a mouse
  desktop, floating in the corner while an app is open; the round top-right button on phones/touch,
  unchanged. See [[glass-overlays]] for the trap (keep it in the strip, not above it).

## [2026-11-12] config | no em dashes in UI copy; employer-facing title and description

- New root `CLAUDE.md` with the house rule (no em dashes in anything visitors read), enforced by a
  `no-restricted-syntax` rule in `eslint.config.mjs` on string literals, template strings and JSX text.
  56 existing instances in `src/` were rewritten by context (data files, aria-labels, contact form
  copy, scrapbook blurbs, the woozyx3 messages, console warnings). The résumé PDF in `public/` has one
  that only its source document can fix.
- [[seo-indexing]]: home title is now "Demaceo Vincent Howard: Senior Full-Stack & Mobile Engineer",
  description rewritten for recruiters, JSON-LD carries both names. The welcome window gains the role
  line under the greeting; the taskbar tagline is unchanged.

## [2026-11-12] config | home description claims 10+ apps, no longer "solo"

- `SITE_DESCRIPTION` (`src/lib/constants/site.ts`): "5+ production apps solo" became "10+ production apps,
  including ..." to match the LinkedIn headline. "Solo" was dropped because LinkedIn does not claim the
  ten were solo; the About page keeps its own specific "five apps in twelve months, solo" claim.
- Role wording stays "Senior Full-Stack & Mobile Engineer" and is the wording to use on GitHub and
  LinkedIn too (see [[seo-indexing]]).

## [2026-11-12] ui | project detail modal redesigned as a Services-style plate

- [[project-detail-modal]] (new page): the modal is now a centered floating card (was a
  bottom-docked sheet that looked cut off) with a fixed height, so short projects no longer leave
  half the card empty. Artwork bleeds off the right edge like the Services slides; screenshots get a
  tilted browser frame; counter, dots and arrows moved to a bottom bar; ←/→ navigate.
- `ProjectMedia` exports `getProjectMediaKind`. [[glass-overlays]] trap repointed to the new page.

## [2026-11-12] ui | About redesigned as Services-style chapters

- [[about-chapters]] (new page): rail and duplicate counter replaced by one bottom tab bar; Profile
  gets a headshot card and a cycling "I build" line; Strengths become an all-visible card grid with a
  résumé card; Featured becomes two equal cards, with the SXSW panel photo.
- Old \`public/scrapbook/headshot.jpg\` deleted at the owner's request; the new headshot goes at
  \`public/images/headshot.jpg\` (uploaded by the owner).

## [2026-11-12] ui | Glass accent is copper instead of blue

- [[glass-overlays]]: \`--gl-accent\` (and hover, soft, focus, hero, on-accent) moved from blue to copper in
  both schemes, matching the MenuBar's Warm Noir accent; all overlays, Contact included, follow the token.
  \`ToolbeltGraph\` root hue moved to match. Scrapbook SXSW image path fixed (underscore filename).

## [2026-11-12] ui | Toolbelt rebuilt: real stack, neutral graph, list on smaller screens

- [[toolbelt]] (new page): tool list synced with shipped projects (React Native, Expo, TypeScript,
  Supabase, Three.js, Gemini, ElevenLabs added; stale entries removed), core stack in copper on
  neutrals, leaves on per-category rings, details panel beside the graph, grouped list at ≤1300px.

## [2026-11-21] ui | "Try on web" action for projects with a live web build

- [[project-detail-modal]]: new optional `Project.webLink`, rendered as a secondary action beside the
  primary link; icon-only on phones. Set for Pinpoint (`https://pinpoint.demaceo.com`, a separate
  Vercel project `pinpoint-web` serving the app's Expo static export). `SeoLayer` mirrors it.

## [2026-11-25] change | Desktop wheel replaced by a home-screen icon grid

- `DesktopIcons.tsx` (the curved app wheel) removed; `Desktop.tsx` now renders the rain plus
  `HomeScreen.tsx`: glass project icons with a 3D tilt (slugs in `src/data/homeScreenProjects.ts`)
  and a Featured row (`src/data/featuredLinks.ts`, also listed in the ⌘K palette).
- AppSwitcher dock and taskbar-hide now use the MenuBar-hide query, so tablets/touch get the dock.
- `CommandPalette` takes an `actions` prop; Scrapbook and the Featured links are palette actions.
- See [[app-routes]].

## [2026-11-26] grow | home screen page; placeholders for Squabble Up and Versus

- New [[home-screen]] page (grid, Featured links, shared media query, tilt and `preferIcon` traps).
- Squabble Up and Versus added to `src/data/projects.ts` with lettered placeholder icons.
- [[glass-overlays]]: palette `actions` prop, obsolete wheel trap rewritten, line refs refreshed.
- `verified_at` moved on [[app-routes]], [[project-detail-modal]], [[about-chapters]] after checking
  the commits since their last sha.

## [2026-12-01] change | Zoori and codepenz added; Squabble gets real art

- `src/data/projects.ts`: Zoori (real icon, GitHub link) and codepenz (placeholder "C") added;
  Squabble renamed from "Squabble Up" and given its icon; `versus` keeps a placeholder and gets the
  user's description. New `Project.iconFullBleed` flag. See [[home-screen]].

## [2026-12-24] grow | case study pages, starting with Pinpoint

- New [[case-studies]] page. `/projects/pinpoint` replaces the resume panel for Pinpoint only.
- [[app-routes]], [[project-detail-modal]] and [[seo-indexing]] updated for the nested route, the
  `caseStudySlug` field and per-page link-preview images.
- Pinpoint's card and breakdown no longer mention chat with officials, ElevenLabs voice, community
  zones, the swipe dashboard or the Sparkle and Readiness surveys. The app has none of them now.

## [2026-12-24] fix | project cards no longer link to 404s

- The App Store pages for Pinpoint, The Yap App and Payback Own, and the private `stlmnt` repo, all
  returned 404. Pinpoint now links to its web app; the other three have no `link`.
- `Project.link` is optional. See [[project-detail-modal]] for what each consumer does without it.

## [2026-12-24] fix | Zoori's card no longer links to a private repo

- `pawsibilities` is private, so visitors got a 404. Zoori has no `link` and, with no case study
  yet, no actions. See [[project-detail-modal]].

## [2026-12-24] fix | Arrow keys work as soon as a project card opens

- [[project-detail-modal]]: ←/→ handler moved from `.detail` to the dialog through a new optional
  `onKeyDown` on `ModalFrame`/`ModalShell`; ignored while the card is closing; `@use-gesture`'s
  keyboard drag turned off (Shift+→ went back a project).
- [[glass-overlays]]: `onKeyDown` documented, line refs refreshed.

## [2026-12-24] grow | Payback Own case study

- `/projects/payback` added from data alone; see [[case-studies]]. `links` may now be empty.
- Payback's card and breakdown no longer claim 100% on-device extraction, interruption-safe background
  processing, Skia, Victory Native, AES-256-GCM or fixed rate limits. The app sends imported text to
  Gemini, and the rest is gone or changed.

## [2026-12-24] fix | Payback résumé claims

- Payback's lines in `resumeProjectHighlights.ts`, its Markdown copy and the summary in
  `DemaceoResume.tsx` now match the app. Removed: data never leaving the phone, background work that
  survives suspension, SHA-256 anonymized tracking, batches of 50, fixed rate limits, Skia and Victory Native.
- The PDF still has the old Payback summary and needs the owner's re-export; see [[glass-overlays]].

## [2026-12-24] fix | Coverflow arrow keys and mouse swipes from the artwork

- [[projects-coverflow]] added: `@use-gesture`'s keyboard drag turned off in `ProjectCoverflow`, the
  same fix as [[project-detail-modal]] (Shift+arrow or a held arrow stepped back on release).
- Same page: `pointer-events: none` on the artwork box, so a mouse swipe can start on a card's image.

## [2026-12-24] fix | Arrow keys no longer break the photo globe

- [[dome-gallery]] added: `@use-gesture`'s keyboard drag turned off in both `DomeGallery` copies. One
  arrow press had set the rotation to `NaN`, which froze the globe until it was reopened.

## [2026-12-24] fix | Photo globe works from the keyboard

- [[dome-gallery]]: Enter and Space open a photo, focus follows it, and Escape closes only the photo.
  In the Scrapbook, Escape used to close the whole app.

## [2026-12-24] fix | Photo globe turns to the focused photo

- [[dome-gallery]]: tabbing to a photo turns the globe to face it. Before, tabbing started on the far
  side, out of sight.

## [2026-12-25] refactor | One photo globe component

- [[dome-gallery]]: the Scrapbook and `/woozyx3` copies are now one component in
  `src/components/ui/DomeGallery/`. Their visual differences are props.

## [2026-12-25] feature | One tab stop for the photo globe

- [[dome-gallery]]: the globe is one tab stop, and arrow keys, Home and End move between photos.
  Records a click bug found on `/woozyx3`, not yet fixed.

## [2026-12-25] fix | Photo clicks that did nothing on /woozyx3

- [[dome-gallery]]: a tile's wrapper no longer takes clicks meant for the photo.

## [2026-12-25] fix | Location data removed from scrapbook photos

- 15 photos in `public/scrapbook/` had GPS coordinates in their metadata. Removed without re-encoding.
- [[dome-gallery]]: how to strip location data before adding a photo.

## [2026-12-25] ingest | The Yap App case study

- [[case-studies]]: third study at `/projects/yap-united`, with screens from a local web preview.
- Corrected the project card and breakdown: no location-based zones or message limit exist in the app.

## [2026-12-25] fix | Yap case study screens show corrected Spanish

- [[case-studies]]: retook the two passed-phone screens and the share image after the Spanish fix in
  `yap-united` (pull request 196), and replaced the line that pointed out the mistakes.

## [2026-12-25] ingest | Feng Shui case study

- [[case-studies]]: fourth study at `/projects/feng-shui`, with screens from a local web preview.
- Corrected the project card and breakdown: 72 furniture items, not 69; no offline mode or Lottie
  animations in the app; and no link, because the old one went to a general GitHub profile.

## [2026-12-25] fix | Feng Shui study says the layouts screen is repaired

- [[case-studies]]: the screen was fixed in `fengshui` (pull request 36). The study now says it is
  repaired and works in a web preview, with a phone check and release still to do.

## [2026-12-29] config | Squabble Up's own host sets all of its caching

- `next.config.ts`: removed the year-long rule for `/_expo/static/*` on `squabble.demaceo.com`. The
  game's Worker sends that header for real files since demaceo/hasanv#1262. The rule here also
  put it on a missing file, which a browser could then keep in place of the game's code.
