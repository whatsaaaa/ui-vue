---
'@whatsaaaa/ui-vue': patch
---

`UInputNumber` follows the number field spec of `@whatsaaaa/design-system` 1.2.0, which the package now takes as its peer, `^1.2.0`. At xs a step button's fill reaches `space.4` past its icon on each side, in place of the control's gap, so it stays 2 px inside the error's 2 px edge when the pointer raises it; the icon and the value keep their place, and sm to xl are unchanged. The field's edge keeps its hover color while the pointer is on a step button. A click on a step button at its limit passes to the field under it: it steps nothing and puts the focus in the field, or keeps it there, where it took the focus out of the field before. Reka UI still disables that button natively, not by `aria-disabled`, and a touch on a step button still puts the focus in the field, as `docs/specs.md` records.

In forced colors an icon drawn as an SVG, as on Vue, takes the system color of the text it is in, where one a component gave a color of its own, such as a select's chevron, kept it.
