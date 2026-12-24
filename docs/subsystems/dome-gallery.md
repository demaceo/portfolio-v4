---
title: Dome gallery (photo globe)
type: subsystem
created: 2026-12-24
updated: 2026-12-24
sources:
  - code: src/components/features/scrapbook/DomeGallery/DomeGallery.tsx
  - code: src/components/woozyx3/DomeGallery/DomeGallery.tsx
  - code: src/components/features/scrapbook/ScrapbookAppView/ScrapbookAppView.tsx
  - code: src/app/woozyx3/page.tsx
  - code: src/lib/utils/overlayStack.ts
verified_at: a65c52a
---

# Dome gallery

A globe of photos that turns when dragged and enlarges a photo when it is clicked. It is used in two
places: the Scrapbook app (`/scrapbook`, see [[app-routes]]) and `/woozyx3`, after a code is accepted.

The rotation lives in a ref (`rotationRef`), not in React state, and is written straight to the
sphere's inline `transform`. A bad value therefore stays until the gallery is remounted.

> ⚠️ There are two copies of this component, one per place. They differ in how they reference CSS
> classes (CSS module or global stylesheet) and in the `grayscale` default. A fix in one almost
> always belongs in the other.

> ⚠️ Keep `pointer: { keys: false }` on the drag gesture
> (`src/components/features/scrapbook/DomeGallery/DomeGallery.tsx:460`,
> `src/components/woozyx3/DomeGallery/DomeGallery.tsx:460`). By default `@use-gesture` also emulates drags from
> arrow keys, and `onDrag` reads `clientX`/`clientY`
> (`src/components/features/scrapbook/DomeGallery/DomeGallery.tsx:402`), which key events do not have.
> One arrow press on a focused photo then makes the rotation `NaN`: the globe jumps forward and
> ignores every later drag. To support arrow keys, rotate from the gesture's `movement` instead.

## Keyboard

Enter or Space opens the focused photo, focus moves into it, and Escape closes it and returns focus
to its tile. The gallery ignores input for about half a second while a closed photo fades back in.

> ⚠️ An open photo is built by hand in the DOM, not by React, so it registers itself on the shared
> overlay stack (`pushOverlay` in `openItemFromElement`,
> `src/components/features/scrapbook/DomeGallery/DomeGallery.tsx:549`). Every path that closes a
> photo must call `popOverlay`. Without the stack, Escape closes the whole Scrapbook app instead of
> the photo; with a missed pop, Escape stops working in the app behind it.

> ⚠️ The focus ring is drawn inside the tile with `::after`. The site's usual outer outline gets
> clipped by the 3D transform.

Known gap: all 175 tiles are tab stops, and tabbing starts on the back of the globe. At 1440x900 the
first 60 tiles are out of sight, and the globe does not turn to the focused one.
