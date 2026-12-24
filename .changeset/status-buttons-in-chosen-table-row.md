---
'@whatsaaaa/ui-vue': patch
---

The label of an outline or ghost `UButton` of the success, info, warning or error color in a chosen row of a `UTable` is in the row's text color, `--ws-table-row-text-rest`, as a primary one's already was. On the chosen row's fill, the selection color, in the dark theme an info label read at 3.75:1 and an error label at 2.70:1, and on the button's tint under the pointer a success label read at 3.90:1 and a warning label at 4.03:1, under the 4.5:1 WCAG asks of text. The row's text color reads at 5.96:1 on the fill and at 4.98:1 or more on those tints. An outline button keeps its edge in its color, and its tint under the pointer is still of the color. In the light theme these labels were already in the text color, so they look as before, and these buttons anywhere else are unchanged.
