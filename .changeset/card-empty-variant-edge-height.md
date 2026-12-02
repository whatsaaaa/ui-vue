---
'@whatsaaaa/ui-vue': patch
---

A `UCard` and a `UEmpty` keep one height whatever their variant. The outline and subtle variants draw their edge as a 1 px border, which takes room where Nuxt UI's ring did not, so the soft and solid variants, and the empty state's naked one, were 2 px shorter and their content sat 1 px off. They now have a border of the same width in no color. The soft card's is on its top and bottom only, so its lines between its parts reach the edge of its fill. In forced colors every card and the solid and soft empty states keep their edge in the text color, and the naked empty state still shows none: its border is in the page color, `Canvas`.
