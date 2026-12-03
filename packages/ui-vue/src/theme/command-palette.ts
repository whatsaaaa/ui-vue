import {
  itemActive,
  listItemAtRest,
  menuLoading,
  menuSizeNames,
  menuSizes,
  menuSlots,
} from './menu.ts'
import { forcedIcon } from './shared.ts'

/*
 * A command palette: a search over groups of commands and pages, which an app opens in a modal or
 * lays on a page. Its search is the bare field of the field group at the control height of its
 * size, over a line of the border color, and its results the menu group's rows, with a group's name
 * an overline. A part of a result's label that matches what is typed is marked on the interactive
 * tint, under its text color.
 *
 * Nuxt UI draws a result's label in three tones, its prefix, its own words and its suffix: the
 * prefix and the words are in the item's color, and the suffix in the secondary text color, which
 * reads at 4.5:1 on the page and on the highlighted result's fill, where Nuxt UI's faint does not.
 */

/** A part of a label that matches the search. */
const match = '[&>mark]:bg-tag-bg [&>mark]:text-tag-text'

/**
 * The search's focus ring: the system's, inside its box, which lies against the palette's edges and
 * the line under it, so that a modal around the palette does not cut it off.
 */
const searchFocus =
  '[&>input]:outline-interactive [&>input]:focus-visible:outline-2 [&>input]:focus-visible:outline-solid [&>input]:focus-visible:-outline-offset-2'

/** The search's height, the control's at each size: Nuxt UI sets its own, taller. */
const searchHeight = {
  xs: '[&>input]:h-(--ws-control-height-xs)',
  sm: '[&>input]:h-(--ws-control-height-sm)',
  md: '[&>input]:h-(--ws-control-height-md)',
  lg: '[&>input]:h-(--ws-control-height-lg)',
  xl: '[&>input]:h-(--ws-control-height-xl)',
}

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
      empty,
    } = menuSizes[size]
    return [
      size,
      {
        input: searchHeight[size],
        label,
        item,
        itemLeadingIcon,
        itemTrailing,
        itemTrailingIcon,
        itemTrailingHighlightedIcon: itemTrailingIcon,
        itemTrailingKbds,
        itemDescription,
        empty,
      },
    ]
  }),
)

export default {
  slots: {
    root: 'divide-y divide-border',
    input: searchFocus,
    footer: 'p-(--ws-overlay-list-padding)',
    group: menuSlots.group,
    empty: menuSlots.empty,
    label: menuSlots.label,
    item: menuSlots.item,
    itemLeadingIcon: menuSlots.itemLeadingIcon,
    itemTrailing: menuSlots.itemTrailing,
    itemTrailingIcon: menuSlots.itemTrailingIcon,
    // the icon a highlighted result shows at its end, in the icon's color
    itemTrailingHighlightedIcon: `${listItemAtRest.itemLeadingIcon} ${forcedIcon}`,
    itemTrailingKbds: menuSlots.itemTrailingKbds,
    // the label's words in the item's color, faint with a disabled item
    itemLabel: 'text-inherit',
    itemLabelBase: `text-inherit ${match}`,
    itemLabelPrefix: 'text-inherit',
    itemLabelSuffix: `text-text-secondary group-data-disabled:text-(--ws-menu-item-text-disabled) ${match}`,
    itemDescription: `${menuSlots.itemDescription} ${match}`,
  },
  variants: {
    virtualize: {
      true: { viewport: 'p-(--ws-overlay-list-padding)' },
      false: { viewport: menuSlots.viewport },
    },
    size: sizes,
    active: { true: itemActive, false: listItemAtRest },
    loading: menuLoading,
  },
}
