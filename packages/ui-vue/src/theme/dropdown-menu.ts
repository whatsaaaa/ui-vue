import { listMotion, selectSlots, selectVariants } from './select.ts'
import { forcedHighlight, forcedIcon, overline } from './shared.ts'

/*
 * The design system's dropdown menu spec, specs/dropdown-menu.spec.json: a list of actions that
 * opens from a button, on the select's list of the overlay, --ws-overlay-list-*, the surface in the
 * overlay's edge with no shadow and no ring, in groups apart by the select's line of the border
 * color. Its rows are the menu pattern's, --ws-menu-*, read by name: an item's label in Inter, its
 * icon before it in the secondary text color, its keys after it as key caps, each the key cap's
 * theme draws, and the tick of a checked item in the interactive color. The item the pointer or
 * the arrow keys are on is raised, a fill inside its box that moves at once, with no transition. A
 * group's name is an overline. A disabled item is faint, its icon, its keys and its tick too.
 *
 * The edge and the line between groups are borders, so forced colors keep them; there the
 * highlighted item is outlined in the selection color, a disabled item, its icon and its keys are
 * gray, and the icons and the tick are in the text color. The list fades in and grows a little
 * from its button in the fast duration, or only fades for a reader who asks for less motion, as
 * the select's does. It is as wide as its longest item, and never wider than the screen less
 * --ws-space-16 on each side.
 *
 * Nuxt UI shows an item's keys from the large screen up: the spec draws them at the end of the
 * row on every screen, as the tooltip's keys are.
 */

/** An item that is not the current page's link: Nuxt UI draws its states here, over its slots. */
const itemAtRest = {
  item: 'text-(--ws-menu-item-text-rest) data-highlighted:text-(--ws-menu-item-text-rest) data-[state=open]:text-(--ws-menu-item-text-rest) data-highlighted:before:bg-(--ws-menu-item-bg-hover) data-[state=open]:before:bg-(--ws-menu-item-bg-hover) transition-none before:transition-none',
  // the icon keeps its color on the highlighted item: the spec's icon has one color
  itemLeadingIcon:
    'text-(--ws-menu-item-icon-rest) group-data-highlighted:text-(--ws-menu-item-icon-rest) group-data-[state=open]:text-(--ws-menu-item-icon-rest) group-data-disabled:text-(--ws-menu-item-text-disabled) transition-none',
}

/**
 * An item's icon and tick at each size, the control's icon of the size, and the room and the type
 * of what a filter that matches nothing says: the select's.
 */
const listSizes = (size: keyof typeof selectVariants.size) => ({
  itemLeadingIcon: selectVariants.size[size].itemLeadingIcon,
  itemTrailingIcon: selectVariants.size[size].itemTrailingIcon,
  empty: selectVariants.size[size].empty,
})

export default {
  slots: {
    content: `${selectSlots.content} ${listMotion} min-w-0 max-w-[calc(100vw-2*var(--ws-space-16))]`,
    arrow: selectSlots.arrow,
    viewport: selectSlots.viewport,
    group: selectSlots.group,
    label: `${overline} text-(--ws-menu-label-text-rest)`,
    separator: selectSlots.separator,
    item: `cursor-pointer font-sans before:rounded-(--ws-menu-item-radius) data-disabled:opacity-100 data-disabled:text-(--ws-menu-item-text-disabled) forced-colors:data-disabled:text-[GrayText] ${forcedHighlight}`,
    itemLeadingIcon: forcedIcon,
    // the tick of a checked item, on the item's first line; a submenu's chevron is in the icon's
    // color, as it has no state
    itemTrailing: 'h-lh',
    itemTrailingIcon: `text-(--ws-menu-indicator-icon-rest) not-data-[state]:text-(--ws-menu-item-icon-rest) group-data-disabled:text-(--ws-menu-item-text-disabled) ${forcedIcon}`,
    // on every screen; a disabled item's keys are faint, gray in forced colors, each cap in its
    // own edge
    itemTrailingKbds:
      'inline-flex group-data-disabled:*:text-(--ws-menu-item-text-disabled) forced-colors:group-data-disabled:*:text-[GrayText]',
    itemDescription: selectSlots.itemDescription,
    empty: selectSlots.empty,
  },
  variants: {
    active: {
      true: {
        item: 'text-(--ws-menu-item-text-rest) before:bg-(--ws-menu-item-bg-hover)',
        itemLeadingIcon:
          'text-(--ws-menu-item-icon-rest) group-data-disabled:text-(--ws-menu-item-text-disabled)',
      },
      false: itemAtRest,
    },
    // the room of an item and of a group's label, the label starting where an item's does
    size: {
      xs: {
        label:
          'px-(--ws-menu-item-padding-inline-xs) py-(--ws-menu-label-padding-block-xs) gap-(--ws-control-gap-xs) text-overline',
        item: 'px-(--ws-menu-item-padding-inline-xs) py-(--ws-menu-item-padding-block-xs) gap-(--ws-control-gap-xs) text-body-sm',
        ...listSizes('xs'),
        itemTrailingKbds: 'gap-(--ws-space-4)',
      },
      sm: {
        label:
          'px-(--ws-menu-item-padding-inline-sm) py-(--ws-menu-label-padding-block-sm) gap-(--ws-control-gap-sm) text-overline',
        item: 'px-(--ws-menu-item-padding-inline-sm) py-(--ws-menu-item-padding-block-sm) gap-(--ws-control-gap-sm) text-body-sm',
        ...listSizes('sm'),
        itemTrailingKbds: 'gap-(--ws-space-4)',
      },
      md: {
        label:
          'px-(--ws-menu-item-padding-inline-md) py-(--ws-menu-label-padding-block-md) gap-(--ws-control-gap-md) text-overline',
        item: 'px-(--ws-menu-item-padding-inline-md) py-(--ws-menu-item-padding-block-md) gap-(--ws-control-gap-md) text-body',
        ...listSizes('md'),
        itemTrailingKbds: 'gap-(--ws-space-4)',
      },
      lg: {
        label:
          'px-(--ws-menu-item-padding-inline-lg) py-(--ws-menu-label-padding-block-lg) gap-(--ws-control-gap-lg) text-overline',
        item: 'px-(--ws-menu-item-padding-inline-lg) py-(--ws-menu-item-padding-block-lg) gap-(--ws-control-gap-lg) text-body',
        ...listSizes('lg'),
        itemTrailingKbds: 'gap-(--ws-space-4)',
      },
      xl: {
        label:
          'px-(--ws-menu-item-padding-inline-xl) py-(--ws-menu-label-padding-block-xl) gap-(--ws-control-gap-xl) text-overline',
        item: 'px-(--ws-menu-item-padding-inline-xl) py-(--ws-menu-item-padding-block-xl) gap-(--ws-control-gap-xl) text-body',
        ...listSizes('xl'),
        itemTrailingKbds: 'gap-(--ws-space-4)',
      },
    },
  },
}
