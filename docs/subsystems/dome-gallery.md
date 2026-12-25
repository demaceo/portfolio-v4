---
title: Dome gallery (photo globe)
type: subsystem
created: 2026-12-24
updated: 2026-12-25
sources:
  - code: src/components/ui/DomeGallery/DomeGallery.tsx
  - code: src/components/features/scrapbook/ScrapbookAppView/ScrapbookAppView.tsx
  - code: src/app/woozyx3/page.tsx
  - code: src/lib/utils/overlayStack.ts
verified_at: ecb4f5b
---

# Dome gallery

A globe of photos that turns when dragged and enlarges a photo when it is clicked. It is used in two
places: the Scrapbook app (`/scrapbook`, see [[app-routes]]) and `/woozyx3`, after a code is accepted.

The rotation lives in a ref (`rotationRef`), not in React state, and is written straight to the
sphere's inline `transform`. A bad value therefore stays until the gallery is remounted.

Both places share one component. Their looks differ only through props, with the Scrapbook's look as
the default:

| Prop | Scrapbook (default) | `/woozyx3` |
|---|---|---|
| `grayscale` | `false` | `true` |
| `openedImageFit` | `"contain"`: whole photo on black | `"cover"`: cropped to fill, no background |
| `edgeFade` | `true`: top and bottom fade into `--gl-surface` | `false` |

> ⚠️ `/woozyx3` passes no `images`, so it shows the stock photos in `DEFAULT_IMAGES`.

Both pages import the file directly. It is left out of `src/components/ui/index.ts` so that pages
using that barrel don't risk loading the gallery.

> ⚠️ Keep `pointer: { keys: false }` on the drag gesture
> (`src/components/ui/DomeGallery/DomeGallery.tsx:508`). By default `@use-gesture` also emulates drags from
> arrow keys, and `onDrag` reads `clientX`/`clientY`
> (`src/components/ui/DomeGallery/DomeGallery.tsx:450`), which key events do not have.
> One arrow press on a focused photo then makes the rotation `NaN`: the globe jumps forward and
> ignores every later drag. To support arrow keys, rotate from the gesture's `movement` instead.

## Keyboard

Enter or Space opens the focused photo, focus moves into it, and Escape closes it and returns focus
to its tile. The gallery ignores input for about half a second while a closed photo fades back in.

> ⚠️ An open photo is built by hand in the DOM, not by React, so it registers itself on the shared
> overlay stack (`pushOverlay` in `openItemFromElement`,
> `src/components/ui/DomeGallery/DomeGallery.tsx:597`). Every path that closes a
> photo must call `popOverlay`. Without the stack, Escape closes the whole Scrapbook app instead of
> the photo; with a missed pop, Escape stops working in the app behind it.

> ⚠️ The focus ring is drawn inside the tile with `::after`. The site's usual outer outline gets
> clipped by the 3D transform.

Keyboard focus turns the globe sideways to face the focused tile (`onTileFocus` and `turnTo`). With
reduced motion it jumps. The turn shares `inertiaRAF` with the drag momentum, so starting a drag
cancels it.

> ⚠️ Closing a photo returns focus by script, and browsers can treat that as keyboard focus. Use
> `restoreFocus` for it, or the globe turns after a mouse click and Escape.

Known gap: all 175 tiles are separate tab stops.
