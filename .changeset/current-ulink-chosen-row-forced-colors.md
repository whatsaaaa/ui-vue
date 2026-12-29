---
'@whatsaaaa/ui-vue': patch
---

In forced colors, the line under a `ULink` to the page it is on is in a chosen `UTable` row's `HighlightText`, as its words are, and stays twice as thick as another link's, which marks it there. The link's theme draws that line in `Highlight`, the chosen row's own color, so in such a row it did not show: in Chromium's emulated contrast themes it read at 1.57:1 on a light system and 1.46:1 on a dark one.
