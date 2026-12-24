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
verified_at: a31173f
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
> (`src/components/features/scrapbook/DomeGallery/DomeGallery.tsx:451`,
> `src/components/woozyx3/DomeGallery/DomeGallery.tsx:451`). By default `@use-gesture` also emulates drags from
> arrow keys, and `onDrag` reads `clientX`/`clientY`
> (`src/components/features/scrapbook/DomeGallery/DomeGallery.tsx:393`), which key events do not have.
> One arrow press on a focused photo then makes the rotation `NaN`: the globe jumps forward and
> ignores every later drag. To support arrow keys, rotate from the gesture's `movement` instead.
