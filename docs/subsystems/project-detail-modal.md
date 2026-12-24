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
  - code: src/data/projects.ts
verified_at: 9acde3a
---

# Project detail modal

Opening a project in the Projects app shows one project as a floating Glass card
(`ModalFrame`, window presentation; a bottom sheet on phones, see [[glass-overlays]]). The layout
copies the [[services-slides]] plates: the artwork bleeds off the right edge behind a left copy
column (counter, uppercase title, status/year chips, description, "What's inside" check points,
"Built with" chips), and a bottom bar holds prev/dots/next and the actions. ←/→ and swipe move
between projects, from the moment the card opens and wherever focus is inside it (header included);
`ProjectsAppView` passes the list the project was opened from (`projects`), which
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

The action bar holds up to three actions: "Read case study" (opens [[case-studies]] when
`caseStudySlug` is set, otherwise the resume breakdown for `deepDiveKey`), "Try on
web" (when `webLink` is set; a live web build beside an App Store link, unused since 2026-12-24) and
the primary link, whose label and icon come from `linkType`. [[seo-indexing]]'s `SeoLayer` mirrors
both links.

`link` is optional. Omit it, and `linkType` with it, when there is nothing public to open: the modal
drops the button and status chip, "Read case study" takes the primary style, and with no actions at
all the row is not rendered (on phones, where the nav is hidden, the whole bar goes). `SeoLayer` and the Toolbelt's "Shipped in" chips show the name as plain
text.

> ⚠️ An App Store id or a private repo returns 404 to visitors even though it opens for the owner.
> Check a link signed out before adding it. The removed addresses are kept in comments in
> `projects.ts`, ready to restore.

> ⚠️ The ←/→ handler goes to `ModalFrame`'s `onKeyDown`, never onto `.detail`. The dialog element
> *around* `.detail` holds focus on open, and gets it back after every project change (`onBack` is a
> new function each render, so `ModalShell`'s effect re-runs), so keys never pass through `.detail`.

> ⚠️ Keep the `useIsPresent` check in the key handler. The card stays mounted, focused and topmost
> while it animates out, so without the check Escape followed quickly by an arrow reopens it.

> ⚠️ Keep `pointer: { keys: false }` on the swipe gesture. By default `@use-gesture` also emulates
> drags from arrow keys: Shift+→ inside the card counts as a 100px drag to the right and goes to the
> *previous* project, bypassing the handler's modifier check.

> ⚠️ On phones three labelled pills truncate each other, so `.webBtn` drops to a 50px globe button
> (its `aria-label` names the project). Keep any further action icon-only on phones, or move the
> bar to two rows.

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
