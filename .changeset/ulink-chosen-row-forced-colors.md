---
'@whatsaaaa/ui-vue': patch
---

In forced colors, a `ULink` in a chosen row of a `UTable` is in the row's `HighlightText`, as the row's text is, at rest and under the pointer. Forced colors leave a chosen row's cells to the theme, and a `ULink`, which is not a part of a component there, kept the theme's text color on the row's `Highlight`: in Chromium's emulated contrast themes it read at 1.58:1 on a light system and 1.75:1 on a dark one, under the 4.5:1 WCAG asks of text. A disabled `ULink` keeps `GrayText`, and the buttons in a chosen row keep the colors forced colors give them.
