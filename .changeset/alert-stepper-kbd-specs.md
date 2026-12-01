---
'@whatsaaaa/ui-vue': minor
---

`UAlert`, `UStepper` and `UKbd` follow their specs in `@whatsaaaa/design-system` 1.5.0, which the package now takes as its peer, `^1.5.0`, and reach level 3.

- An alert is the system's callout as a component: a tint of its status with a bar of its color at its inline start, its title in the mono label face, a sentence under it in the body face, and a close button as a modal's, a square ghost button. Its colors come from the new `status` group of the component tier. Soft is now the default variant, and Nuxt UI's default color, primary, draws as the neutral kind, on the raised color. Nuxt UI's ring is gone; the outline is an edge of the border color. A solid alert keeps working with its status's text color as the fill, so the solid warning alert reads in the light theme, where it read at 2.05:1. In forced colors the bar and the outline's edge are borders and the icon is in the text color.
- A stepper is a row of steps that wraps, each a number in a circle before its title in the mono label face, with no line between them. The current step is on the brand fill with a semibold title, not on the interactive color, and a done step shows a tick in place of its number. Every size and color draws the one stepper. In forced colors the current step's circle is `Highlight` under `HighlightText`, and a done step's tick is in the color of its text.
- A key cap is the system's `ws-kbd`: a mono character in the text color inside an edge of the strong border color, 18 px tall at 11 px type, keeping its case. Every size, variant and color of Nuxt UI's draws it, in tooltips, menus and the command palette too. Its edge is a border, which forced colors keep.

Pass each status alert its own icon and name its close button Dismiss, and name a stepper and say in words that a step is done, as the README says. What Nuxt UI and Reka UI still do otherwise, such as a stepper's steps not being an ordered list, is recorded in `docs/specs.md`.
