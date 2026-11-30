---
'@whatsaaaa/ui-vue': patch
---

In forced colors, the pinned cells of a chosen row in `UTable` are opaque and in the row's color. They painted the system's Highlight alone, which Chromium on macOS gives see-through: the columns that scroll under a pinned cell showed through it, and the cell, over the row's own Highlight, was a shade brighter than the row. The cell now paints its Highlight over the page color, Canvas, as the row does. Where Highlight is opaque, as in Windows' contrast themes, the row looks as it did.
