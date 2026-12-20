---
'@whatsaaaa/ui-vue': minor
---

`UToggle` is restyled on the design system's tiers, as a toggle of the toggle group is: a mono label after its icon, edged in the field border, and pressed, raised with an edge of the interactive color twice as thick, so that a pressed toggle differs from one at rest in both themes and in forced colors, where it takes the selection's colors. The toggle group draws its toggles from the same classes. The gallery has a section for it, and it reaches level 2.

Three more components pass the level 1 checks they failed:

- A chosen star of a `UInputRating` is drawn on the selection's fill in forced colors, so that it differs from an unchosen one.
- The list of a `UContentNavigation` and a `UContentToc` no longer reach out of their box by a negative margin, 10 px and 16 px: at the width of a phone they fit it. A link's text of the navigation is no longer pulled out to line up with the page, and the table of contents no longer spans the screen as a bar on a phone.
