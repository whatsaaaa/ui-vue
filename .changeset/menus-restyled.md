---
'@whatsaaaa/ui-vue': minor
---

The context menu, the listbox, the command palette and the tree are restyled on the design system's tiers, at level 2.

Their rows are the `menu` group's, the rows the dropdown menu's draft spec draws, which a theme of the package shares from one place: an item's label in the text color and Inter, `menu.item.text.rest`, its icon in the secondary text color, `menu.item.icon.rest`, a fill raised under the item the pointer or the arrow keys are on, `menu.item.bg.hover`, at the item's corners, `menu.item.radius`, and faint when disabled, its icon and its key caps too, `menu.item.text.disabled`. A group's name is an overline, `menu.label.text.rest`, a line between two groups is a border of the border color, and the tick of a checked or chosen item is in the interactive color, `menu.indicator.icon.rest`. Each of the five sizes has the group's paddings, the control's gap and icon size, and the body's type, small at xs and sm. The fill moves at once, with the pointer and the keys.

- The context menu's list is a list of the overlay, `overlay.list`: the surface in the overlay's edge, a border, with no ring and no shadow. In forced colors it keeps that edge, where Reka's `outline: none` on the list took the edge it had. It grows in from the pointer at the fast duration, and only fades in for a reader who asks for less motion. An item in a color has its label and icon in the color's text color, and is highlighted on the color's tint.
- The listbox is a list of the overlay on the page, in that edge, with the system's focus ring around it while the focus is in it, the same in every color. Highlighted, its edge takes its color, and in an error the danger color, wider, as a field's. Disabled, its edge is faint. Its search is the bare field at the control height, over a line.
- The command palette's search is the bare field at the control height of its size, where it was taller, with the system's focus ring inside it, over a line. The words after a result, its suffix, are in the secondary text color, which reads at 4.5:1, where they were faint. The part of a result that matches the search is marked on the interactive tint.
- The tree's rows hang from a line of the border color. A chosen row lies on its color's tint under the color's text color, or in the colors of selected text when the tree is neutral, and the focus is the system's focus ring inside the row. Its chevron turns at the fast duration, and at once for a reader who asks for less motion.

In forced colors every edge and line stays a border, the highlighted item is outlined in the selection color, a disabled one is gray, the ticks and icons are painted, and a chosen row of a tree is in the selection's colors.
