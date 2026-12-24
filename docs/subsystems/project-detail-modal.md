---
title: Project detail modal
type: subsystem
created: 2026-11-12
updated: 2026-12-24
sources:
  - code: src/components/features/portfolio/ProjectDetailModal/ProjectDetailModal.tsx
  - code: src/components/features/portfolio/ProjectDetailModal/ProjectDetailModal.module.css
  - code: src/components/features/portfolio/shared/ProjectMedia.tsx
  - code: src/components/features/portfolio/ProjectsAppView/ProjectsAppView.tsx
  - code: src/components/features/portfolio/shared/WebBadge.tsx
  - code: src/components/features/portfolio/shared/WebBadge.module.css
  - code: src/lib/types/index.ts
  - code: src/components/features/portfolio/ProjectsAppView/ProjectSpinningCarousel.tsx
  - code: src/components/features/portfolio/ProjectsAppView/ProjectCoverflow.tsx
  - code: src/components/features/portfolio/ProjectsAppView/ProjectListView.tsx
  - code: src/data/projects.ts
verified_at: 0ea9a01
---

# Project detail modal

Opening a project in the Projects app shows one project as a floating Glass card
(`ModalFrame`, window presentation; a bottom sheet on phones, see [[glass-overlays]]). The layout
copies the [[services-slides]] plates: the artwork bleeds off the right edge behind a left copy
column (counter, uppercase title, status/year chips, description, "What's inside" check points,
"Built with" chips), and a bottom bar holds prev/dots/next and the actions. ←/→ and swipe move
between projects; `ProjectsAppView` passes the list the project was opened from (`projects`), which
drives the counter and dots.

The art depends on `getProjectMediaKind` (`ProjectMedia.tsx`), exposed on the plate as
`data-media`:

- `icon`: a transparent PNG, oversized with an accent glow and a slow drift, sized per project by
  `--icon-scale` (capped at 1.5).
- `image`: a screenshot, GIF or thumbnail, shown inside a tilted faux browser window whose URL bar
  shows the link's hostname.
- `glyph`: the FontAwesome fallback for older projects.

On phones the art becomes a banner above the copy and the whole plate scrolls under the pinned
action bar.

The action bar holds up to three actions: "Read case study" (when `deepDiveKey` is set), "Try on
web" (when `webLink` is set; a live web build, e.g. `pinpoint.demaceo.com`) and the primary link,
whose label and icon come from `linkType`. "Try on web" and the primary link are equals: the same
filled style, side by side. When `webLink` equals `link` (a project whose only link is its web
build, like codepenz), there is one button and it reads "Try on web". [[seo-indexing]]'s
`SeoLayer` mirrors `webLink`.

`webLink` also marks the project's card in all three Projects views with a "Web" badge
(`shared/WebBadge.tsx`): pinned top left on the carousel and coverflow cards, inline beside the
year in the phone list. `WebBadge`'s `webBuildUrl` is the one place that decides whether a project
has a web build. The card's `aria-label` gets ", playable on the web" (`WEB_BADGE_LABEL`).

> ⚠️ The badge is a label, never a link. The card is a `<button>` that opens this modal; a link
> inside it would nest one interactive element in another. The modal's "Try on web" is the link.

> ⚠️ On phones the two links split one row and "Read case study" wraps to a full-width row
> beneath. "View on App Store" does not fit half a phone's width, so each `linkType` also has a
> `ctaShort` ("App Store") that shows there, and only when "Try on web" is beside it. A new
> `linkType` needs one.

> ⚠️ `.art` shares a `layoutId` with the coverflow card and `.artInner` runs an entrance scale, so
> framer-motion writes inline `transform`s on both. Position `.art` with offsets only, and put any
> tilt on a child (`.browser`, `.illustration`). A CSS transform on either motion element is
> silently replaced by `transform: none`.

> ⚠️ `.detail` must stay `flex: none` with an explicit height on desktop. With `flex: 1` (a zero
> basis) inside ModalFrame's auto-height content column the height is ignored, the card shrinks to
> its copy, and its size jumps on every prev/next. Phones switch back to `flex: 1 1 auto`.

> ⚠️ The icon art box spans the plate's full height (`top: 0; bottom: 0`). The plate, not the frame,
> is the clip edge, so letting the box rise above it (as the Services art does) cuts tall icons
> such as Pinpoint with a hard line under the header.

> ⚠️ The copy centers with `margin-block: auto` inside the `.scroll` container, not with
> `justify-content: center`, which would clip the top of a long column instead of letting it scroll.
