# Specs

How ui-vue meets each component spec of the [Whatsaaaa design system](https://github.com/whatsaaaa/design-system). A spec says what every implementation draws alike, and nothing about one implementation, so each keeps its own record next to its parity test. This is ui-vue's. For each spec it records:

- **Kinds and sizes**: the Nuxt UI component and the props that draw each kind and size of the spec.
- **Parts**: where ui-vue draws a part of the spec under another slot than the part's name, as `tests/browser/parts.ts` maps it for the parity test.
- **Deviations**: where ui-vue does not meet the spec yet, and where that shows in this repository.
- **Parity**: whether the gallery passes the parity test, `tests/browser/spec.spec.ts`, and against which versions.

Each spec has a section of its own, whose anchor is the spec's name: [button](#button), [input](#input), [textarea](#textarea), [number-field](#number-field), [select](#select), [select-menu](#select-menu), [checkbox](#checkbox), [checkbox-group](#checkbox-group), [radio-group](#radio-group), [switch](#switch), [toggle-group](#toggle-group), [slider](#slider), [modal](#modal), [slideover](#slideover), [popover](#popover), [tooltip](#tooltip), [dropdown-menu](#dropdown-menu), [badge](#badge), [alert](#alert), [toast](#toast), [kbd](#kbd), [card](#card), [table](#table), [tabs](#tabs), [stepper](#stepper), [breadcrumb](#breadcrumb) and [accordion](#accordion).

## Parity

The parity test holds the gallery's examples of each spec to the spec's values, part by part, in both themes and in forced colors, with the design system's helper, `@whatsaaaa/design-system/testing`. It checks what a part draws: its colors, measures and type. A spec's keys, its accessibility rules and the Lucide names of its icons are left to the implementation: ui-vue's other browser tests, such as `tests/browser/keyboard.spec.ts`, check some of them, and the deviations below were found by reading the theme and Nuxt UI against the rest and checking them in the built gallery.

Last checked on 2026-12-21, against `@whatsaaaa/design-system` 1.10.0 and `@nuxt/ui` 4.13.1. All 27 specs are stable in that release, and the gallery passes each of them:

| Spec                              | Nuxt UI component            | Parity | Deviations |
| --------------------------------- | ---------------------------- | ------ | ---------- |
| [button](#button)                 | `UButton`                    | Passes | 1          |
| [input](#input)                   | `UInput`, `UFormField`       | Passes | 1          |
| [textarea](#textarea)             | `UTextarea`, `UFormField`    | Passes | 1          |
| [number-field](#number-field)     | `UInputNumber`, `UFormField` | Passes | 4          |
| [select](#select)                 | `USelect`                    | Passes | None       |
| [select-menu](#select-menu)       | `USelectMenu`                | Passes | None       |
| [checkbox](#checkbox)             | `UCheckbox`                  | Passes | 1          |
| [checkbox-group](#checkbox-group) | `UCheckboxGroup`             | Passes | 4          |
| [radio-group](#radio-group)       | `URadioGroup`                | Passes | 1          |
| [switch](#switch)                 | `USwitch`                    | Passes | 2          |
| [toggle-group](#toggle-group)     | `UToggleGroup`               | Passes | 2          |
| [slider](#slider)                 | `USlider`                    | Passes | 2          |
| [modal](#modal)                   | `UModal`                     | Passes | 1          |
| [slideover](#slideover)           | `USlideover`                 | Passes | 2          |
| [popover](#popover)               | `UPopover`                   | Passes | 2          |
| [tooltip](#tooltip)               | `UTooltip`                   | Passes | 1          |
| [dropdown-menu](#dropdown-menu)   | `UDropdownMenu`              | Passes | 6          |
| [badge](#badge)                   | `UBadge`                     | Passes | None       |
| [alert](#alert)                   | `UAlert`                     | Passes | 3          |
| [toast](#toast)                   | `UToast`, `UToaster`         | Passes | 5          |
| [kbd](#kbd)                       | `UKbd`                       | Passes | 1          |
| [card](#card)                     | `UCard`                      | Passes | 1          |
| [table](#table)                   | `UTable`                     | Passes | 2          |
| [tabs](#tabs)                     | `UTabs`                      | Passes | None       |
| [stepper](#stepper)               | `UStepper`                   | Passes | 5          |
| [breadcrumb](#breadcrumb)         | `UBreadcrumb`                | Passes | 3          |
| [accordion](#accordion)           | `UAccordion`                 | Passes | 3          |

Every component token a spec's rows name is read by name in the theme, so a change of the design system's component tier reaches ui-vue.

CI runs the parity test with the other browser tests on every pull request that changes more than Markdown. To run it alone, build first:

```sh
pnpm build
pnpm exec playwright test tests/browser/spec.spec.ts --project=nuxt
```

## What every spec shares

- A size is the `size` prop, `md` by default. A field's control takes its own `size`, or else that of the `UFormField` around it, where the gallery passes it.
- A state the pointer or the keyboard draws, hover, active or focus, has no prop. `disabled` and `loading` are props of the component.
- A field, a checkbox or a radio group in error has its `error` on the `UFormField` around it, which draws the error and gives the control its invalid edge. `required` on the `UFormField`, or on a checkbox or a radio group itself, draws the required mark.
- The gallery marks each example with its id in `data-spec`, as the specs' gallery contract asks, and draws a list, a window, a popover, a tooltip or a menu open in place with `open` and `:portal="false"`, and its toasts open with `open` in a `UToaster` of their own with `:portal="false"`. An app needs none of it.
- The gallery shows a hover it cannot draw with a pointer, the hover of a row, with `data-demo="hover"`. The gallery's custom hover variant does not reach a pinned cell, whose fill comes from the row's real `:hover` in a selector of its own, so `playgrounds/nuxt/app/assets/css/main.css` gives a pinned cell of a row of such a table the hover fill under that attribute. A real pointer needs nothing of it.

## Button

`UButton`. Each kind is a color and a variant of Nuxt UI:

| Kind      | Props                                                 |
| --------- | ----------------------------------------------------- |
| primary   | `color="primary" variant="solid"`, Nuxt UI's defaults |
| secondary | `color="neutral" variant="outline"`                   |
| ghost     | `color="neutral" variant="ghost"`                     |
| quiet     | `color="primary" variant="link"`                      |
| danger    | `color="error" variant="outline"`                     |

Sizes: `size`, `xs` to `xl`. Icons: `icon` or `leading-icon`, and `trailing-icon`.

**Parts:** `root` is `base`, `leading-icon` is `leadingIcon` and `trailing-icon` is `trailingIcon`.

**Deviations:**

- A quiet button in a chosen row of a table is in the row's text color, `table.row.text.rest`, not in `button.quiet.text.rest`, the interactive color, which reads at 4.41:1 on the chosen row's fill, the selection color, in the light theme. Its underline still marks it as a link. A danger button there is in the row's text color too, not in `button.danger.text.rest`, the danger's text color, which reads at 2.70:1 on that fill in the dark theme; its edge stays `button.danger.border.rest`. Outside the spec, a neutral, an info and an error link take the row's text color there too, where in the dark theme the secondary text color reads at 2.44:1, the note's text color at 3.75:1 and the danger's at 2.70:1, and so does the label of an outline or ghost button of the primary color or a status. The primary's reads under 3.9:1 in both themes on its tint under the pointer, and in the dark theme the info's and the error's read at 3.75:1 and 2.70:1, and the success's and the warning's at 3.90:1 and 4.03:1 under the pointer. A success and a warning link keep their colors, which read at 4.5:1 or more there. Shows in the table's theme, `packages/ui-vue/src/theme/table.ts`, which gives a chosen row's links and buttons `--link-text`, and in the gallery's table, in its examples of a chosen row with links, with buttons, and with status outline and ghost buttons.

**Parity:** passes.

## Input

`UInput` inside a `UFormField`, which draws the label, the required mark, the help and the error.

| Kind    | Props                                  |
| ------- | -------------------------------------- |
| outline | `variant="outline"`, Nuxt UI's default |

Sizes: `size` on the `UFormField`, or on the `UInput`. Icons: `icon` or `leading-icon`, and `trailing-icon`. The label, `help`, `error` and `required` are props of the `UFormField`.

**Parts:** `root` is `base`, `placeholder` is `base::placeholder`, `leading-icon` is `leadingIcon`, `trailing-icon` is `trailingIcon`, `required` is `label::after` and `error-icon` is `error::before`. `label`, `help` and `error` are the form field's slots of those names.

**Deviations:**

- The error icon is the design system's own danger glyph, `--ws-icon-danger`, drawn as a mask before the error, where the spec names Lucide's `octagon-alert`. Both are an octagon with an exclamation mark, at the icon size and in the error icon's color, which the parity test checks; the glyph is not Lucide's. Shows in the form field's theme, `packages/ui-vue/src/theme/form-field.ts`, and in the part map, `'error-icon': 'error::before'`.

**Parity:** passes.

## Textarea

`UTextarea` inside a `UFormField`, as the [input](#input) is: the input's edge, value and form field, with rows of text in place of its one line.

| Kind    | Props                                  |
| ------- | -------------------------------------- |
| outline | `variant="outline"`, Nuxt UI's default |

Sizes: `size` on the `UFormField`, or on the `UTextarea`. Its height is its rows, `rows`, three by Nuxt UI's default; `autoresize` grows it with its text, as the spec lets an implementation. The spec draws no icons and no loading state, so the gallery passes neither: Nuxt UI's `icon` and `loading` still work, outside the spec, with an icon where the input's is.

**Parts:** `root` is `base`, `placeholder` is `base::placeholder`, `required` is `label::after` and `error-icon` is `error::before`, as the input's. `label`, `help` and `error` are the form field's slots of those names.

**Deviations:**

- The error icon is the design system's danger glyph, not Lucide's `octagon-alert`, as the [input](#input)'s.

**Parity:** passes.

## Number field

`UInputNumber` inside a `UFormField`, as the [input](#input) is, with Nuxt UI's two step buttons on either side of the value: its default `orientation="horizontal"`.

| Kind    | Props                                  |
| ------- | -------------------------------------- |
| outline | `variant="outline"`, Nuxt UI's default |

Sizes: `size` on the `UFormField`, or on the `UInputNumber`. The range is `min`, `max` and `step`. The step buttons are Nuxt UI's link buttons with Lucide's `minus` and `plus`, as the spec names them, which Reka UI keeps out of the Tab order and disables at a limit; the theme draws them through the `decrement` and `increment` slots around them, so they keep their look when an app passes its own props to `decrement` or `increment`. The field is Reka UI's text input with the role `spinbutton`, one of the two the spec allows. Two step buttons stacked at the end, `orientation="vertical"`, keep Nuxt UI's look, outside the spec.

**Parts:** `root` is `base`, the input, `placeholder` is `base::placeholder`, `required` is `label::after` and `error-icon` is `error::before`, as the input's. A step button is the button inside its slot and its icon that button's icon: `decrement` is `decrement base`, `decrement-icon` is `decrement leadingIcon`, `increment` is `increment base` and `increment-icon` is `increment leadingIcon`. `label`, `help` and `error` are the form field's slots of those names.

**Deviations:**

- The step buttons' names do not say which field they step unless the app names them. Nuxt UI names them Decrement and Increment, where the spec's names say what each does to which field, such as Decrease Tickets and Increase Tickets. An app passes the names, `:decrement="{ 'aria-label': 'Decrease Tickets' }"` and `:increment="{ 'aria-label': 'Increase Tickets' }"`, as the gallery does; Nuxt UI's type of those props leaves out a button's attributes, so TypeScript takes them only with a cast. Shows in the README, under the things Nuxt UI leaves to the app.
- A step button at its limit is disabled natively, `disabled`, not by `aria-disabled="true"`. Reka UI, which Nuxt UI's number field is built on, sets `disabled` on it, where the spec's is `aria-disabled`, so that a press keeps the focus in the field. The theme lets a press on a disabled step button through to the input under it, so a click there does nothing and puts the focus in the field, or keeps it there, as the spec asks; the button is still announced as disabled, and in forced colors it is gray, as the system draws a native disabled button. Shows in the number field's theme, `packages/ui-vue/src/theme/input-number.ts`.
- A touch on a step button puts the focus in the field, where the spec's leaves it where it is, so that the system's keyboard does not open. On a step, Reka UI's number field focuses its input, by its `focusOnChange`, whatever the pointer; a click needs it, to put the focus in the field. At a limit, where there is no step, the theme lets the touch through the disabled button to the input under it, as it does a click, and the input takes the focus. Shows in the number field's theme, `packages/ui-vue/src/theme/input-number.ts`.
- The error icon is the design system's danger glyph, not Lucide's `octagon-alert`, as the [input](#input)'s.

**Parity:** passes.

## Select

`USelect` inside a `UFormField`, which draws the label, the help and the error, as the input spec has them.

| Kind    | Props                                  |
| ------- | -------------------------------------- |
| outline | `variant="outline"`, Nuxt UI's default |

Sizes: `size` on the `UFormField`, or on the `USelect`. A leading icon is `icon`; the chevron, the tick and the loading icon are Nuxt UI's, Lucide's `chevron-down`, `check` and `loader-circle`, as the spec names them. A group is an item of `type: 'label'` before its options, and the line between two groups an item of `type: 'separator'`.

**Parts:** the trigger's slots, not those of the same name in its open list: `root` is `base`, `placeholder` is `base placeholder`, `leading-icon` is `base leadingIcon` and `trailing-icon` is `base trailingIcon`. In the list, `group-label` is `content label`, `item-highlight` is `item::before` and `item-indicator` is `itemTrailingIcon`. `content`, `group`, `item` and `separator` are the slots of those names.

**Deviations:** none.

**Parity:** passes.

## Select menu

`USelectMenu` inside a `UFormField`, drawn as the [select](#select) is, with a search at the top of its list.

| Kind    | Props                                  |
| ------- | -------------------------------------- |
| outline | `variant="outline"`, Nuxt UI's default |

Sizes, icons and groups as the select's. The search draws Lucide's `search` icon: ui-vue gives the select menu `searchInput: { icon: 'i-lucide-search' }` by default. An app that passes its own `searchInput`, for example for its placeholder, passes `icon: 'i-lucide-search'` with it, as the README says: Nuxt UI takes a passed `searchInput` in place of the default.

**Parts:** those of the select, and `search` is `input` and `search-icon` is `input leadingIcon`.

**Deviations:** none.

**Parity:** passes.

## Checkbox

`UCheckbox`, inside a `UFormField` for its error.

| Kind | Props                               |
| ---- | ----------------------------------- |
| list | `variant="list"`, Nuxt UI's default |

Sizes: `size`. Checked is `:model-value="true"`, indeterminate `model-value="indeterminate"`. The label is `label`, the description `description`, and `required` draws the required mark.

**Parts:** `control` is `base`, `required` is `label::after` and `error-icon` is `error::before`, the error of the `UFormField` around it. `root`, `indicator`, `icon`, `label`, `description` and `error` are the slots of those names.

**Deviations:**

- The error icon is the design system's danger glyph, not Lucide's `octagon-alert`, as the [input](#input)'s: the error is the form field's.

**Parity:** passes.

## Checkbox group

`UCheckboxGroup`, inside a `UFormField` for its error. Each option is a `UCheckbox`, which the [checkbox](#checkbox)'s theme draws, so an option of a group and a checkbox on its own draw alike.

| Kind | Props                                                                                                                                                                        |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| list | `variant="list"`, Nuxt UI's default, its options one under the other or in a row with `orientation="horizontal"`, with `:roving-focus="false"` for the spec's keys, as below |

Sizes: `size`. The legend is `legend`, the options `items`, each with its `label` and `description`, and `required` draws the required mark after the legend. The table, `variant="table"`, keeps working outside the spec, drawn as the radio group's.

**Parts:** `required` is `legend::after`, `control` is `base` and `error-icon` is `error::before`, as the radio group's. `root`, `legend`, `item`, `indicator`, `icon`, `label`, `description` and `error` are the slots of those names.

**Deviations:**

- The boxes are one stop of the Tab key, and the arrow keys move between them, unless the app passes `:roving-focus="false"`, as the gallery does: Reka UI's checkbox group, which Nuxt UI's is built on, keeps a roving focus among its boxes by default, where the spec's boxes are each a stop and take no arrow keys. Nuxt UI's checkbox group does not name the prop, and passes it on as an attribute to Reka UI's `CheckboxGroupRoot`, its root, which takes it. Shows in the README, under the things Nuxt UI leaves to the app.
- A box of a group in error has no `aria-invalid`, where the spec's has it true. Nuxt UI sets `aria-invalid` and the error's `aria-describedby` on the group's fieldset, as the spec asks, but not on its boxes. Not recorded elsewhere in this repository yet.
- An option's description is not its box's description: Nuxt UI draws it under the label with no id, and gives the box no `aria-describedby`, where the spec's box is described by it. Not recorded elsewhere in this repository yet.
- The error icon is the design system's danger glyph, not Lucide's `octagon-alert`, as the [input](#input)'s.

**Parity:** passes.

## Radio group

`URadioGroup`, inside a `UFormField` for its error.

| Kind | Props                                                                                                            |
| ---- | ---------------------------------------------------------------------------------------------------------------- |
| list | `variant="list"`, Nuxt UI's default, its options one under the other or in a row with `orientation="horizontal"` |

Sizes: `size`. The legend is `legend`, the options `items`, and `required` draws the required mark after the legend.

**Parts:** `required` is `legend::after`, `control` is `base`, `dot` is `indicator::after` and `error-icon` is `error::before`. `root`, `legend`, `item`, `indicator`, `label`, `description` and `error` are the slots of those names.

**Deviations:**

- The error icon is the design system's danger glyph, not Lucide's `octagon-alert`, as the [input](#input)'s.

**Parity:** passes.

## Switch

`USwitch`.

| Kind | Props            |
| ---- | ---------------- |
| list | Nuxt UI's switch |

Sizes: `size`. On is `:model-value="true"` or `v-model`, the label is `label` and the description `description`. The switch has no error and no required mark: the theme draws neither, and the gallery passes neither. A switch passed `required`, or in a `UFormField` with an error, which passes it the color `error` and `highlight`, keeps the spec's edge, fill and thumb and draws no mark; the field's error shows under it. A switch in another color, an icon on its thumb, `checked-icon` and `unchecked-icon`, and `loading` keep working outside the spec.

**Parts:** `track` is `base`, the switch itself, and `indicator`, the fill of a switch that is on, is `base::before`: the theme draws the fill over the track, and only while the switch is on. `root`, `thumb`, `label` and `description` are the slots of those names.

**Deviations:**

- The fill comes and goes at once as the thumb slides, where the spec's fill changes its color as the thumb goes. The fill is the track's `::before`, which is there only while the switch is on, as the parity test tells a part that a state draws from one that is not there; such a part cannot fade in or out. Shows in the switch's theme, `packages/ui-vue/src/theme/switch.ts`.
- The description is not the switch's description: Nuxt UI draws it under the label with no id, and gives the switch no `aria-describedby`, where the spec's switch is described by it. Not recorded elsewhere in this repository yet.

**Parity:** passes.

## Toggle group

`UToggleGroup`, whose toggles are Nuxt UI's buttons. The spec's look is a row of toggles that share their edges, which Nuxt UI draws with `attached`:

| Kind      | Props                                                                  |
| --------- | ---------------------------------------------------------------------- |
| segmented | `attached`, with `:roving-focus="false"` for the spec's keys, as below |

Sizes: `size`. The toggles are `items`, each with its `label` and `icon`, `aria-label` for a toggle that has only an icon and `disabled: true` for a disabled one; the pressed toggle is `default-value` or `v-model`, and `type="multiple"` lets several be pressed. The group is named by `aria-label` or `aria-labelledby`. Toggles apart, without `attached`, and toggles in a column, `orientation="vertical"`, keep working outside the spec. The toggle group passes its own theme no size, so the button's sizes also give a toggle its padding and type, in variables the toggle group's theme reads: `packages/ui-vue/src/theme/button.ts`.

**Parts:** `leading-icon` is `leadingIcon`, the button's icon. `root` and `item` are the slots of those names.

**Deviations:**

- The toggles are one stop of the Tab key, and the arrow keys move between them, unless the app passes `:roving-focus="false"`, as the gallery does: Reka UI's toggle group, which Nuxt UI's is built on, keeps a roving focus among its toggles by default, where the spec's toggles are each a stop and take no arrow keys. Shows in the README, under the things Nuxt UI leaves to the app.
- In a group of one choice, pressing the pressed toggle releases it, and no toggle is pressed, where the spec's pressing it does nothing. Reka UI's toggle group takes the value away; an app that needs one toggle pressed keeps the value in its `v-model` when the group gives it none. Not recorded elsewhere in this repository yet.

**Parity:** passes.

## Slider

`USlider`.

| Kind       | Props                                                    |
| ---------- | -------------------------------------------------------- |
| horizontal | `orientation="horizontal"`, Nuxt UI's default, one value |

Sizes: `size`. The value is `default-value` or `v-model`, the range `min`, `max` and `step`, and `disabled` disables it. Two thumbs, a column, `orientation="vertical"`, and a tooltip of the value, `tooltip`, keep working outside the spec.

**Parts:** `fill` is `range`, the part of the track Reka UI fills up to the value. `root`, `track` and `thumb` are the slots of those names.

**Deviations:**

- A `UFormField`'s label does not name the slider: Nuxt UI gives the slider's root the field's id, not its thumb, which has the role `slider`, so the label element's `for` names nothing, where the spec's slider is named by its label. An app names it with `aria-label` or `aria-labelledby` on the `USlider`, which Nuxt UI passes to the thumb, as the gallery does with `aria-label`. Shows in the README, under the things Nuxt UI leaves to the app.
- A disabled slider's thumb has no `aria-disabled`, where the spec's has the native disabled attribute or `aria-disabled` with the role. Reka UI, which Nuxt UI's slider is built on, takes the thumb out of the Tab order and marks it `data-disabled`, which assistive technology does not read. Not recorded elsewhere in this repository yet.

**Parity:** passes.

## Modal

`UModal`.

| Kind   | Props                                                    |
| ------ | -------------------------------------------------------- |
| window | Nuxt UI's defaults: not `fullscreen`, with its `overlay` |

One size. The title is `title`, the description `description`, and the body and the footer are the `#body` and `#footer` slots. The close button is Nuxt UI's, named Close, with Lucide's `x`.

**Parts:** every part is the slot of its name.

**Deviations:**

- The window has no `aria-modal`. Reka UI, which Nuxt UI's modal is built on, gives it the role `dialog`, its title and its description, keeps the focus in it, and hides the rest of the page from assistive technology with `aria-hidden`, but sets no `aria-modal`, where the spec's dialog has `aria-modal` true. Not recorded elsewhere in this repository yet.

**Parity:** passes.

## Slideover

`USlideover`, the modal's window along a side of the screen: its theme takes the modal's window, its parts, its edge and its dimmed page, from the modal's.

| Kind   | Props                                                                    |
| ------ | ------------------------------------------------------------------------ |
| window | Nuxt UI's defaults, `side="right"`, with its `overlay`; or `side="left"` |

One size. The title is `title`, the description `description`, and the body and the footer are the `#body` and `#footer` slots. The close button is Nuxt UI's, named Close, with Lucide's `x`. The window stands `--ws-space-16` in from the screen's edges whether Nuxt UI's `inset` is set or not, so its edge is whole and its four corners round. `side="top"` and `side="bottom"`, a sheet the spec leaves to a drawer, keep working outside the spec, as the same window across the screen.

**Parts:** every part is the slot of its name.

**Deviations:**

- The window has no `aria-modal`, as the modal's has none: Reka UI sets no `aria-modal` on a dialog. Not recorded elsewhere in this repository yet.
- When it opens, the focus goes to the close button, the first control in it, where the spec's goes to the first field of a task: Reka UI moves the focus to the first control in the window, and Nuxt UI draws the close button in the header, before the body. Not recorded elsewhere in this repository yet.

**Parity:** passes.

## Popover

`UPopover`, opened by its trigger, the control in its default slot, with what it holds in the `#content` slot.

| Kind  | Props                                                   |
| ----- | ------------------------------------------------------- |
| panel | Nuxt UI's defaults: `mode="click"`, without its `arrow` |

One size: as wide as what it holds, and never wider than the screen less `--ws-space-16` on each side. The theme draws the room around what it holds, which an app's content does not add again. Nuxt UI's `arrow` and `mode="hover"`, a popover the pointer resting on its trigger opens, keep working outside the spec, which draws no arrow and opens a popover only from its trigger.

**Parts:** `content` is the slot of its name.

**Deviations:**

- A popover is named by its trigger, where the spec's popover that holds controls is named by its heading or by `aria-label`: Reka UI gives the panel `aria-labelledby` with its trigger's id, over the one an app passes, so name the trigger for what the popover holds. Not recorded elsewhere in this repository yet.
- When it opens, the focus moves into it, to its first control, or to the panel itself where it holds none, where the spec's stays on its trigger unless the reader opened it to use its controls: Reka UI focuses what it holds as it opens. Not recorded elsewhere in this repository yet.

**Parity:** passes.

## Tooltip

`UTooltip`, around its trigger: its words are `text` and the keys of the control's shortcut `kbds`, each a key cap as `UKbd` draws it.

| Kind | Props                                   |
| ---- | --------------------------------------- |
| tip  | Nuxt UI's defaults, without its `arrow` |

One size: as wide as its words and keys, and at most 20rem, where the words wrap and Nuxt UI cuts them off. The keys follow the words on every screen, where Nuxt UI shows them from the large screen up, with no dot between the words and the keys. Nuxt UI's `arrow` keeps working outside the spec.

**Parts:** every part is the slot of its name.

**Deviations:**

- The tip describes its trigger and never names it, where the spec's names a trigger that has no words of its own, such as a button with an icon alone: Reka UI ties the two by `aria-describedby` alone. The gallery names such a button with `aria-label`, in the tip's words. Shows in the README, under the things Nuxt UI leaves to the app.

**Parity:** passes.

## Dropdown menu

`UDropdownMenu`, opened by its button, the control in its default slot, with its actions in `items`: an array for each group, a group's name its first item, `type: 'label'`.

| Kind | Props              |
| ---- | ------------------ |
| list | Nuxt UI's defaults |

Sizes: `size`, `xs` to `xl`, `md` by default, which an app matches to its button's. An item's icon is `icon`, its keys `kbds`, each a key cap as `UKbd` draws it, on every screen, where Nuxt UI shows them from the large screen up. An item that checks is `type: 'checkbox'` with `checked`, and a disabled one `disabled`. The list is as wide as its longest item, and never wider than the screen less `--ws-space-16` on each side. What the spec leaves out keeps working outside it: an item in a color, a submenu with `children`, an item's `description` and an item that is a link.

**Parts:** `group-label` is `content label`, the list's own label and not its button's; `separator` is `group`, the line Nuxt UI draws under every group but the last, where a `type: 'separator'` item draws the same line inside a group; `item-highlight` is `item::before`; `item-icon` is `itemLeadingIcon`; `item-kbds` is `itemTrailingKbds`; and `item-indicator` is `itemTrailingIcon`. `item-disabled` is a disabled item, which Nuxt UI marks as an item, `data-slot="item"` with `data-disabled`: the gallery gives its disabled item's label `data-slot="item-disabled"`, through the item's label slot, so the parity test finds it.

**Deviations:**

- The line between two groups has no role: Nuxt UI draws it as a border under the group, which has the role `group`, named by its label. A `type: 'separator'` item has the role `separator`, but the groups apart by it are one, whose labels Reka UI gives one id. Not recorded elsewhere in this repository yet.
- An item that is one of a group of which one is picked, the spec's `menuitemradio`, has no kind in Nuxt UI: its items are actions, links and items that check, `menuitemcheckbox`. Not recorded elsewhere in this repository yet.
- An item's keys are not given in `aria-keyshortcuts`, and its key caps are read with its label, where the spec's item is named by its label alone. Not recorded elsewhere in this repository yet.
- ArrowUp on its button does nothing, where the spec's opens the menu on its last item: Reka UI opens it with Enter, Space and ArrowDown, on its first item. Not recorded elsewhere in this repository yet.
- Space on an item that checks checks it and closes the menu, as Enter does, where the spec's keeps it open: Reka UI closes the menu once an item is chosen, unless the item's `onSelect` calls `preventDefault()`, which keeps it open for Enter too. Not recorded elsewhere in this repository yet.
- Tab and Shift+Tab do nothing while the menu is open, where the spec's close it and move the focus on from its button: Reka UI keeps the focus in the menu, which Escape closes. Not recorded elsewhere in this repository yet.

**Parity:** passes.

## Badge

`UBadge`. The tag is the soft variant, which ui-vue makes the badge's default:

| Kind    | Props                                          |
| ------- | ---------------------------------------------- |
| primary | `color="primary" variant="soft"`, the defaults |
| success | `color="success"`                              |
| info    | `color="info"`                                 |
| warning | `color="warning"`                              |
| danger  | `color="error"`                                |
| neutral | `color="neutral"`                              |
| outline | `color="neutral" variant="outline"`            |

Sizes: `size`, `xs` to `xl`. Icons: `icon` or `leading-icon`, and `trailing-icon`.

**Parts:** `root` is `base`, `leading-icon` is `leadingIcon` and `trailing-icon` is `trailingIcon`.

**Deviations:** none.

**Parity:** passes.

## Alert

`UAlert`. The spec's kinds are the badge's, and soft, the tint, is ui-vue's default variant, where Nuxt UI's is solid:

| Kind    | Props                                   |
| ------- | --------------------------------------- |
| success | `color="success"`                       |
| info    | `color="info"`                          |
| warning | `color="warning"`                       |
| danger  | `color="error"`                         |
| neutral | `color="neutral"`, or Nuxt UI's default |
| outline | `color="neutral" variant="outline"`     |

One size. The icon is `icon`, the title `title`, the description `description`, the buttons `actions`, under the description with Nuxt UI's default `orientation="vertical"`, and the close button `close`. Nuxt UI's default color, primary, has no kind in the spec, as the success kind is in the interactive color's hue: a primary alert draws as the neutral kind, in every variant. Subtle draws as soft. An alert on a solid fill, which the spec leaves out, keeps working, its fill the status's text color under the page color, as a solid badge's; so does an outline in a status color, and the actions at the end, `orientation="horizontal"`. An alert that appears after the page has loaded takes the role the spec names from the app, `role="alert"` or `role="status"`, which Nuxt UI passes to it.

**Parts:** every part is the slot of its name. The close button is Nuxt UI's link button, which the theme draws through the `close` slot as the spec's square ghost button.

**Deviations:**

- A status kind draws its icon only where the app passes it: Nuxt UI draws an alert's icon from `icon` alone, whatever its color, where the spec's status kinds each have their own, Lucide's `circle-check`, `info`, `triangle-alert` and `octagon-alert`. The gallery passes them. Shows in the README, under the things Nuxt UI leaves to the app.
- The close button is named Close unless the app names it, where the spec's is named Dismiss: the gallery passes `:close="{ 'aria-label': 'Dismiss' }"`. Shows in the README, under the things Nuxt UI leaves to the app.
- Once the alert is dismissed, the focus is not moved to what came after it. Nuxt UI's close button emits `update:open` and leaves the alert, and the focus, to the app; an app that takes the alert out of the page with it puts the focus where the spec says. Not recorded elsewhere in this repository yet.

**Parity:** passes.

## Toast

`UToast`, an alert on a panel of the overlay: its theme takes the alert's message, its icon, title, description, buttons and close button, from the alert's. An app adds a toast with `useToast().add()`, and Nuxt UI's `UToaster`, which `UApp` holds, stacks the toasts at the edge of the screen.

| Kind    | Props                                   |
| ------- | --------------------------------------- |
| success | `color="success"`                       |
| info    | `color="info"`                          |
| warning | `color="warning"`                       |
| danger  | `color="error"`                         |
| neutral | `color="neutral"`, or Nuxt UI's default |

One size, the toaster's column, 24rem wide at most. The icon is `icon`, the title `title`, the description `description`, the buttons `actions`, under the description with Nuxt UI's default `orientation="vertical"`, and the close button `close`. Nuxt UI's default color, primary, has no kind in the spec, as the success kind is in the interactive color's hue: a primary toast draws as the neutral kind. The buttons at the end, `orientation="horizontal"`, keep working. Nuxt UI's bar of the time left, `progress`, is not drawn, as the spec draws none. The gallery holds its toasts open, with `open` and `:duration="0"`.

**Parts:** `bar` is `root::before`, a fill the theme draws inside the edge, along the toast's start. Every other part is the slot of its name. The close button is Nuxt UI's link button, which the theme draws through the `close` slot as the spec's square ghost button, as the alert's.

**Deviations:**

- A status kind draws its icon only where the app passes it, and the close button is named Close unless the app names it Dismiss, as an alert's: the gallery passes both. Shows in the README, under the things Nuxt UI leaves to the app.
- Every toast is read out as an alert, where the spec's success, info and neutral toasts are a status: Reka UI reads each one out from an element with the role `alert`, at once for a toast of Nuxt UI's default `type`, `foreground`, and once the screen reader has finished what it is reading for one of `type: 'background'`, which an app passes a toast that is not urgent. Not recorded elsewhere in this repository yet.
- A toast takes the focus itself, where the spec's takes none: Reka UI gives it `tabindex="0"`, as a stop of the Tab key before its buttons. Not recorded elsewhere in this repository yet.
- Once a toast the focus was in goes, the focus moves to the list of toasts, where the spec's moves it to the control that had it before or to the next toast: Reka UI focuses its viewport. Not recorded elsewhere in this repository yet.
- A toast comes and goes as Nuxt UI's toaster moves it, in its 200 ms with its own easing, not in the spec's `motion.duration.base` with `motion.easing.out` and `motion.easing.in`: the toaster puts its motion on each toast's root after the toast's own classes, so the toast's theme cannot replace it, and the package does not theme the toaster, an internal part at level 1 in `packages/ui-vue/levels.ts`. With `prefers-reduced-motion: reduce` it fades in and out where it stands and the others take their places at once, as the spec says, by Nuxt UI's own keyframes. Shows in the toast's theme, `packages/ui-vue/src/theme/toast.ts`.

**Parity:** passes.

## Kbd

`UKbd`, the key cap: `value`, or the text in its slot.

| Kind    | Props                                             |
| ------- | ------------------------------------------------- |
| outline | Nuxt UI's defaults: every size, variant and color |

One size and one look: Nuxt UI's `sm`, `md` and `lg`, its variants and its colors, which its tooltips, menus and command palette pass their key caps, all draw the spec's cap, which does not grow with a control. The text keeps its case, where Nuxt UI's is in capitals. Keys pressed together are a `UKbd` each inside one `kbd`, as the gallery shows them.

**Parts:** `root` is the key cap itself, which Nuxt UI marks with no `data-slot`: the gallery gives its example `data-slot="root"`, so the parity test finds it.

**Deviations:**

- A key Nuxt UI draws as a symbol, such as `meta` as ⌘ on a Mac, has no name for assistive technology beside it, where the spec's says its name, Command, in text hidden on screen. An app that shows such a key passes the name in the key cap's slot, next to the symbol. Not recorded elsewhere in this repository yet.

**Parity:** passes.

## Card

`UCard`.

| Kind    | Props                                  |
| ------- | -------------------------------------- |
| outline | `variant="outline"`, Nuxt UI's default |

One size. The title is `title` or the `#title` slot, the description `description`, and the body and the footer the default and `#footer` slots.

**Parts:** every part is the slot of its name.

**Deviations:**

- The title is not a heading unless the app makes it one. Nuxt UI draws it in a `div`, where the spec's title is a heading, so that the card is a section of the page's outline. An app names a heading for it, `:as="{ title: 'h3' }"`, or passes one in the `#title` slot, as the gallery does. Shows in the README, under the things Nuxt UI leaves to the app.

**Parity:** passes.

## Table

`UTable`, with its `data` and `columns`.

| Kind       | Props                                                                                                                                                                                   |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| plain      | `data` and `columns`                                                                                                                                                                    |
| selectable | A first column of a `UCheckbox` in each row, named for the row, and one in the head that chooses every row, with `v-model:row-selection`, as the gallery's `TableSection.vue` builds it |
| pinned     | A selectable table with `:column-pinning`, the checkbox column pinned at the start and an action column at the end, as the gallery's `TableSection.vue` builds it                       |

One size. The loading line is `loading`, in the primary color, Nuxt UI's default `loading-color`; Nuxt UI sets `aria-busy` on the table while it loads. A row is chosen by its checkbox, not by `@select`: with a handler for its rows Nuxt UI makes each row a stop of the Tab key, which the spec's rows are not. The theme draws such a row too, outside the spec.

**Parts:** a row and a cell of the body, not of the head: `tr` is `tbody tr` and `td` is `tbody td`. The loading line is `thead::after`. `root` and `th` are the slots of those names, and `amount` is the app's own element, below. The pinned variant's parts are `pinned-th`, a head cell, which is `th`; `pinned-td`, a body cell, which is `tbody td`; and `ring-end`, the end of a ringed row's focus ring, which the first and the last pinned cell draw, which is `tbody td::after`.

**Deviations:**

- An amount has no slot of Nuxt UI's, so the theme cannot draw it at the end of its column in figures of one width. The app gives its column `meta: { class: { th: 'text-end', td: 'text-end tabular-nums' } }`; the gallery also draws each amount in an element with `data-slot="amount"`, which the parity test finds. Shows in the README, under the things Nuxt UI leaves to the app.
- A table wider than its frame cannot take the focus as its frame while a control is in it, such as the checkboxes of a selectable table, so the arrow keys cannot scroll it. Neither Nuxt UI's table nor the theme gives the frame a `tabindex`, and Chromium makes a frame that scrolls a stop of the Tab key only when nothing in it takes the focus. The theme draws the frame's focus ring, so an app can pass `tabindex="0"` to `UTable`, whose frame takes the attribute. Not recorded elsewhere in this repository yet.

**Parity:** passes.

## Tabs

`UTabs`. Tabs are links unless they ask for a pill: ui-vue makes `link` the default, where Nuxt UI's is `pill`.

| Kind | Props                              |
| ---- | ---------------------------------- |
| link | `variant="link"`, ui-vue's default |

Sizes: `size`, `xs` to `xl`. The tabs are `items`, each with its `label`, `icon` and, for a disabled tab, `disabled: true`; the current tab is `default-value` or `v-model`. Pill tabs, `variant="pill"`, and tabs in a column keep working outside the spec.

**Parts:** `leading-icon` is `leadingIcon`. `root`, `list`, `trigger`, `indicator`, `label` and `content` are the slots of those names.

**Deviations:** none.

**Parity:** passes.

## Stepper

`UStepper`, its steps `items`, each with its `title`; the current step is `default-value` or `v-model`, by its index from 0, and a value before the first step, `-1`, makes none current yet.

| Kind | Props                                                   |
| ---- | ------------------------------------------------------- |
| row  | `orientation="horizontal"`, Nuxt UI's default, no icons |

One size and one look: Nuxt UI's sizes and colors all draw the spec's. Steps in a column, `orientation="vertical"`, with Nuxt UI's line between them, and a step's `description` keep working, outside the spec, with the spec's circle. A step's `icon` takes the place of its number, as Nuxt UI draws it, and a done step's tick takes the place of its icon as well as its number.

**Parts:** `root` is `header`, the row of steps inside Nuxt UI's root, which also holds the content under them, and `icon`, the tick of a done step, is `indicator::before`. `item`, `indicator` and `title` are the slots of those names. The circle is the indicator inside Nuxt UI's button, the trigger, which draws nothing of its own, and the focus ring is drawn around the whole step, its circle and its title, while its button has the focus.

**Deviations:**

- The steps are not an ordered list in a `nav`: Reka UI, which Nuxt UI's stepper is built on, draws them as `div` elements in a group, named progress unless the app names it, where the spec's are an `ol` in a `nav` named for what they are the steps of. The gallery names each stepper with `aria-label`. Shows in the README, under the things Nuxt UI leaves to the app.
- The current step has `aria-current` true, where the spec's has `aria-current` step. Reka UI sets it on the step. Not recorded elsewhere in this repository yet.
- A step that cannot be gone to is a disabled button, where the spec's is text: Reka UI disables the button of every step past the next one, in a stepper that is `linear`, its default. Not recorded elsewhere in this repository yet.
- Only the circle is a button, named by the title, where the spec's step is a button whole: a press on the title does not go to the step. Reka UI puts the title outside the button. Not recorded elsewhere in this repository yet.
- The tick is the design system's own, `--ws-icon-check`, drawn as a mask before the number, which the theme moves out of the circle, where the spec names Lucide's `check`: Nuxt UI draws a step's icon only where the app passes one, whatever its state. A done step does not say so in its name unless the app adds the words, hidden on screen after its title, in the `#title` slot, as the gallery does. Shows in the stepper's theme, `packages/ui-vue/src/theme/stepper.ts`, and in the README, under the things Nuxt UI leaves to the app.

**Parity:** passes.

## Breadcrumb

`UBreadcrumb`, its parts `items`, each with its `label`, a `to` for a link to its page, and `active: true` for the current part. The spec's one look is the system's path, `.ws-crumb`, in the order Nuxt UI draws it: the parts from the top of the site down, the current one last.

| Kind  | Props                                                    |
| ----- | -------------------------------------------------------- |
| slash | Nuxt UI's defaults, with the current part's `active` set |

One size: the caption style, 12 px, whatever the size of the controls around it. A part's `icon`, an `avatar` and Nuxt UI's `color`, which only changes what marks the current part, as the tabs' does, keep working outside the spec. A path that does not fit its line wraps between two parts and keeps each part whole, where Nuxt UI cuts a part short.

**Parts:** every part is the slot of its name. The slash is the `separator` item, which the theme draws as generated content, over Nuxt UI's chevron, which it hides: a `#separator` slot or `separator-icon` the app passes adds to the slash or is hidden.

**Deviations:**

- The current part has `aria-current` only where the app says it is active: Nuxt UI sets it on the last part when its link is active, which a part with no `to` never is by itself, and draws that part as a `span`, which the spec allows. The gallery gives the current part `active: true`. Shows in the README, under the things Nuxt UI leaves to the app.
- The slashes are items of the list too, one `li` between each two parts, hidden from assistive technology, where the spec's list has an item for each part and no other. The theme draws the slash as generated content of that item, in place of Nuxt UI's chevron icon. Not recorded elsewhere in this repository yet.
- The nav is named breadcrumb, in lower case, where the spec's is Breadcrumb: Nuxt UI's locale has the name, and an `aria-label` the app passes takes its place. Not recorded elsewhere in this repository yet.

**Parity:** passes.

## Accordion

`UAccordion`, its items `items`, each with its `label`, `icon`, `content` and `value`, and, for a disabled item, `disabled: true`. An item is open by `default-value` or `v-model`, one at a time unless `type="multiple"`.

| Kind  | Props                                    |
| ----- | ---------------------------------------- |
| plain | Nuxt UI's defaults, with the sizes below |

Sizes: Nuxt UI's accordion has no size, so the theme reads `xs` to `xl` from `data-size` on its root and draws `md` without one: `<UAccordion :items="items" data-size="sm" />`. A row is as tall as a control at that size, its icons and its gap the control's, and the content under an open item starts where the label does. Nuxt UI's `ProseAccordion` draws through `UAccordion` too, but its prose theme sets the trigger's text and adds room of its own, so it does not take this look in full.

**Parts:** `leading-icon` is `leadingIcon` and `trailing-icon` `trailingIcon`. `root`, `item`, `trigger`, `label` and `content` are the slots of those names.

**Deviations:**

- The size is ui-vue's `data-size`, not a prop of Nuxt UI's accordion: an app that wants a size sets the attribute, and one that sets none draws `md`. Shows in the README, under the things Nuxt UI leaves to the app.
- The trigger's header is a `div`, where the spec's is a heading at the level the page's outline gives it: Nuxt UI draws it with `as="div"` and has no prop for another element. Not recorded elsewhere in this repository yet.
- A trigger's `aria-controls` is empty in the built gallery, where the spec's names its content: Reka UI sets it, and the gallery's page has it blank once drawn, though the content's `aria-labelledby` names its trigger. Not recorded elsewhere in this repository yet.

**Parity:** passes.

## Keeping it current

A change to the theme, the gallery or `tests/browser/parts.ts` that changes what a section here says changes this page in the same pull request. So does an update of `@whatsaaaa/design-system` or `@nuxt/ui`: the parity test then runs against the new versions, and the versions and date above move with it. A deviation that is fixed leaves the page.
