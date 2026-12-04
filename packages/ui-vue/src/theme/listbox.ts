import { listItemAtRest, menuSizeNames, menuSizes, menuSlots } from './menu.ts'
import { type ByColor, byColor, forcedIcon } from './shared.ts'

/*
 * A listbox: a list of options on the page, the menu group's rows on a list of the overlay, a
 * panel in its edge, a border that reads at 3:1, with no ring and no shadow. An option the pointer
 * or the arrow keys are on is raised, and a chosen one has the tick in the interactive color. Its
 * search, where it has one, is the bare field at the control height of its size, over a line of
 * the border color. It shows the focus as a field does, with the system's focus ring around it,
 * and highlighted it takes its color as its edge, an error's wider.
 *
 * The edge and the lines are borders, so forced colors keep them, gray when it is disabled.
 */

/** Its edge in a color, highlighted: an error's wider, as a field's is, in forced colors too. */
const highlight: ByColor = {
  primary: 'ring-0 border-interactive',
  success: 'ring-0 border-tip',
  info: 'ring-0 border-note',
  warning: 'ring-0 border-warning',
  error:
    'ring-0 border-(length:--ws-control-border-width-invalid) border-(--ws-field-border-invalid) forced-colors:border-(length:--ws-control-border-width-invalid)',
  neutral: 'ring-0 border-text',
}

/**
 * The focus ring, on the list while the focus is in it, the same in every color: Nuxt UI tints it
 * with the listbox's color, and colors its edge too.
 */
const focus =
  'outline-interactive has-focus-visible:outline-2 has-focus-visible:outline-solid has-focus-visible:outline-offset-3'

const sizes = Object.fromEntries(
  menuSizeNames.map((size) => {
    const { label, item, itemLeadingIcon, itemTrailing, itemTrailingIcon, itemDescription, empty } =
      menuSizes[size]
    return [
      size,
      {
        label,
        item,
        itemLeadingIcon,
        itemTrailing,
        itemTrailingIcon,
        itemDescription,
        empty,
        loading: empty,
        loadingIcon: menuSizes[size].itemTrailingIcon,
      },
    ]
  }),
)

export default {
  slots: {
    root: 'bg-(--ws-overlay-bg-rest) other-fill rounded-(--ws-overlay-list-radius) border-(length:--ws-overlay-border-width) border-(--ws-overlay-border-rest) ring-0 [box-shadow:none]',
    input: 'border-b-thin border-border',
    group: menuSlots.group,
    label: menuSlots.label,
    separator: menuSlots.separator,
    empty: menuSlots.empty,
    loading: 'text-text-secondary',
    loadingIcon: `animate-none motion-safe:animate-spin text-(--ws-menu-item-icon-rest) ${forcedIcon}`,
    item: `${menuSlots.item} ${listItemAtRest.item}`,
    itemLeadingIcon: `${menuSlots.itemLeadingIcon} ${listItemAtRest.itemLeadingIcon}`,
    itemTrailing: menuSlots.itemTrailing,
    itemTrailingIcon: menuSlots.itemTrailingIcon,
    itemDescription: menuSlots.itemDescription,
  },
  variants: {
    size: sizes,
    color: {
      primary: { root: focus },
      success: { root: focus },
      info: { root: focus },
      warning: { root: focus },
      error: { root: focus },
      neutral: { root: focus },
    },
    virtualize: {
      true: { content: 'p-(--ws-overlay-list-padding)' },
      false: { content: menuSlots.viewport },
    },
    disabled: {
      true: {
        root: 'opacity-100 cursor-not-allowed border-(--ws-field-border-disabled) forced-colors:border-[GrayText]',
      },
    },
  },
  compoundVariants: byColor(highlight, { highlight: true }, 'root'),
}
