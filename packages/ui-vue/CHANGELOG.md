# @whatsaaaa/ui-vue

## 0.3.0

### Minor Changes

- [#73](https://github.com/whatsaaaa/ui-vue/pull/73) [`bedd007`](https://github.com/whatsaaaa/ui-vue/commit/bedd007ecf9b1d1a3a7569658fa5b8a38486b225) Thanks [@whatsaaaa](https://github.com/whatsaaaa)! - The progress bar is restyled on the design system's tiers, at level 2, on the `range` group a slider shares, which needs `@whatsaaaa/design-system` 1.3.0. Its track is `range.track.bg.rest`, the border color, and the fill up to the value `range.fill.bg.rest`, the interactive color, in primary, and the solid fill of a status in the other colors, the text color in neutral. Both are as tall as `range.track.height` at each size, 4 to 12 px, and round at their ends, along the line and up the page. The system has five sizes where Nuxt UI has seven, so `2xs` draws exactly as `xs` and `2xl` as `xl`. The figure over the bar and the names of the steps are the system's labels in the mono face, the figure in the secondary text. In forced colors the track is the page, `Canvas`, with an edge in `CanvasText`, and the fill is `Highlight`, which stands apart from the page in every contrast theme: the slider's spec fills its track in `CanvasText`, where its thumb marks the value, but a progress bar has no thumb, and in some contrast themes `Highlight` is close to `CanvasText`. The fill moves to a new value at the base duration, and not at all for a reader who asks for less motion, for whom an indeterminate fill fades in place instead of sliding. Nuxt UI's toast draws its countdown with the progress bar, so the countdown takes the same look: the range's track and fill at the `sm` size, 6 px, and the edge in forced colors. In the light theme the design system gives every status the text color, so the `success`, `info`, `warning`, `error` and `neutral` fills draw alike there, a toast's countdown's too, where the dark theme tells them apart: give a status in text as well.

- [#71](https://github.com/whatsaaaa/ui-vue/pull/71) [`c6c43fe`](https://github.com/whatsaaaa/ui-vue/commit/c6c43feb98c9fe5388ab3b9eaee4450607c9aeb8) Thanks [@whatsaaaa](https://github.com/whatsaaaa)! - `USwitch`, `UCheckboxGroup`, `UToggleGroup` and `USlider` follow their specs in `@whatsaaaa/design-system` 1.3.0, which the package now takes as its peer, `^1.3.0`, and reach level 3.

  - A switch is a track as tall as a checkbox's box of its size and twice as long, edged in the field border on the page color, with its thumb 2 px inside the edge: at the start in the edge's color while it is off, and at the end in the color of a checkbox's tick, on the interactive fill, while it is on. In forced colors the fill is `Highlight` under a `HighlightText` thumb, and a switch that is off keeps a `CanvasText` thumb, so on and off no longer look alike there. Nuxt UI's ring, shadow and colors are gone, and so are its required mark and the error a `UFormField` gives it: the spec's switch has neither.
  - A checkbox group's legend is the field label in mono, as the radio group's is, with its required mark, over the checkbox's boxes, at the radio group's spacing. Pass `:roving-focus="false"` for the spec's keys, every box a stop of the Tab key.
  - A toggle group is the system's segmented control: mono labels after their icons, edged in the field border, and a pressed toggle raised with an edge of the interactive color twice as thick, in `Highlight` and `HighlightText` in forced colors. Its spec's look is `attached`; pass `:roving-focus="false"` for the spec's keys, every toggle a stop of the Tab key.
  - A slider's track is the border color and its fill the interactive color, on the system's range tier, and its thumb a circle on the page color with an edge of the interactive color twice the thin width. In forced colors the track is `CanvasText` and the fill `Highlight`, so the slider no longer vanishes there.

  What Nuxt UI and Reka UI still do otherwise, such as a checkbox group's boxes having no `aria-invalid` in an error, is recorded in `docs/specs.md`.

## 0.2.2

### Patch Changes

- [#70](https://github.com/whatsaaaa/ui-vue/pull/70) [`c040e44`](https://github.com/whatsaaaa/ui-vue/commit/c040e442fb0af06be8b9aa9b2f2a5bcefc23c05f) Thanks [@whatsaaaa](https://github.com/whatsaaaa)! - In forced colors, a `UBadge` with a fill in a chosen row of a `UTable` is in the page's colors, `CanvasText` on `Canvas`. Firefox drew its word in the row's `HighlightText` on the badge's `Canvas` fill, the same color, so the badge was an empty box. A badge anywhere else, and the outlined badge, which has no fill, are unchanged.

- [#69](https://github.com/whatsaaaa/ui-vue/pull/69) [`a8f6095`](https://github.com/whatsaaaa/ui-vue/commit/a8f6095e4ff71b66a8448e3c8723c5c7ef0e0530) Thanks [@whatsaaaa](https://github.com/whatsaaaa)! - `UInputNumber` follows the number field spec of `@whatsaaaa/design-system` 1.2.0, which the package now takes as its peer, `^1.2.0`. At xs a step button's fill reaches `space.4` past its icon on each side, in place of the control's gap, so when the pointer raises it, it starts 3 px inside the error's 2 px edge across, where it started 1 px inside, and stays 2 px inside it above and below; the icon and the value keep their place, and sm to xl are unchanged. The field's edge keeps its hover color while the pointer is on a step button. A click on a step button at its limit, or on the field just beside a step button's fill, passes to the field under it: it steps nothing and puts the focus in the field, or keeps it there, where it took the focus out of the field before. Reka UI still disables that button natively, not by `aria-disabled`, and a touch on a step button still puts the focus in the field, as `docs/specs.md` records.

  In forced colors an icon drawn as an SVG, as on Vue, takes the system color of the text it is in, where one a component gave a color of its own, such as a select's chevron, kept it.

- [#67](https://github.com/whatsaaaa/ui-vue/pull/67) [`badef5e`](https://github.com/whatsaaaa/ui-vue/commit/badef5ece4ab75721c5c82ad2c08aa153207a39c) Thanks [@whatsaaaa](https://github.com/whatsaaaa)! - In forced colors, the pinned cells of a chosen row in `UTable` are opaque and in the row's color. They painted the system's Highlight alone, which Chromium on macOS gives see-through: the columns that scroll under a pinned cell showed through it, and the cell, over the row's own Highlight, was a shade brighter than the row. The cell now paints its Highlight over the page color, Canvas, as the row does. Where Highlight is opaque, as in Windows' contrast themes, the row looks as it did.

## 0.2.1

### Patch Changes

- [#62](https://github.com/whatsaaaa/ui-vue/pull/62) [`5529c11`](https://github.com/whatsaaaa/ui-vue/commit/5529c118a225a7f9b7790ca5ee473634e87ebfe2) Thanks [@whatsaaaa](https://github.com/whatsaaaa)! - `UInputDate` and `UInputTime` fit each segment to its value, in place of a width of two figures, four for a year, in which Nuxt UI centers it. The room on each side of every slash and colon, of a range's dash and of the focus tint is now the same, whatever the value: 9:30 AM and 5/10/2027 are spaced evenly, where the 9 and the 5 stood half a figure off the literal after them. The figures keep one width, so a value moves the text after it only as a second figure is typed. An empty segment's placeholder fits its letters or dashes the same way. The select's icons inside its edge take their paddings from the definition the tag field, the date and time fields and the input menu take them from, so they cannot drift apart; they do not move.

- [#64](https://github.com/whatsaaaa/ui-vue/pull/64) [`4cf2860`](https://github.com/whatsaaaa/ui-vue/commit/4cf2860788182ac0b13a00d2b4efba5a99487c94) Thanks [@whatsaaaa](https://github.com/whatsaaaa)! - In forced colors, a segment of `UInputDate` and `UInputTime` draws no outline, where Nuxt UI's `outline-hidden` drew one in the text color around every segment and every slash and colon, with nothing focused. The segment with the focus stays in the selection colors, Highlight under HighlightText.

## 0.2.0

### Minor Changes

- [#61](https://github.com/whatsaaaa/ui-vue/pull/61) [`d2d5138`](https://github.com/whatsaaaa/ui-vue/commit/d2d51380dbb9be891ba671b40e3fb65b3348de07) Thanks [@whatsaaaa](https://github.com/whatsaaaa)! - The pin input, input tags, input menu, input date, input time, file upload and field group are restyled on the design system's tiers, at level 2. Each field has the control's heights, the field's edge as a border, which forced colors keep, the system's focus ring, its text styles in place of Tailwind's sizes, and no shadow. A pin input's cells are squares of the control height, 40 px at md. A tag field's and an input menu's tags are the system's neutral tag, the one the arrow keys are on ringed. The input menu's list is the select menu's. A date field's segment with the focus is on the interactive tint. A file upload's drop area has a solid edge, as the system has no dashed one. In a field group the edges of two controls lie over each other as one line at every size, a field under the pointer comes over its neighbours and one in a color over those too, the input, number field, select and select menu in a group too, and a field or a button with the focus comes over them all. A file upload drawn as a button is named in its `#leading` slot, as the README shows.

- [#58](https://github.com/whatsaaaa/ui-vue/pull/58) [`af2607e`](https://github.com/whatsaaaa/ui-vue/commit/af2607ef5284e9366b9b3a07c0560fd7dffe7eba) Thanks [@whatsaaaa](https://github.com/whatsaaaa)! - `UTextarea` and `UInputNumber` follow the design system's new `textarea` and `number-field` specs, and the package takes `@whatsaaaa/design-system` `^1.1.0` as its peer, the release that brings them. A text area is the input's field with rows of text and no height of its own: its value is the field's text style at each size, and one row is as tall as the input of its size. A number field is the input's field at the control height, its value in figures of one width, with its two step buttons inside the edge where the input draws its icons, their icons in the field's icon color and faint where a button is disabled. Both keep an edge in forced colors. Nuxt UI names the step buttons Decrement and Increment: pass each a name that says which field it steps, `:decrement="{ 'aria-label': 'Decrease Tickets' }"`, as the spec asks.

## 0.1.0

### Minor Changes

- [#46](https://github.com/whatsaaaa/ui-vue/pull/46) [`920d625`](https://github.com/whatsaaaa/ui-vue/commit/920d6250ef3174410addd92b91b648c697cc9751) Thanks [@whatsaaaa](https://github.com/whatsaaaa)! - The package follows the design system 0.15.0, and takes `@whatsaaaa/design-system` `^0.15.0` as its peer: an app updates both together.

  - The themes read the component tier's colors by their new names, which end in a state, such as `--ws-field-bg-rest` for `--ws-field-bg`. They draw the same colors.
  - The line between two groups of a select's or a select menu's list is a border, so it stays in forced colors, such as a Windows contrast theme, where the fill it was went away. It is still one pixel of the border color.
  - A tag in a chosen table row reads at 4.5:1 or more in dark, where it read at 3.9:1, with the design system's opaque tints: the table passes level 1.

- [#50](https://github.com/whatsaaaa/ui-vue/pull/50) [`e706617`](https://github.com/whatsaaaa/ui-vue/commit/e706617903baddaf6a9daa5e73fac91401ede66f) Thanks [@whatsaaaa](https://github.com/whatsaaaa)! - The package takes `@whatsaaaa/design-system` `^1.0.0` as its peer: an app on the design system 0.15 moves to 1.0.0 with it. The design system 1.0.0 renames or removes nothing, and every component meets its spec, with no change to how it looks. From 1.0.0 on, the design system's minors and patches stay within the peer range.

- [#41](https://github.com/whatsaaaa/ui-vue/pull/41) [`ceeea8a`](https://github.com/whatsaaaa/ui-vue/commit/ceeea8abb41c2ce4bed7f96455a4f1deaeb2bf42) Thanks [@whatsaaaa](https://github.com/whatsaaaa)! - The first release on npm: Nuxt UI themed with the Whatsaaaa design system.

  - `theme` and `ui` from `@whatsaaaa/ui-vue`: Nuxt UI's module options and the components' config, for button, badge, input, select, select menu, checkbox, radio group, card, modal, table and tabs.
  - `@whatsaaaa/ui-vue/index.css`: the app's whole stylesheet. It names the package's themes as a source of classes itself, so an app adds no `@source` for them.
  - `colorModeInitScript` and `vueColorModeInitScript` from `@whatsaaaa/ui-vue/color-mode`: the head scripts for Nuxt and for Vue.

  It ships compiled JavaScript with type declarations, and works with Nuxt UI `~4.13.0` and the design system `^0.15.0`: one minor of each.

### Patch Changes

- [#54](https://github.com/whatsaaaa/ui-vue/pull/54) [`ca1642c`](https://github.com/whatsaaaa/ui-vue/commit/ca1642c250ab0cd6406a0034c566537578351bb3) Thanks [@whatsaaaa](https://github.com/whatsaaaa)! - A page with the checkbox's card variant or the radio group's card and table variants no longer has its whole style worked out again on every change. The line about a checked card's option takes the text color from a custom property the card sets, `--choice-description`, where a rule from the card down to the line held a `:has()` that Chrome restyled the whole page for. On the gallery a style recalculation restyles about 100 elements again, where it restyled all 3,800. The line looks as it did: the text color on a checked card that is not disabled, the faint color on a disabled one.

- [#49](https://github.com/whatsaaaa/ui-vue/pull/49) [`025d621`](https://github.com/whatsaaaa/ui-vue/commit/025d621b1ba20534b251b8f148105b1fc88168dc) Thanks [@whatsaaaa](https://github.com/whatsaaaa)! - The package takes `@whatsaaaa/design-system` `^0.15.1` as its peer, the release whose parity helper also checks, in forced colors, a line on one side of a part only, such as the select's group separator and the lines of the tabs and the table. Every component meets its spec under that check, with no change to how it looks.

- [#44](https://github.com/whatsaaaa/ui-vue/pull/44) [`8b5b9f3`](https://github.com/whatsaaaa/ui-vue/commit/8b5b9f3138894d40fa56d6dcacf76bb2520cc89c) Thanks [@whatsaaaa](https://github.com/whatsaaaa)! - The stylesheet raises the floor for every Nuxt UI component, themed or not.

  - In forced colors, an icon drawn as a mask is painted in the text color, where forced colors left it in the page color, and an edge drawn with `ring` is an outline of the ring's width, where they dropped it with the box shadow.
  - `--ui-text-dimmed` is the secondary text color: the faint one was under 4.5:1 on the page, and Nuxt UI sets text in it, such as a timeline's dates and a command palette's suffix.

- [#43](https://github.com/whatsaaaa/ui-vue/pull/43) [`09df947`](https://github.com/whatsaaaa/ui-vue/commit/09df94701be0b9320a0b761bdeeb71ff0b2d2ec1) Thanks [@whatsaaaa](https://github.com/whatsaaaa)! - A pinned table cell keeps its row's focus ring, in both themes and in forced colors, and a chosen row's focus ring shows in forced colors.

- [#48](https://github.com/whatsaaaa/ui-vue/pull/48) [`0007a3f`](https://github.com/whatsaaaa/ui-vue/commit/0007a3fdb3c6a995ce8f7ff0d9a8b014a643d64d) Thanks [@whatsaaaa](https://github.com/whatsaaaa)! - In forced colors, the line under a chosen table row over a row that is not chosen is in the text color, as the line under every other row is, where it took the row's HighlightText, the page's color, and vanished. Between two chosen rows it stays HighlightText, on their Highlight.

- [#51](https://github.com/whatsaaaa/ui-vue/pull/51) [`10a5563`](https://github.com/whatsaaaa/ui-vue/commit/10a5563ad1465ff6674996fd26bb1884142455ff) Thanks [@whatsaaaa](https://github.com/whatsaaaa)! - Text on a tint is in the text color, which keeps it over 4.5:1 in both themes.

  - The line about a checked card's option, in the checkbox's card variant and the radio group's card and table variants, is in the text color, where the secondary text color was under 4.5:1 on the interactive tint in the dark theme. A disabled card keeps its faint line.
  - The text of Nuxt UI's prose callouts, the note, the tip, the warning and the caution, is in the text color, where a shade of the callout's color was under 4.5:1 on its tint. The icon, the edge and the tint keep the callout's color.
  - To do so, `text-{success,info,warning,error,primary}-300` and `-600` are the text color in every app that imports `@whatsaaaa/ui-vue/index.css`, not only in Nuxt UI's callouts, the one place Nuxt UI sets text in them: an app's own `text-error-600` is the text color too. The other utilities and shades of those colors keep the color's shade, as `bg-error-600`, `border-error-600` and `text-error-700` do.
