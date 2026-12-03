import {
  menuActive,
  menuColorVariants,
  menuLoading,
  menuSizeNames,
  menuSizes,
  menuSlots,
} from './menu.ts'

/*
 * A context menu: a list of actions that opens where the pointer asks for it, with the rows the
 * dropdown menu's spec draws, the menu group's, on a list of the overlay. Its edge is a border,
 * which forced colors keep, where Reka writes outline: none on the list. An item that links out of
 * the app, in a new tab, has a small arrow after its label, and an item that opens a submenu an
 * arrow at its end, both in an icon's color.
 */

const sizes = Object.fromEntries(
  menuSizeNames.map((size) => {
    const {
      label,
      item,
      itemLeadingIcon,
      itemTrailing,
      itemTrailingIcon,
      itemTrailingKbds,
      itemDescription,
    } = menuSizes[size]
    return [
      size,
      {
        label,
        item,
        itemLeadingIcon,
        itemTrailing,
        itemTrailingIcon,
        itemTrailingKbds,
        itemDescription,
      },
    ]
  }),
)

export default {
  slots: {
    content: menuSlots.content,
    viewport: menuSlots.viewport,
    group: menuSlots.group,
    label: menuSlots.label,
    separator: menuSlots.separator,
    item: menuSlots.item,
    itemLeadingIcon: menuSlots.itemLeadingIcon,
    itemTrailing: menuSlots.itemTrailing,
    itemTrailingIcon: menuSlots.itemTrailingIcon,
    itemTrailingKbds: menuSlots.itemTrailingKbds,
    itemDescription: menuSlots.itemDescription,
    itemLabelExternalIcon: 'size-(--ws-size-tick-sm) text-(--ws-menu-item-icon-rest)',
  },
  variants: {
    active: menuActive,
    loading: menuLoading,
    size: sizes,
  },
  compoundVariants: menuColorVariants,
}
