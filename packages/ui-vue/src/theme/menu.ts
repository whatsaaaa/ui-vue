import { listMotion, selectSlots } from './select.ts'
import { type ByColor, byColor, forcedHighlight, forcedIcon, overline, text } from './shared.ts'

/*
 * A menu's rows, the design system's menu group, --ws-menu-*, as its dropdown menu spec,
 * specs/dropdown-menu.spec.json, draws them: the one copy the dropdown menu, the context menu, the
 * listbox, the command palette and the tree read. An item's label is in the text color and Inter,
 * its icon before it in the secondary text color, which it keeps on the highlighted item, its keys
 * after it as key caps, each the key cap's theme draws, on every screen, and the tick of a checked
 * or chosen item in the interactive color. The item the pointer or the arrow keys are on is raised,
 * a fill inside its box that moves at once, with no transition. A group's name is an overline. A
 * disabled item is faint, its icon, its keys and its tick too.
 *
 * The list they lie on is the select's list of the overlay, --ws-overlay-list-*: the surface in the
 * overlay's edge with no shadow and no ring, in groups apart by a line of the border color. The edge
 * and the lines are borders, so forced colors keep them; there the highlighted item is outlined in
 * the selection color, as are an item whose submenu is open and the link to the page it is on, whose
 * fills are gone too, a disabled item, its icon and its keys are gray, and the icons and the tick
 * are in the text color.
 */

/**
 * The list of a menu that opens, which fades in and grows a little, as the select's does: as wide
 * as its longest item, and never wider than the screen less --ws-space-16 on each side.
 */
export const menuList = `${selectSlots.content} ${listMotion} min-w-0 max-w-[calc(100vw-2*var(--ws-space-16))]`

/** An item whose submenu is open, outlined in forced colors, where its fill is gone. */
const forcedOpen =
  'forced-colors:data-[state=open]:before:border forced-colors:data-[state=open]:before:border-[Highlight]'

/** The link to the page it is on, outlined in forced colors, where its fill is gone. */
const forcedActive = 'forced-colors:before:border forced-colors:before:border-[Highlight]'

export const menuSlots = {
  content: menuList,
  viewport: selectSlots.viewport,
  group: selectSlots.group,
  // an overline, in the secondary text color, which starts where an item's label does
  label: `${overline} text-(--ws-menu-label-text-rest)`,
  separator: selectSlots.separator,
  item: `cursor-pointer font-sans before:rounded-(--ws-menu-item-radius) data-disabled:opacity-100 data-disabled:text-(--ws-menu-item-text-disabled) forced-colors:data-disabled:text-[GrayText] ${forcedHighlight} ${forcedOpen}`,
  itemLeadingIcon: forcedIcon,
  // the tick of a checked item, on the item's first line; a submenu's arrow is in the icon's
  // color, as it has no state
  itemTrailing: 'h-lh',
  itemTrailingIcon: `text-(--ws-menu-indicator-icon-rest) not-data-[state]:text-(--ws-menu-item-icon-rest) group-data-disabled:text-(--ws-menu-item-text-disabled) ${forcedIcon}`,
  // on every screen, where Nuxt UI shows them from the large screen up; a disabled item's keys are
  // faint, gray in forced colors, each cap in its own edge
  itemTrailingKbds:
    'inline-flex group-data-disabled:*:text-(--ws-menu-item-text-disabled) forced-colors:group-data-disabled:*:text-[GrayText]',
  itemDescription: selectSlots.itemDescription,
  empty: selectSlots.empty,
}

/**
 * An item that is not the current page's link, at rest and highlighted, which Nuxt UI draws over
 * the slots, in a menu: Reka highlights a menu's item only when it is enabled. The icon keeps its
 * color on the highlighted item: the spec's icon has one color.
 */
export const menuItemAtRest = {
  item: 'text-(--ws-menu-item-text-rest) data-highlighted:text-(--ws-menu-item-text-rest) data-[state=open]:text-(--ws-menu-item-text-rest) data-highlighted:before:bg-(--ws-menu-item-bg-hover) data-[state=open]:before:bg-(--ws-menu-item-bg-hover) data-highlighted:raised-fill data-[state=open]:raised-fill transition-none before:transition-none',
  itemLeadingIcon:
    'text-(--ws-menu-item-icon-rest) group-data-highlighted:text-(--ws-menu-item-icon-rest) group-data-[state=open]:text-(--ws-menu-item-icon-rest) group-data-disabled:text-(--ws-menu-item-text-disabled) transition-none',
}

/**
 * The same, in a listbox: Reka highlights a disabled option too as the pointer passes over it,
 * so Nuxt UI raises only an enabled one, under its own selector, which these take the place of.
 */
export const listItemAtRest = {
  item: 'text-(--ws-menu-item-text-rest) data-highlighted:not-data-disabled:text-(--ws-menu-item-text-rest) data-highlighted:not-data-disabled:before:bg-(--ws-menu-item-bg-hover) data-highlighted:not-data-disabled:raised-fill transition-none before:transition-none',
  itemLeadingIcon:
    'text-(--ws-menu-item-icon-rest) group-data-highlighted:not-group-data-disabled:text-(--ws-menu-item-icon-rest) group-data-disabled:text-(--ws-menu-item-text-disabled) transition-none',
}

/** The item of a link to the page it is on, which Nuxt UI marks active: raised, as highlighted. */
export const itemActive = {
  item: `text-(--ws-menu-item-text-rest) before:bg-(--ws-menu-item-bg-hover) raised-fill ${forcedActive}`,
  itemLeadingIcon:
    'text-(--ws-menu-item-icon-rest) group-data-disabled:text-(--ws-menu-item-text-disabled)',
}

/** The variants of a menu whose items can be the current page's link: a dropdown or a context menu. */
export const menuActive = { true: itemActive, false: menuItemAtRest }

/** The sizes of the menu group, xs to xl, from the paddings of --ws-menu-* and --ws-control-*. */
export const menuSizeNames = ['xs', 'sm', 'md', 'lg', 'xl'] as const

export type MenuSize = (typeof menuSizeNames)[number]

/**
 * A row at each size: its paddings, the gap between its parts and the type of its label, its
 * icons at the control's icon size, the icon before the label centered on the label's first line,
 * whatever lines follow, and the gap between the key caps of its keys, which Nuxt UI sets at each
 * size, as the tooltip's are apart. A group's label starts where an item's does.
 */
export const menuSizes = {
  xs: {
    label:
      'px-(--ws-menu-item-padding-inline-xs) py-(--ws-menu-label-padding-block-xs) gap-(--ws-control-gap-xs) text-overline',
    item: 'px-(--ws-menu-item-padding-inline-xs) py-(--ws-menu-item-padding-block-xs) gap-(--ws-control-gap-xs) text-body-sm',
    itemLeadingIcon:
      'size-(--ws-control-icon-size-xs) my-[calc((1lh-var(--ws-control-icon-size-xs))/2)]',
    itemTrailing: 'gap-(--ws-control-gap-xs)',
    itemTrailingIcon: 'size-(--ws-control-icon-size-xs)',
    itemTrailingKbds: 'gap-(--ws-space-4)',
    itemDescription: 'text-body-sm',
    empty: 'p-(--ws-space-8) text-body-sm',
  },
  sm: {
    label:
      'px-(--ws-menu-item-padding-inline-sm) py-(--ws-menu-label-padding-block-sm) gap-(--ws-control-gap-sm) text-overline',
    item: 'px-(--ws-menu-item-padding-inline-sm) py-(--ws-menu-item-padding-block-sm) gap-(--ws-control-gap-sm) text-body-sm',
    itemLeadingIcon:
      'size-(--ws-control-icon-size-sm) my-[calc((1lh-var(--ws-control-icon-size-sm))/2)]',
    itemTrailing: 'gap-(--ws-control-gap-sm)',
    itemTrailingIcon: 'size-(--ws-control-icon-size-sm)',
    itemTrailingKbds: 'gap-(--ws-space-4)',
    itemDescription: 'text-body-sm',
    empty: 'p-(--ws-space-10) text-body-sm',
  },
  md: {
    label:
      'px-(--ws-menu-item-padding-inline-md) py-(--ws-menu-label-padding-block-md) gap-(--ws-control-gap-md) text-overline',
    item: 'px-(--ws-menu-item-padding-inline-md) py-(--ws-menu-item-padding-block-md) gap-(--ws-control-gap-md) text-body',
    itemLeadingIcon:
      'size-(--ws-control-icon-size-md) my-[calc((1lh-var(--ws-control-icon-size-md))/2)]',
    itemTrailing: 'gap-(--ws-control-gap-md)',
    itemTrailingIcon: 'size-(--ws-control-icon-size-md)',
    itemTrailingKbds: 'gap-(--ws-space-4)',
    itemDescription: 'text-body-sm',
    empty: 'p-(--ws-space-12) text-body-sm',
  },
  lg: {
    label:
      'px-(--ws-menu-item-padding-inline-lg) py-(--ws-menu-label-padding-block-lg) gap-(--ws-control-gap-lg) text-overline',
    item: 'px-(--ws-menu-item-padding-inline-lg) py-(--ws-menu-item-padding-block-lg) gap-(--ws-control-gap-lg) text-body',
    itemLeadingIcon:
      'size-(--ws-control-icon-size-lg) my-[calc((1lh-var(--ws-control-icon-size-lg))/2)]',
    itemTrailing: 'gap-(--ws-control-gap-lg)',
    itemTrailingIcon: 'size-(--ws-control-icon-size-lg)',
    itemTrailingKbds: 'gap-(--ws-space-4)',
    itemDescription: 'text-body-sm',
    empty: 'p-(--ws-space-12) text-body',
  },
  xl: {
    label:
      'px-(--ws-menu-item-padding-inline-xl) py-(--ws-menu-label-padding-block-xl) gap-(--ws-control-gap-xl) text-overline',
    item: 'px-(--ws-menu-item-padding-inline-xl) py-(--ws-menu-item-padding-block-xl) gap-(--ws-control-gap-xl) text-body',
    itemLeadingIcon:
      'size-(--ws-control-icon-size-xl) my-[calc((1lh-var(--ws-control-icon-size-xl))/2)]',
    itemTrailing: 'gap-(--ws-control-gap-xl)',
    itemTrailingIcon: 'size-(--ws-control-icon-size-xl)',
    itemTrailingKbds: 'gap-(--ws-space-4)',
    itemDescription: 'text-body-sm',
    empty: 'p-(--ws-space-12) text-body',
  },
} satisfies Record<MenuSize, Record<string, string>>

/**
 * An item in a color, which Nuxt UI lets an item of a context menu have: its label and its icon in
 * the color's text color, which reads on the list, and highlighted on the color's tint under its
 * text color, a pair the design system checks, where the raised fill would not read with it.
 */
const coloredItem: ByColor = {
  primary: `${text.primary} data-highlighted:text-tag-text data-[state=open]:text-tag-text data-highlighted:before:bg-tag-bg data-[state=open]:before:bg-tag-bg data-highlighted:other-fill data-[state=open]:other-fill`,
  success: `${text.success} data-highlighted:text-tip-text data-[state=open]:text-tip-text data-highlighted:before:bg-tip-tint data-[state=open]:before:bg-tip-tint data-highlighted:other-fill data-[state=open]:other-fill`,
  info: `${text.info} data-highlighted:text-note-text data-[state=open]:text-note-text data-highlighted:before:bg-note-tint data-[state=open]:before:bg-note-tint data-highlighted:other-fill data-[state=open]:other-fill`,
  warning: `${text.warning} data-highlighted:text-warning-text data-[state=open]:text-warning-text data-highlighted:before:bg-warning-tint data-[state=open]:before:bg-warning-tint data-highlighted:other-fill data-[state=open]:other-fill`,
  error: `${text.error} data-highlighted:text-danger-text data-[state=open]:text-danger-text data-highlighted:before:bg-danger-tint data-[state=open]:before:bg-danger-tint data-highlighted:other-fill data-[state=open]:other-fill`,
  neutral: menuItemAtRest.item,
}

/** The icon of an item in a color: the label's color, highlighted or not. */
const coloredIcon: ByColor = {
  primary:
    'text-interactive group-data-highlighted:text-tag-text group-data-[state=open]:text-tag-text',
  success:
    'text-tip-text group-data-highlighted:text-tip-text group-data-[state=open]:text-tip-text',
  info: 'text-note-text group-data-highlighted:text-note-text group-data-[state=open]:text-note-text',
  warning:
    'text-warning-text group-data-highlighted:text-warning-text group-data-[state=open]:text-warning-text',
  error:
    'text-danger-text group-data-highlighted:text-danger-text group-data-[state=open]:text-danger-text',
  neutral: menuItemAtRest.itemLeadingIcon,
}

/**
 * The arrow of an item in a color that opens a submenu: the label's color, highlighted or not, as
 * its icon is. The tick keeps the interactive color.
 */
const coloredArrow: ByColor = {
  primary:
    'not-data-[state]:text-interactive not-data-[state]:group-data-highlighted:text-tag-text not-data-[state]:group-data-[state=open]:text-tag-text',
  success: 'not-data-[state]:text-tip-text',
  info: 'not-data-[state]:text-note-text',
  warning: 'not-data-[state]:text-warning-text',
  error: 'not-data-[state]:text-danger-text',
  neutral: menuSlots.itemTrailingIcon,
}

/** An active item in a color: on the color's tint, its label and icon in the color's text color. */
const activeItem: ByColor = {
  primary: `text-tag-text before:bg-tag-bg other-fill ${forcedActive}`,
  success: `text-tip-text before:bg-tip-tint other-fill ${forcedActive}`,
  info: `text-note-text before:bg-note-tint other-fill ${forcedActive}`,
  warning: `text-warning-text before:bg-warning-tint other-fill ${forcedActive}`,
  error: `text-danger-text before:bg-danger-tint other-fill ${forcedActive}`,
  neutral: itemActive.item,
}

const activeIcon: ByColor = {
  primary: 'text-tag-text',
  success: 'text-tip-text',
  info: 'text-note-text',
  warning: 'text-warning-text',
  error: 'text-danger-text',
  neutral: itemActive.itemLeadingIcon,
}

/** An item's loading icon turns, unless the reader asks for less motion. */
export const menuLoading = {
  true: { itemLeadingIcon: 'animate-none motion-safe:animate-spin' },
}

/** An item in a color, and an active one in a color, over Nuxt UI's colors of the same. */
export const menuColorVariants = [
  ...byColor(coloredItem, { active: false }, 'item'),
  ...byColor(coloredIcon, { active: false }, 'itemLeadingIcon'),
  ...byColor(coloredArrow, { active: false }, 'itemTrailingIcon'),
  ...byColor(activeItem, { active: true }, 'item'),
  ...byColor(activeIcon, { active: true }, 'itemLeadingIcon'),
]
