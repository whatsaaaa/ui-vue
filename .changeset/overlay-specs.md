---
'@whatsaaaa/ui-vue': minor
---

`UPopover`, `UTooltip`, `USlideover` and `UToast` follow their specs in `@whatsaaaa/design-system` 1.6.0, which the package now takes as its peer, `^1.6.0`, and reach level 3. Each is a panel of the overlay: the surface in the overlay's edge on every side, a border that reads at 3:1 on the panel and on the page and that forced colors keep, with no shadow and no ring.

- A popover is a panel beside the control that opened it, with a card's corners and `--ws-space-16` of room around what it holds, which an app's content no longer adds itself. It is never wider than the screen less `--ws-space-16` on each side. It fades in, and slides a little away from its trigger unless the reader asks for less motion.
- A tooltip is a small tip with a tag's corners, its words in the small label face and the text color, at most 20rem wide, where they wrap and Nuxt UI cuts them off, and the keys of a shortcut after them as key caps, on every screen, with no dot between. It fades in at the fast duration, and nothing moves.
- A slideover is the modal's window along a side of the screen, with its header bar, body and footer, over the page dimmed in its own color. It stands `--ws-space-16` in from the screen's edges, `inset` or not, at most 32rem wide. It slides in from its side at the slow duration, or only fades for a reader who asks for less motion.
- A toast is an alert on a panel of the overlay: a bar of its status color at its start inside the edge, an icon and a title in the color of its status, the alert's corners and room, and the alert's close button. Its kinds are the alert's, but the outline: Nuxt UI's `error` color is the danger kind, and its default color, primary, draws as the neutral kind. Nuxt UI's bar of the time left is not drawn, as the spec draws none. In forced colors the status bar goes, and each kind keeps its icon and its title.

Pass each status toast its own icon and name its close button Dismiss, as for an alert, and name a button a tooltip names with the tooltip's words, as the README says. What Nuxt UI and Reka UI still do otherwise, such as a popover being named by its trigger and a toast coming in Nuxt UI's toaster's own motion, is recorded in `docs/specs.md`.
