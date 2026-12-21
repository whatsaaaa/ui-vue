/*
 * Where ui-vue draws each part of the design system's component specs, for the parity test in
 * spec.spec.ts. A spec names its parts and nothing about an implementation, so ui-vue keeps its
 * own map of each and passes it to the design system's testing helper. A part a map does not name
 * is drawn by the Nuxt UI slot of its own name, the `data-slot` of the same word. A value is a
 * slot, a slot and a pseudo-element of it, or a slot inside another. A map that names a part its
 * spec does not have fails the test, so a part a release of the design system renames is not left
 * unchecked.
 */

export const parts = {
  // the items are the slots of their names, and the icons the leading and trailing ones
  accordion: { 'leading-icon': 'leadingIcon', 'trailing-icon': 'trailingIcon' },
  // every part is the slot of its name: the close button is the button Nuxt UI marks close
  alert: {},
  badge: { root: 'base', 'leading-icon': 'leadingIcon', 'trailing-icon': 'trailingIcon' },
  // the nav, a part's link and the slash between two, which the theme draws as generated content
  // of the separator's item: every part is the slot of its name
  breadcrumb: {},
  button: { root: 'base', 'leading-icon': 'leadingIcon', 'trailing-icon': 'trailingIcon' },
  card: {},
  // the box the check is drawn in, the required mark after the label's words, and the error's
  // icon before the error's
  checkbox: { control: 'base', required: 'label::after', 'error-icon': 'error::before' },
  // a checkbox's parts in each option, and the radio group's legend, required mark and error
  'checkbox-group': {
    required: 'legend::after',
    control: 'base',
    'error-icon': 'error::before',
  },
  // the list's own label, not the button's; the line between two groups, which Nuxt UI draws under
  // every group but the last; and the disabled item, which Nuxt UI marks as an item: the gallery
  // gives its label the slot of the part, so the parity test finds it
  'dropdown-menu': {
    'group-label': 'content label',
    separator: 'group',
    'item-highlight': 'item::before',
    'item-icon': 'itemLeadingIcon',
    'item-kbds': 'itemTrailingKbds',
    'item-indicator': 'itemTrailingIcon',
  },
  input: {
    root: 'base',
    placeholder: 'base::placeholder',
    'leading-icon': 'leadingIcon',
    'trailing-icon': 'trailingIcon',
    required: 'label::after',
    'error-icon': 'error::before',
  },
  modal: {},
  // the input, and inside each step button's slot the button itself and its icon
  'number-field': {
    root: 'base',
    placeholder: 'base::placeholder',
    decrement: 'decrement base',
    'decrement-icon': 'decrement leadingIcon',
    increment: 'increment base',
    'increment-icon': 'increment leadingIcon',
    required: 'label::after',
    'error-icon': 'error::before',
  },
  // the key cap, which Nuxt UI marks with no slot: the gallery gives it root
  kbd: {},
  // the panel is the slot of its name, as every part of the tooltip and the slideover is
  popover: {},
  'radio-group': {
    required: 'legend::after',
    control: 'base',
    dot: 'indicator::after',
    'error-icon': 'error::before',
  },
  // the trigger's own slots, not those of the same name in the open list
  select: {
    root: 'base',
    placeholder: 'base placeholder',
    'leading-icon': 'base leadingIcon',
    'trailing-icon': 'base trailingIcon',
    'group-label': 'content label',
    'item-highlight': 'item::before',
    'item-indicator': 'itemTrailingIcon',
  },
  // a select's, and the search field at the top of the list
  'select-menu': {
    root: 'base',
    placeholder: 'base placeholder',
    'leading-icon': 'base leadingIcon',
    'trailing-icon': 'base trailingIcon',
    'group-label': 'content label',
    'item-highlight': 'item::before',
    'item-indicator': 'itemTrailingIcon',
    search: 'input',
    'search-icon': 'input leadingIcon',
  },
  // the window, its header, body and footer, and the page behind it, as the modal's
  slideover: {},
  // the row of steps, inside Nuxt UI's root, which also holds the content under them, and the
  // tick of a done step, which the theme draws before its circle's number
  stepper: { root: 'header', icon: 'indicator::before' },
  // the fill of the track, the range Reka fills up to the value
  slider: { fill: 'range' },
  // the track, and the fill over it, which is there only while the switch is on
  switch: { track: 'base', indicator: 'base::before' },
  // a row and a cell of the body, not of the head, and the loading bar under the head
  // the row, its cell and the loading line under the head; a pinned head cell, a pinned body cell
  // and the end of the focus ring, which the first and the last pinned cell of a ringed row draw
  table: {
    tr: 'tbody tr',
    td: 'tbody td',
    'loading-bar': 'thead::after',
    'pinned-th': 'th',
    'pinned-td': 'tbody td',
    'ring-end': 'tbody td::after',
  },
  tabs: { 'leading-icon': 'leadingIcon' },
  // the bar at the start, which the theme draws before the toast's content, inside its edge
  toast: { bar: 'root::before' },
  // a toggle is a button, with the button's leading icon
  'toggle-group': { 'leading-icon': 'leadingIcon' },
  textarea: {
    root: 'base',
    placeholder: 'base::placeholder',
    required: 'label::after',
    'error-icon': 'error::before',
  },
  tooltip: {},
} satisfies Record<string, Record<string, string>>
