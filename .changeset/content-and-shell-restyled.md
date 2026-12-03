---
'@whatsaaaa/ui-vue': minor
---

The pricing plan, the pricing table, the blog post, the changelog version, the auth form, the header, the container and the error page are restyled on the design system's tiers, at level 2. Their titles and words are in the system's text styles and faces, their edges are borders, which forced colors keep, with no ring and no shadow, and their icons are at the system's icon sizes.

- `UPricingPlan` is a panel of the system, as the card is: outline, the default, is the surface in a border of the border color, subtle the raised color in the same border, and soft the raised color, with a border in no color so that every variant is one height. Its name is a subsection heading in mono, its price the compact page title, its features the body's small text after a tick in the tip's color, and its badge the tag, `tag.*`, without Nuxt UI's ring. A highlighted plan is outlined inside its edge in the interactive color, two pixels wide, so its content stays on the pixel of the others'. Solid, Nuxt UI's inverted panel, stays outside the system, as the card's solid one does, its words in the page color on the text color.
- `UPricingTable` reads the table tier, `table.*`, where it draws what a table draws: a cell's padding and its small body text, a section's title in the head's overline and the lines between the rows. A plan at the head of its column is the pricing plan's, and a highlighted one's column is on the raised color in a border.
- `UBlogPost` is a panel as the pricing plan is; ghost and naked have no panel, and their image a border where Nuxt UI gives it a shadow. A post that is a link underlines its title under the pointer and keeps its fill, its image grows only for a reader who has not asked for less motion, and the focus ring is the system's.
- `UChangelogVersion` no longer draws its badge over its date: its words start past the date and the line of dots. Its title is a subsection heading in mono, its dot has a border and is in the text color in forced colors, and a version that is a link underlines its title under the pointer.
- `UAuthForm` has a subsection heading in mono for its title, and the system's spaces.
- `UHeader` is restyled lightly: a bar on the page color with a border under it, where Nuxt UI blurs the page through a bar that lets it show, and its title the brand of the frame's tab bar, a label in mono. The frame's tab bar stays the system's shell.
- `UContainer` is as wide as the frame at most, `--ws-size-frame`, where Nuxt UI takes its own `--ui-container`, with the phone's gutter at its sides below 64rem.
- `UError` has its status code in mono, what went wrong in the page title's style and the sentence under it in the lead.
