---
'@whatsaaaa/ui-vue': minor
---

`UBreadcrumb` and `UAccordion` follow their specs in `@whatsaaaa/design-system` 1.8.0, which the package takes as its peer, `^1.8.0`, and reach level 3.

- A breadcrumb is the system's path, `.ws-crumb`: its parts in the mono caption face in the secondary text color, a drawn slash between two in the faint text color, the text color under the pointer, and the current part in the text color over a line of the brand color. The line is a border, so forced colors keep it. A path that does not fit wraps between two parts and keeps each part whole. Nuxt UI sets `aria-current` on a part with no link only where the app passes `active: true`.
- An accordion is a row of mono labels as tall as a control, its icons and gap the control's, a line under each item that is a real border, a raised fill across the row under the pointer, and the open item's text under its title in the body face. The sizes `xs` to `xl` are read from `data-size` on its root, `md` without one, as Nuxt UI's accordion has no size. An item opens and closes, and its chevron turns, at the base duration only for a reader who has not asked for less motion.

What Nuxt UI and Reka UI still do otherwise, such as an accordion's header not being a heading, is recorded in `docs/specs.md`.
