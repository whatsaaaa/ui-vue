---
'@whatsaaaa/ui-vue': minor
---

The banner, the separator, the skeleton and the empty state are restyled on the design system's tiers, at level 2, which needs `@whatsaaaa/design-system` 1.5.0.

The banner draws on the `status` group of the component tier, which the alert and `.ws-callout` read too: each color is the tint of a status kind, `status.*.bg.rest`, its title and icon in that kind's text color, `status.*.text.rest`. Error is the danger kind. The status group has no primary kind, so `primary`, Nuxt UI's default, draws as the neutral kind, a message with no status, the same as `neutral`: the raised color under the text color. The title is a label in mono, semibold. Its buttons are Nuxt UI's neutral ones, and an outline button now reads on every color, where it read at 1.29:1 in the dark theme and 1.19:1 in the light one on Nuxt UI's fills. A banner that is a link no longer darkens under the pointer, but underlines its title, and its focus ring is the system's, inside its edge. In forced colors the banner has an edge in the text color, so it stays apart from the page.

The separator's rule is the border color, and its word the system's overline, in the secondary text, as a divider's word is. The system has three border widths where Nuxt UI has five sizes: `xs` is the thin one, `sm` the medium one, and `md`, `lg` and `xl` the thick one. In forced colors the rule stays, in the text color.

The skeleton is the raised color with the medium radius. Its pulse rests for a reader who asks for less motion, and in forced colors, where its fill is the page color, it has an edge in the text color.

The empty state's variants are panels of the system: `outline`, the default, is a card's, the surface in a border of the border color, `soft` and `subtle` are on the raised color, `subtle` in the same border, and `solid` is the text color with its words in the page color. Its title is a minor heading in mono, and its description the body's small text in the secondary color, at each size; its icon is in an avatar on the raised color, on the surface in a raised panel, at the system's icon sizes. While it loads, its icon turns only for a reader who has not asked for less motion. In forced colors every panel but the naked one has an edge.
