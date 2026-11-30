---
'@whatsaaaa/ui-vue': patch
---

In forced colors, a `UBadge` with a fill in a chosen row of a `UTable` is in the page's colors, `CanvasText` on `Canvas`. Firefox drew its word in the row's `HighlightText` on the badge's `Canvas` fill, the same color, so the badge was an empty box. A badge anywhere else, and the outlined badge, which has no fill, are unchanged.
