---
name: Tailwind dark: variant scoped to subtrees, not just html
description: How to make `dark:` utilities and hand-written `.dark X` CSS rules apply per-section instead of sitewide, when the project's dark variant selector allows any ancestor.
---

If a project defines the dark variant as `@custom-variant dark (&:is(.dark, .dark *))` (Tailwind v4 style) rather than relying on a hardcoded `html.dark` selector, the `.dark` class does not have to live on `<html>`. Placing `className="dark"` on any wrapper div scopes every `dark:` utility — and any hand-written CSS that also uses `.dark X` (not `html.dark X`) — to that subtree only.

**Why:** this let a fixed-per-section light/dark design (no global user toggle, one alternating mode per section) reuse all existing `dark:`-prefixed component styling untouched — sections just needed a `dark` class wrapper instead of per-component rewrites.

**How to apply:** when removing a global theme toggle in favor of fixed per-section/per-page modes, audit hand-written CSS for `html.dark X` selectors — they must become `.dark X` (drop the `html` requirement) or they will never fire once the class moves off `<html>`. Global chrome that can't be scoped per-section (scrollbar track/thumb colors) should just get one fixed default instead.
