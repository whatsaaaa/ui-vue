---
'@whatsaaaa/ui-vue': minor
---

The drawer is restyled on the design system's tiers, at level 2. The package now follows `@whatsaaaa/design-system` 1.6.0, the release whose overlay specs and tokens its overlays are restyled on, and takes it as its peer, `^1.6.0`, as a release of the package works with one tested minor of the design system.

The drawer is a window of the overlay, `overlay.window`, as the modal's and the slideover's are: the surface, `overlay.bg.rest`, with no ring and no shadow. Its edge is a border in the overlay's edge color, `overlay.border.rest`, which reads at 3:1, on the sides that face the page: the one across from the screen's edge it comes from, or all four when it is inset. Its corners there have the window's radius, `overlay.window.radius`, and its content has the window's padding. Its title is the modal's minor heading in mono and its description the body's small text in the secondary color. Its handle is a bar in the edge's color, `overlay.border.rest`, at full strength. The page behind it is dimmed in its own color, as the modal's is. For a reader who asks for less motion, it no longer slides in and out but fades where it stands. In forced colors its edge stays a border, and its handle has an edge in the text color.
