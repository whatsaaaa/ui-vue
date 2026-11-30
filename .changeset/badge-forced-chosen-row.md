---
'@whatsaaaa/ui-vue': patch
---

In forced colors, a `UBadge` with a fill is in the page's colors, `CanvasText` on `Canvas`, wherever it lies. In a chosen row of a `UTable`, Firefox drew its word in the row's `HighlightText` on the badge's `Canvas` fill, the same color, so the badge was an empty box. The outlined badge, which has no fill, is unchanged.
