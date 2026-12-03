import { listMotion } from './select.ts'
import { type ByColor, byColor, forcedIcon, overline, overlayPanel, text } from './shared.ts'

/*
 * What the rows of every menu share: the design system's menu group, --ws-menu-*, which its
 * dropdown menu spec, specs/dropdown-menu.spec.json, draws on. A context menu's rows, a listbox's,
 * a command palette's and a tree's: an item's label in the text color and Inter, its icon in the
 * secondary text color, a fill raised under it while the pointer or the arrow keys are on it,
 * faint when disabled, its icon and its keys too; a group's name an overline; a line of the
 * border color between two groups; and the tick of an item that is checked or chosen in the
 * interactive color. The fill moves at once, with the pointer and the keys.
 *
 * The list they lie on is a list of the overlay, --ws-overlay-*: the surface in the overlay's
 * edge, a border, with no ring and no shadow, at a control's corners and with a little room around
 * its groups. The edge and the lines are borders, so forced colors keep them; there the item the
 * pointer or the arrow keys are on is outlined in the selection color, and a disabled one is gray.
 */

/** The list: a panel of the overlay at a control's corners, which comes in as a select's does. */
export const menuList = `${overlayPanel} rounded-(--ws-overlay-list-radius) ${listMotion}`

/** The fill under an item, inside its box: Nuxt UI draws it before the item's content. */
const itemFill = 'before:rounded-(--ws-menu-item-radius) before:transition-none transition-none'

/**
 * An item at rest, faint when disabled, and highlighted while the pointer or the arrow keys are on
 * it, which Reka marks data-highlighted, or while its submenu is open.
 */
export const menuItem = `cursor-pointer font-sans text-(--ws-menu-item-text-rest) ${itemFill} data-highlighted:not-data-disabled:text-(--ws-menu-item-text-rest) data-highlighted:not-data-disabled:before:bg-(--ws-menu-item-bg-hover) data-[state=open]:text-(--ws-menu-item-text-rest) data-[state=open]:before:bg-(--ws-menu-item-bg-hover) data-disabled:cursor-not-allowed data-disabled:opacity-100 data-disabled:text-(--ws-menu-item-text-disabled) forced-colors:data-highlighted:not-data-disabled:before:border forced-colors:data-highlighted:not-data-disabled:before:border-[Highlight] forced-colors:data-[state=open]:before:border forced-colors:data-[state=open]:before:border-[Highlight] forced-colors:data-disabled:text-[GrayText]`

/** An item's icon before its label, in the text color while the item is highlighted. */
export const menuItemIcon = `text-(--ws-menu-item-icon-rest) group-data-highlighted:not-group-data-disabled:text-(--ws-menu-item-text-rest) group-data-[state=open]:text-(--ws-menu-item-text-rest) group-data-disabled:text-(--ws-menu-item-text-disabled) ${forcedIcon} transition-none`

/**
 * The icon at an item's end, which Nuxt UI draws for two things: the arrow of an item that opens a
 * submenu, an icon as the one before the label is, and the tick of an item that is checked or
 * chosen, which Reka marks with its state, in the interactive color, which reads at 3:1 on the list
 * and on the highlighted item's fill. In forced colors both are painted in the text color, as every
 * icon is, so the item keeps its mark.
 */
export const menuTrailingIcon = `text-(--ws-menu-item-icon-rest) not-data-state:group-data-highlighted:not-group-data-disabled:text-(--ws-menu-item-text-rest) group-data-[state=open]:text-(--ws-menu-item-text-rest) data-state:not-group-data-disabled:text-(--ws-menu-indicator-icon-rest) group-data-disabled:text-(--ws-menu-item-text-disabled) ${forcedIcon} transition-none`

/**
 * The keys of an item's shortcut: key caps, as the key cap's theme draws them, which go faint with
 * a disabled item's label.
 */
export const menuKbds =
  'in-data-disabled:*:text-(--ws-menu-item-text-disabled) forced-colors:in-data-disabled:*:text-[GrayText]'

export const menuSlots = {
  content: menuList,
  viewport: 'divide-y divide-border',
  group: 'p-(--ws-overlay-list-padding)',
  // an overline, in the secondary text color, which starts where an item's label does
  label: `${overline} text-(--ws-menu-label-text-rest)`,
  // Nuxt UI's line is a fill a pixel high, which forced colors paint over: no height and no fill,
  // or the border and the fill would draw a line of two
  separator:
    '-mx-(--ws-overlay-list-padding) my-(--ws-overlay-list-padding) h-0 bg-transparent border-b-thin border-border',
  empty: 'text-center text-text-secondary',
  item: menuItem,
  itemLeadingIcon: menuItemIcon,
  // the arrow or the tick, centered on the item's first line
  itemTrailing: 'h-lh',
  itemTrailingIcon: menuTrailingIcon,
  itemTrailingKbds: menuKbds,
  itemDescription: 'truncate text-text-secondary text-body-sm',
}

/** The sizes of the menu group, xs to xl, from the paddings of --ws-menu-* and --ws-control-*. */
export const menuSizeNames = ['xs', 'sm', 'md', 'lg', 'xl'] as const

export type MenuSize = (typeof menuSizeNames)[number]

/**
 * A row at each size: its paddings, the gap between its parts and the type of its label, its
 * icons at the control's icon size, the icon before the label centered on the label's first line,
 * whatever lines follow, and the gap between the key caps of its keys, which Nuxt UI sets at each
 * size. A group's label starts where an item's does.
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
    itemTrailingKbds: 'gap-(--ws-space-2)',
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
    itemTrailingKbds: 'gap-(--ws-space-2)',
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
    itemTrailingKbds: 'gap-(--ws-space-2)',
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
    itemTrailingKbds: 'gap-(--ws-space-2)',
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
    itemTrailingKbds: 'gap-(--ws-space-2)',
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
  primary: `${text.primary} data-highlighted:not-data-disabled:text-tag-text data-highlighted:not-data-disabled:before:bg-tag-bg data-[state=open]:text-tag-text data-[state=open]:before:bg-tag-bg`,
  success: `${text.success} data-highlighted:not-data-disabled:text-tip-text data-highlighted:not-data-disabled:before:bg-tip-tint data-[state=open]:text-tip-text data-[state=open]:before:bg-tip-tint`,
  info: `${text.info} data-highlighted:not-data-disabled:text-note-text data-highlighted:not-data-disabled:before:bg-note-tint data-[state=open]:text-note-text data-[state=open]:before:bg-note-tint`,
  warning: `${text.warning} data-highlighted:not-data-disabled:text-warning-text data-highlighted:not-data-disabled:before:bg-warning-tint data-[state=open]:text-warning-text data-[state=open]:before:bg-warning-tint`,
  error: `${text.error} data-highlighted:not-data-disabled:text-danger-text data-highlighted:not-data-disabled:before:bg-danger-tint data-[state=open]:text-danger-text data-[state=open]:before:bg-danger-tint`,
  neutral: menuItem,
}

/** The icon of an item in a color: the label's color, highlighted or not. */
const coloredIcon: ByColor = {
  primary:
    'text-interactive group-data-highlighted:not-group-data-disabled:text-tag-text group-data-[state=open]:text-tag-text',
  success:
    'text-tip-text group-data-highlighted:not-group-data-disabled:text-tip-text group-data-[state=open]:text-tip-text',
  info: 'text-note-text group-data-highlighted:not-group-data-disabled:text-note-text group-data-[state=open]:text-note-text',
  warning:
    'text-warning-text group-data-highlighted:not-group-data-disabled:text-warning-text group-data-[state=open]:text-warning-text',
  error:
    'text-danger-text group-data-highlighted:not-group-data-disabled:text-danger-text group-data-[state=open]:text-danger-text',
  neutral: menuItemIcon,
}

/**
 * The arrow of an item in a color that opens a submenu: the label's color, highlighted or not, as
 * its icon is. The tick keeps the interactive color.
 */
const coloredArrow: ByColor = {
  primary:
    'text-interactive not-data-state:group-data-highlighted:not-group-data-disabled:text-tag-text group-data-[state=open]:text-tag-text',
  success:
    'text-tip-text not-data-state:group-data-highlighted:not-group-data-disabled:text-tip-text group-data-[state=open]:text-tip-text',
  info: 'text-note-text not-data-state:group-data-highlighted:not-group-data-disabled:text-note-text group-data-[state=open]:text-note-text',
  warning:
    'text-warning-text not-data-state:group-data-highlighted:not-group-data-disabled:text-warning-text group-data-[state=open]:text-warning-text',
  error:
    'text-danger-text not-data-state:group-data-highlighted:not-group-data-disabled:text-danger-text group-data-[state=open]:text-danger-text',
  neutral: menuTrailingIcon,
}

/**
 * The item of a link to the page it is on, which Nuxt UI marks active: as the highlighted item, its
 * label on the raised fill, or on the tint of its color under the color's text color. In forced
 * colors it is outlined in the selection color, as its fill is gone.
 */
const forcedActive = 'forced-colors:before:border forced-colors:before:border-[Highlight]'

const activeItem: ByColor = {
  primary: `text-tag-text before:bg-tag-bg ${forcedActive}`,
  success: `text-tip-text before:bg-tip-tint ${forcedActive}`,
  info: `text-note-text before:bg-note-tint ${forcedActive}`,
  warning: `text-warning-text before:bg-warning-tint ${forcedActive}`,
  error: `text-danger-text before:bg-danger-tint ${forcedActive}`,
  neutral: `text-(--ws-menu-item-text-rest) before:bg-(--ws-menu-item-bg-hover) ${forcedActive}`,
}

/** An active item's icon, in its label's color. */
const activeIcon: ByColor = {
  primary: 'text-tag-text',
  success: 'text-tip-text',
  info: 'text-note-text',
  warning: 'text-warning-text',
  error: 'text-danger-text',
  neutral: 'text-(--ws-menu-item-text-rest)',
}

/**
 * The variants of a menu whose items can be a link to the page it is on, active, as a context
 * menu's and a command palette's can: Nuxt UI draws the others with their colors changing, which
 * move at once here.
 */
export const menuActive = {
  true: { item: activeItem.neutral, itemLeadingIcon: activeIcon.neutral },
  false: { item: menuItem, itemLeadingIcon: menuItemIcon },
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
