---
'@whatsaaaa/ui-vue': minor
---

`USwitch`, `UCheckboxGroup`, `UToggleGroup` and `USlider` follow their specs in `@whatsaaaa/design-system` 1.3.0, which the package now takes as its peer, `^1.3.0`, and reach level 3.

- A switch is a track as tall as a checkbox's box of its size and twice as long, edged in the field border on the page color, with its thumb 2 px inside the edge: at the start in the edge's color while it is off, and at the end in the color of a checkbox's tick, on the interactive fill, while it is on. In forced colors the fill is `Highlight` under a `HighlightText` thumb, and a switch that is off keeps a `CanvasText` thumb, so on and off no longer look alike there. Nuxt UI's ring, shadow and colors are gone, and so are its required mark and the error a `UFormField` gives it: the spec's switch has neither.
- A checkbox group's legend is the field label in mono, as the radio group's is, with its required mark, over the checkbox's boxes, at the radio group's spacing. Pass `:roving-focus="false"` for the spec's keys, every box a stop of the Tab key.
- A toggle group is the system's segmented control: mono labels after their icons, edged in the field border, and a pressed toggle raised with an edge of the interactive color twice as thick, in `Highlight` and `HighlightText` in forced colors. Its spec's look is `attached`; pass `:roving-focus="false"` for the spec's keys, every toggle a stop of the Tab key.
- A slider's track is the border color and its fill the interactive color, on the system's range tier, and its thumb a circle on the page color with an edge of the interactive color twice the thin width. In forced colors the track is `CanvasText` and the fill `Highlight`, so the slider no longer vanishes there.

What Nuxt UI and Reka UI still do otherwise, such as a checkbox group's boxes having no `aria-invalid` in an error, is recorded in `docs/specs.md`.
