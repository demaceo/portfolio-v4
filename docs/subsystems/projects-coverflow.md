---
title: Projects coverflow ("More" tab)
type: subsystem
created: 2026-12-24
updated: 2026-12-24
sources:
  - code: src/components/features/portfolio/ProjectsAppView/ProjectCoverflow.tsx
  - code: src/components/features/portfolio/ProjectsAppView/ProjectCoverflow.module.css
  - code: src/components/features/portfolio/ProjectsAppView/ProjectsAppView.tsx
verified_at: 3563d66
---

# Projects coverflow

The Projects app's "More" tab shows archived projects as a looping row of cards above 480px wide;
narrower screens get `ProjectListView` instead. Clicking a side card centers it, clicking the
centered card opens [[project-detail-modal]].

Two separate input paths call `goTo`:

- **Keyboard**: `handleKeyDown` on the wrapper
  (`src/components/features/portfolio/ProjectsAppView/ProjectCoverflow.tsx:167`) handles ←/→, Home
  and End, and moves focus to the new active card. Modifiers are ignored, so Shift+→ equals →.
- **Pointer**: `useGesture` on the viewport handles mouse and touch swipes. A release counts as a
  swipe on a fast flick or after 40px of travel
  (`src/components/features/portfolio/ProjectsAppView/ProjectCoverflow.tsx:124`). It does not move
  focus.

> ⚠️ Keep `pointer: { keys: false }` on the swipe gesture. By default `@use-gesture` also emulates
> drags from arrow keys (10px per keydown, 100px with Shift). On release, Shift+→ or a → held for 5
> or more repeats then counts as a swipe right: the row steps back one card and focus stays on a
> card that is no longer active. It only shows on key *release*, so test with keyup, not keydown.

> ⚠️ A mouse drag that starts on a card's artwork does not swipe. The `<img>` is natively draggable,
> so the browser starts an image drag and fires `pointercancel`. Drags starting on the card's text
> work, and so do touch swipes. Known defect, not fixed: test mouse swipes from the text.
