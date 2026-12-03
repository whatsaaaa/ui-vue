import { menuActive, menuSizeNames, menuSizes, menuSlots } from './menu.ts'
import { selectSlots } from './select.ts'

/*
 * The design system's dropdown menu spec, specs/dropdown-menu.spec.json: a list of actions that
 * opens from a button, with the menu group's rows, menu.ts's, on the select's list of the overlay,
 * an arrow pointing at its button where it has one. The rows are the ones the spec draws, which the
 * context menu, the listbox, the command palette and the tree share; the dropdown menu reads them
 * by name and draws nothing of its own but the arrow.
 */

/** An item's room, its type, its icon, its tick and its keys at each size, the menu group's. */
const sizes = Object.fromEntries(
  menuSizeNames.map((size) => {
    const { label, item, itemLeadingIcon, itemTrailingIcon, itemTrailingKbds, empty } =
      menuSizes[size]
    return [size, { label, item, itemLeadingIcon, itemTrailingIcon, itemTrailingKbds, empty }]
  }),
)

export default {
  slots: { ...menuSlots, arrow: selectSlots.arrow },
  variants: {
    active: menuActive,
    size: sizes,
  },
}
